import type { PlanetId } from "../data/planets"

type Gift = { name: string; slices: PlanetId[] }

const boxSize = 6
const nameLimit = 20

const letters: Record<PlanetId, string> = {
  venus: "v", earth: "e", mars: "m", jupiter: "j", saturn: "s",
}
const byLetter = new Map(
  (Object.keys(letters) as PlanetId[]).map((planet) => [letters[planet], planet]),
)

const encodeGift = ({ name, slices }: Gift) => {
  const text = `${slices.map((slice) => letters[slice]).join("")}~${name.trim()}`
  const bytes = String.fromCharCode(...new TextEncoder().encode(text))
  return btoa(bytes).replaceAll("+", "-").replaceAll("/", "_").replaceAll("=", "")
}

const decodeGift = (code: string): Gift | null => {
  try {
    const bytes = atob(code.replaceAll("-", "+").replaceAll("_", "/"))
    const text = new TextDecoder("utf-8", { fatal: true }).decode(
      Uint8Array.from(bytes, (char) => char.charCodeAt(0)),
    )
    const split = text.indexOf("~")
    const slices = [...text.slice(0, split)].map((letter) => byLetter.get(letter))
    if (split < 1 || slices.length > boxSize || slices.includes(undefined)) return null
    const name = [...text.slice(split + 1).trim()].slice(0, nameLimit).join("")
    return { name, slices: slices as PlanetId[] }
  } catch {
    return null
  }
}

const giftUrl = (gift: Gift) =>
  `${window.location.origin}${window.location.pathname}#/for/${encodeGift(gift)}`

export { boxSize, decodeGift, encodeGift, giftUrl, nameLimit }
export type { Gift }
