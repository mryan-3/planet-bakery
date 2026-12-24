import { expect, test } from "vitest"
import page from "../../index.html?raw"
import { encodeGift, type Gift } from "./gift-link"
import { giftPreview } from "./gift-preview"

const gift: Gift = { name: "Zoë", from: "Amani", note: "Eat Mars first", ride: "comet", slices: ["mars", "earth", "mars"] }
const tagsOf = (html: string) => {
  const metas = new DOMParser().parseFromString(html, "text/html").querySelectorAll("meta[property]")
  return Object.fromEntries([...metas].map((meta) => [meta.getAttribute("property"), meta.getAttribute("content")]))
}

test("a gift link gets its own preview, without giving away what's inside", () => {
  const code = encodeGift(gift)
  const html = giftPreview(page, code, "https://bakery.test")
  expect(tagsOf(html)).toMatchObject({
    "og:title": "Zoë, you've got cake",
    "og:description": "Amani packed you a box from Planet Bakery. It came by comet, so mind the icing.",
    "og:url": `https://bakery.test/for/${code}`,
    "og:image": "https://bakery.test/share-comet.jpg",
    "og:image:width": "1200",
  })
  expect(html).not.toContain("Eat Mars first")
})

test("names can't break out of the page", () => {
  const html = giftPreview(page, encodeGift({ ...gift, name: `"><b>$1$&`, from: "<script>" }), "https://bakery.test")
  expect(tagsOf(html)["og:title"]).toBe(`"><b>$1$&, you've got cake`)
  expect(html).not.toContain("<b>")
  expect(html.match(/<script/g)).toHaveLength(1)
})

test("a broken link keeps the bakery's own preview", () => {
  expect(giftPreview(page, "nonsense", "https://bakery.test")).toBe(page)
})
