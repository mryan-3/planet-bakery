import { useSyncExternalStore } from "react"
import type { Size } from "../scene/types"

const compactBelow = 1120
const shortest = { compact: 600, wide: 580 }

let cached: Size = { w: 0, h: 0, compact: false, fits: true }

const measure = (): Size => {
  const w = document.documentElement.clientWidth || window.innerWidth
  const compact = w < compactBelow
  const least = compact ? shortest.compact : shortest.wide
  const h = Math.max(window.innerHeight, least)
  const fits = window.innerHeight >= least
  if (w !== cached.w || h !== cached.h || fits !== cached.fits) cached = { w, h, compact, fits }
  return cached
}

const subscribe = (notify: () => void) => {
  window.addEventListener("resize", notify)
  return () => window.removeEventListener("resize", notify)
}

const useSize = () => useSyncExternalStore(subscribe, measure)

export { useSize }
