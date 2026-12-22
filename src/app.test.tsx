import { act, render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { createAgent } from "@ui-sdk/react/agent"
import { beforeEach, expect, test } from "vitest"
import { App } from "./app"
import { removeSlice, setName, useBox } from "./lib/box-store"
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
  act(() => setName(""))
  unmount()
})

test("fill a box, close the lid and get a link that opens to the same box", async () => {
  render(<App />)
  await visit("#/earth")
  await userEvent.click(screen.getByRole("button", { name: "Add a slice" }))
  await visit("#/mars")
  await userEvent.click(screen.getByRole("button", { name: "Add a slice" }))
  expect(screen.getByText("Mars slice added. 2 of 6 in your box.")).toBeTruthy()

  await visit("#/box")
  await userEvent.type(screen.getByLabelText("Whose name goes on the lid?"), "Amani")
  expect(screen.getByText("For Amani, from Planet Bakery")).toBeTruthy()
  await userEvent.click(screen.getByRole("button", { name: "Close the lid" }))

  const url = screen.getByLabelText<HTMLInputElement>("Link to the box").value
  const code = url.split("#/for/")[1]
  expect(decodeGift(code)).toEqual({ name: "Amani", slices: ["earth", "mars"] })

  await visit(`#/for/${code}`)
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Amani, you've got cake")
  await userEvent.click(screen.getByRole("button", { name: "Open the box" }))
  expect(screen.getByText(/^Two slices, cut from Earth and Mars/)).toBeTruthy()
})

test("a box holds six, and a slice can come out again", async () => {
  render(<App />)
  await visit("#/venus")
  for (let i = 0; i < 6; i++) await userEvent.click(screen.getByRole("button", { name: "Add a slice" }))
  expect(screen.getByRole("link", { name: "Open your full box" })).toBeTruthy()
  await visit("#/box")
  await userEvent.click(screen.getByRole("button", { name: "Take out slice 6, Venus" }))
  expect(screen.getByRole("link", { name: "Pick a cake for place 6" })).toBeTruthy()
})

test("a layer page tells its story and leads back to the cake", async () => {
  render(<App />)
  await visit("#/earth/runny-caramel")
  expect(screen.getByRole("heading", { level: 1, name: "Runny caramel" })).toBeTruthy()
  expect(document.title).toBe("Runny caramel | Planet Bakery")
  expect(screen.getByRole("link", { name: "Back to the cake" }).getAttribute("href")).toBe("#/earth")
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
  expect(named()).toEqual(
    expect.arrayContaining(["Whose name goes on the lid?", "Close the lid", "Take out slice 1, Saturn", "Pick a cake for place 2"]),
  )
  const close = await act(() =>
    agent.act({
      steps: [
        { ref: "Whose name goes on the lid?", action: "setValue", args: ["Baraka"] },
        { ref: "Close the lid", action: "press" },
      ],
    }),
  )
  expect(close.ok, close.error?.message).toBe(true)
  expect(named()).toEqual(expect.arrayContaining(["Copy the link", "Take the lid off"]))

  await visit(`#/for/${encodeGift({ name: "Baraka", slices: ["saturn"] })}`)
  expect(named()).toContain("Open the box")
})
