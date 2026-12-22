import type { PlanetId } from "../data/planets"

type CloseUpPlace = { left: number; top: number; width: number }

const usual: CloseUpPlace = { left: 21.6, top: 26.2, width: 51.8 }

const closeUps: Record<PlanetId, CloseUpPlace> = {
  venus: usual,
  earth: usual,
  mars: usual,
  jupiter: usual,
  saturn: { left: 38.0, top: 20.7, width: 36.2 },
}

export { closeUps }
