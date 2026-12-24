import type { PlanetId } from "../data/planets"
import type { RideId } from "../data/rides"

type Gift = { name: string; from: string; note: string; ride: RideId; slices: PlanetId[] }

const boxLimit = 6
const boxLeast = 3
const nameLimit = 20
const noteLimit = 140

const planetLetters: Record<PlanetId, string> = {
  mercury: "c", venus: "v", earth: "e", mars: "m", jupiter: "j", saturn: "s", uranus: "u", neptune: "n",
}
const rideLetters: Record<RideId, string> = { rover: "r", comet: "c", parachute: "p" }

const reader = <T extends string>(letters: Record<T, string>) =>
  new Map((Object.keys(letters) as T[]).map((id) => [letters[id], id]))
const planetByLetter = reader(planetLetters)
const rideByLetter = reader(rideLetters)

const plain = (text: string) => text.replaceAll("~", "-").trim()
const cut = (text: string, limit: number) => [...text.trim()].slice(0, limit).join("")

const encodeGift = ({ name, from, note, ride, slices }: Gift) => {
  const packed = slices.map((slice) => planetLetters[slice]).join("")
  const text = [packed, plain(name), plain(from), rideLetters[ride], note.trim()].join("~")
  let bytes = ""
  for (const byte of new TextEncoder().encode(text)) bytes += String.fromCharCode(byte)
  return btoa(bytes).replaceAll("+", "-").replaceAll("/", "_").replaceAll("=", "")
}

// The first links held only slices and a name, so everything after the name can be missing.
const decodeGift = (code: string): Gift | null => {
  try {
    const bytes = atob(code.replaceAll("-", "+").replaceAll("_", "/"))
    const text = new TextDecoder("utf-8", { fatal: true }).decode(
      Uint8Array.from(bytes, (char) => char.charCodeAt(0)),
    )
    const [packed, name, from = "", ride = "", ...note] = text.split("~")
    const slices = [...packed].map((letter) => planetByLetter.get(letter))
    if (name === undefined || !slices.length || slices.length > boxLimit || slices.includes(undefined)) return null
    return {
      name: cut(name, nameLimit),
      from: cut(from, nameLimit),
      note: cut(note.join("~"), noteLimit),
      ride: rideByLetter.get(ride) ?? "parachute",
      slices: slices as PlanetId[],
    }
  } catch {
    return null
  }
}

// A real path, not a # one, so chat apps can ask the server for a preview of this box.
const giftUrl = (gift: Gift) => `${window.location.origin}/for/${encodeGift(gift)}`

export { boxLeast, boxLimit, decodeGift, encodeGift, giftUrl, nameLimit, noteLimit }
export type { Gift }
