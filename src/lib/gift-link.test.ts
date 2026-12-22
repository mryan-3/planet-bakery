import { expect, test } from "vitest"
import { decodeGift, encodeGift, nameLimit } from "./gift-link"

test("a box survives the trip through a link", () => {
  const gift = { name: "Zoë Wanjikũ 🎂", slices: ["earth", "mars", "saturn", "venus", "jupiter", "earth"] as const }
  const code = encodeGift({ ...gift, slices: [...gift.slices] })
  expect(code).toMatch(/^[\w-]+$/)
  expect(decodeGift(code)).toEqual(gift)
})

test("a box without a name still works", () => {
  expect(decodeGift(encodeGift({ name: "  ", slices: ["mars"] }))).toEqual({ name: "", slices: ["mars"] })
})

test.each(["", "!!!", btoa("~Amani"), btoa("ex~Amani"), btoa("eeeeeee~Amani"), btoa("earth")])(
  "refuses the broken link %j",
  (code) => expect(decodeGift(code)).toBeNull(),
)

test("cuts a name that was made too long by hand", () => {
  expect(decodeGift(btoa(`e~${"a".repeat(80)}`))?.name).toHaveLength(nameLimit)
})
