import { useSyncExternalStore } from "react"
import { isPlanetId, type PlanetId } from "../data/planets"
import { isRideId, type RideId } from "../data/rides"
import { boxLimit, nameLimit, noteLimit, type Gift } from "./gift-link"

type Slice = { id: number; planet: PlanetId }
type Card = { name: string; from: string; note: string; ride: RideId }
type Box = Card & { slices: Slice[] }

const key = "planet-bakery-box"
const empty: Box = { name: "", from: "", note: "", ride: "rover", slices: [] }

const words = (value: unknown, limit: number) => (typeof value === "string" ? value.slice(0, limit) : "")

const load = (): Box => {
  try {
    const saved = JSON.parse(localStorage.getItem(key) ?? "null")
    if (!saved || !Array.isArray(saved.slices)) return empty
    const kept = saved.slices.filter((slice: unknown) => typeof slice === "string" && isPlanetId(slice))
    return {
      name: words(saved.name, nameLimit),
      from: words(saved.from, nameLimit),
      note: words(saved.note, noteLimit),
      ride: isRideId(saved.ride) ? saved.ride : empty.ride,
      slices: kept.slice(0, boxLimit).map((planet: PlanetId, id: number) => ({ id, planet })),
    }
  } catch {
    return empty
  }
}

let box = load()
let nextId = box.slices.length
const listeners = new Set<() => void>()

const giftOf = ({ slices, ...card }: Box): Gift => ({ ...card, slices: slices.map((slice) => slice.planet) })

const save = (next: Box) => {
  box = next
  try {
    localStorage.setItem(key, JSON.stringify(giftOf(box)))
  } catch {
    // Private windows can refuse storage; the box still works until the tab closes.
  }
  listeners.forEach((notify) => notify())
}

const addSlice = (planet: PlanetId) => {
  if (box.slices.length >= boxLimit) return false
  save({ ...box, slices: [...box.slices, { id: nextId++, planet }] })
  return true
}
const removeSlice = (id: number) => save({ ...box, slices: box.slices.filter((slice) => slice.id !== id) })
const writeCard = (card: Partial<Card>) => save({ ...box, ...card })

const subscribe = (notify: () => void) => {
  listeners.add(notify)
  return () => void listeners.delete(notify)
}
const useBox = () => useSyncExternalStore(subscribe, () => box)

export { addSlice, giftOf, removeSlice, useBox, writeCard }
export type { Slice }
