import { expect, test } from "vitest"
import { decodeGift, encodeGift, nameLimit, noteLimit, type Gift } from "./gift-link"

const gift: Gift = {
  name: "Zoë Wanjikũ 🎂",
  from: "Amani",
  note: "Happy birthday!\nSave me ~one~ slice.",
  ride: "comet",
  slices: ["mercury", "mars", "saturn", "uranus", "jupiter", "neptune"],
}

test("a box survives the trip through a link", () => {
  const code = encodeGift(gift)
  expect(code).toMatch(/^[\w-]+$/)
  expect(decodeGift(code)).toEqual(gift)
})

test("the card can be left blank", () => {
  const blank: Gift = { name: "", from: "", note: "", ride: "rover", slices: ["mars", "mars", "mars"] }
  expect(decodeGift(encodeGift(blank))).toEqual(blank)
})

test("links made before cards and rides still open", () => {
  expect(decodeGift(btoa("em~Willow"))).toEqual({
    name: "Willow", from: "", note: "", ride: "parachute", slices: ["earth", "mars"],
  })
})

test.each(["", "!!!", btoa("~Amani"), btoa("ex~Amani"), btoa("eeeeeee~Amani"), btoa("earth")])(
  "refuses the broken link %j",
  (code) => expect(decodeGift(code)).toBeNull(),
)

test("cuts words that were made too long by hand", () => {
  const long = decodeGift(btoa(`eee~${"a".repeat(80)}~${"b".repeat(80)}~r~${"c".repeat(900)}`))
  expect([long?.name.length, long?.from.length, long?.note.length]).toEqual([nameLimit, nameLimit, noteLimit])
})
