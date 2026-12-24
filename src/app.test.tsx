import { act, render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { createAgent } from "@ui-sdk/react/agent"
import { beforeEach, expect, test } from "vitest"
import { App } from "./app"
import { removeSlice, useBox, writeCard } from "./lib/box-store"
import { decodeGift, encodeGift } from "./lib/gift-link"

const agent = createAgent()

const EmptyTheBox = () => {
  const { slices } = useBox()
  return <button onClick={() => slices.forEach((slice) => removeSlice(slice.id))}>empty</button>
}

const visit = (path: string) =>
  act(async () => {
    window.location.hash = path
    window.dispatchEvent(new HashChangeEvent("hashchange"))
  })

beforeEach(async () => {
  await visit("#/")
  const { unmount } = render(<EmptyTheBox />)
  await userEvent.click(screen.getByText("empty"))
  act(() => writeCard({ name: "", from: "", note: "", ride: "rover" }))
  unmount()
})

const press = (name: string | RegExp) => userEvent.click(screen.getByRole("button", { name }))
const follow = async (name: string) => visit(screen.getByRole("link", { name }).getAttribute("href")!)
const blanks = () => screen.queryAllByRole("link", { name: /^Pick a cake/ }).length

test("pack three slices, write the card, preview it and send a link that opens to the same box", async () => {
  const user = userEvent.setup()
  render(<App />)
  await visit("#/earth")
  await press("Add a slice")
  expect(screen.getByText("Earth slice added. 1 of 6 in your box.")).toBeTruthy()

  await visit("#/box")
  expect(blanks()).toBe(2)
  await press("Add Mars")
  expect(screen.queryByRole("link", { name: "Close the lid" })).toBeNull()
  await press("Add Mars")
  expect(blanks()).toBe(0)

  await follow("Close the lid")
  await user.type(screen.getByLabelText("Who's it for?"), "Willow")
  await user.type(screen.getByLabelText("Who's it from?"), "Amani")
  await user.type(screen.getByLabelText("A note under the lid"), "Eat Mars first")
  await user.click(screen.getByRole("radio", { name: /By comet/ }))

  await follow("Preview it")
  expect(screen.getByText("This is what Willow'll see.")).toBeTruthy()
  await user.click(screen.getByRole("button", { name: "Copy the link" }))
  const url = await navigator.clipboard.readText()
  const code = url.split("/for/")[1]
  expect(decodeGift(code)).toEqual({
    name: "Willow", from: "Amani", note: "Eat Mars first", ride: "comet", slices: ["earth", "mars", "mars"],
  })

  await visit(`#/for/${code}`)
  expect(screen.queryByLabelText("Preview")).toBeNull()
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Willow, you've got cake")
  expect(screen.queryByText("Eat Mars first")).toBeNull()
  await press("Open the box")
  expect(screen.getByText(/^Three slices, cut from Earth and Mars/)).toBeTruthy()
  expect(screen.getByText("Eat Mars first")).toBeTruthy()
})

test("a box can't be sent with fewer than three slices, even by its address", async () => {
  render(<App />)
  await visit("#/box/send")
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Your box")
  await visit("#/box/preview")
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Your box")
})

test("a box holds six, and a slice can come out again", async () => {
  render(<App />)
  await visit("#/venus")
  for (let i = 0; i < 6; i++) await press("Add a slice")
  expect(screen.getByRole("link", { name: "Open your box" })).toBeTruthy()
  await visit("#/box")
  expect(screen.queryByRole("button", { name: "Add Venus" })).toBeNull()
  await press("Take out slice 6, Venus")
  expect(blanks()).toBe(0)
  expect(screen.getByRole("button", { name: "Add Venus" })).toBeTruthy()
})

test("a layer page tells its story and leads back to the cake", async () => {
  render(<App />)
  await visit("#/earth/runny-caramel")
  expect(screen.getByRole("heading", { level: 1, name: "Runny caramel" })).toBeTruthy()
  expect(document.title).toBe("Runny caramel | Planet Bakery")
  expect(screen.getByRole("link", { name: "Back to the cake" }).getAttribute("href")).toBe("#/earth")
})

test("a gift opens from its own address, and you can leave it and come back", async () => {
  const address = `/for/${encodeGift({ name: "Willow", from: "", note: "", ride: "rover", slices: ["mars"] })}`
  window.history.replaceState(null, "", address)
  render(<App />)
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Willow, you've got cake")
  await visit("#/earth")
  expect(window.location.pathname + window.location.hash).toBe("/#/earth")
  await act(async () => {
    window.history.replaceState(null, "", address)
    window.dispatchEvent(new PopStateEvent("popstate"))
  })
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Willow, you've got cake")
})

test("broken links and unknown pages land somewhere kind", async () => {
  render(<App />)
  await visit("#/for/nonsense")
  expect(screen.getByText("This box got squashed")).toBeTruthy()
  await visit("#/pluto")
  expect(screen.getByText("Baked by the Sun")).toBeTruthy()
})

test("an agent can find every control and pack a box", async () => {
  render(<App />)
  const named = () => {
    const parts = agent.snapshot().filter((entry) => !entry.offPage && entry.component !== "more")
    for (const entry of parts) expect(entry.label, `${entry.component} ${entry.ref} has no name`).toBeTruthy()
    return parts.map((entry) => entry.label)
  }
  await waitFor(() => expect(named()).toEqual(expect.arrayContaining(["Visit Earth", "Visit Saturn"])))

  await visit("#/saturn")
  expect(named()).toEqual(expect.arrayContaining(["Add a slice", "Taste Blackcurrant"]))
  const add = await act(() => agent.act({ steps: [{ ref: "Add a slice", action: "press" }] }))
  expect(add.ok, add.error?.message).toBe(true)

  await visit("#/box")
  expect(named()).toEqual(expect.arrayContaining(["Take out slice 1, Saturn", "Pick a cake for place 2", "Add Jupiter"]))
  const fill = await act(() =>
    agent.act({ steps: [{ ref: "Add Jupiter", action: "press" }, { ref: "Add Earth", action: "press" }] }),
  )
  expect(fill.ok, fill.error?.message).toBe(true)
  expect(named()).toContain("Close the lid")

  await visit("#/box/send")
  const write = await act(() =>
    agent.act({
      steps: [
        { ref: "Who's it for?", action: "setValue", args: ["Baraka"] },
        { ref: "A note under the lid", action: "setValue", args: ["Happy birthday"] },
        { ref: "How should it get there?", action: "setValue", args: ["parachute"] },
      ],
    }),
  )
  expect(write.ok, write.error?.message).toBe(true)
  expect(screen.getByText("For Baraka")).toBeTruthy()
  expect(named()).toEqual(expect.arrayContaining(["Copy the link", "Preview it", "Take the lid off"]))

  await visit("#/box/preview")
  expect(named()).toEqual(expect.arrayContaining(["Open the box", "Replay", "Change it"]))
})
