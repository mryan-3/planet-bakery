import { useSyncExternalStore } from "react"
import type { Size } from "../scene/types"

const compactBelow = 1120
const shortest = { compact: 600, wide: 580 }

let cached: Size = { w: 0, h: 0, compact: false }

const measure = (): Size => {
  const w = document.documentElement.clientWidth || window.innerWidth
  const compact = w < compactBelow
  const h = Math.max(window.innerHeight, compact ? shortest.compact : shortest.wide)
  if (w !== cached.w || h !== cached.h) cached = { w, h, compact }
  return cached
}

const subscribe = (notify: () => void) => {
  window.addEventListener("resize", notify)
  return () => window.removeEventListener("resize", notify)
}

const useSize = () => useSyncExternalStore(subscribe, measure)

export { useSize }
