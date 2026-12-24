import { useSyncExternalStore } from "react"
import { isPlanetId, planets, type PlanetId } from "../data/planets"

type Route =
  | { place: "table" }
  | { place: "planet"; planet: PlanetId; layer: number | null }
  | { place: "box"; step: "pack" | "send" | "preview" }
  | { place: "gift"; code: string }

const table: Route = { place: "table" }

const parseRoute = (hash: string): Route => {
  const [first = "", second = ""] = hash.replace(/^#\/?/, "").split("/")
  if (first === "box") return { place: "box", step: second === "send" || second === "preview" ? second : "pack" }
  if (first === "for") return { place: "gift", code: second }
  if (!isPlanetId(first)) return table
  const layer = planets[first].layers.findIndex((entry) => entry.slug === second)
  return { place: "planet", planet: first, layer: layer < 0 ? null : layer }
}

const planetPath = (planet: PlanetId, layer?: string) =>
  layer ? `#/${planet}/${layer}` : `#/${planet}`

const go = (path: string, { replace = false } = {}) => {
  if (!replace) {
    window.location.hash = path
    return
  }
  window.history.replaceState(null, "", path)
  window.dispatchEvent(new HashChangeEvent("hashchange"))
}

const giftPath = /^\/for\/[^/]+/

const currentHash = () => {
  const { hash, pathname } = window.location
  return hash || (giftPath.test(pathname) ? `#${pathname}` : "")
}

// Leaving a gift for a # page would otherwise keep the gift's path in the address bar.
const leaveGift = () => {
  const { hash, pathname } = window.location
  if (hash && giftPath.test(pathname)) window.history.replaceState(null, "", `/${hash}`)
}

const subscribe = (notify: () => void) => {
  const change = () => {
    leaveGift()
    notify()
  }
  // Going back to a gift changes the path as well, and that only fires popstate.
  window.addEventListener("hashchange", change)
  window.addEventListener("popstate", change)
  return () => {
    window.removeEventListener("hashchange", change)
    window.removeEventListener("popstate", change)
  }
}

const useHash = () => useSyncExternalStore(subscribe, currentHash)

export { go, parseRoute, planetPath, useHash }
export type { Route }
