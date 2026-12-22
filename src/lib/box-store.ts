import { useSyncExternalStore } from "react"
import { isPlanetId, type PlanetId } from "../data/planets"
import { boxSize, nameLimit } from "./gift-link"

type Slice = { id: number; planet: PlanetId }
type Box = { name: string; slices: Slice[] }

const key = "planet-bakery-box"
const empty: Box = { name: "", slices: [] }

const load = (): Box => {
  try {
    const saved = JSON.parse(localStorage.getItem(key) ?? "null")
    if (!saved || !Array.isArray(saved.slices)) return empty
    const kept = saved.slices.filter((slice: unknown) => typeof slice === "string" && isPlanetId(slice))
    return {
      name: String(saved.name ?? "").slice(0, nameLimit),
      slices: kept.slice(0, boxSize).map((planet: PlanetId, id: number) => ({ id, planet })),
    }
  } catch {
    return empty
  }
}

let box = load()
let nextId = box.slices.length
const listeners = new Set<() => void>()

const save = (next: Box) => {
  box = next
  try {
    localStorage.setItem(key, JSON.stringify({ name: box.name, slices: box.slices.map((slice) => slice.planet) }))
  } catch {
    // Private windows can refuse storage; the box still works until the tab closes.
  }
  listeners.forEach((notify) => notify())
}

const addSlice = (planet: PlanetId) => {
  if (box.slices.length >= boxSize) return false
  save({ ...box, slices: [...box.slices, { id: nextId++, planet }] })
  return true
}
const removeSlice = (id: number) => save({ ...box, slices: box.slices.filter((slice) => slice.id !== id) })
const setName = (name: string) => save({ ...box, name: name.slice(0, nameLimit) })

const subscribe = (notify: () => void) => {
  listeners.add(notify)
  return () => void listeners.delete(notify)
}
const useBox = () => useSyncExternalStore(subscribe, () => box)

export { addSlice, removeSlice, setName, useBox }
export type { Slice }
