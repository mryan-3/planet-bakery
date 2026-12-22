import type { PlanetId } from "../data/planets"

type CloseUpPlace = { left: number; top: number; width: number }

const usual: CloseUpPlace = { left: 21.6, top: 26.2, width: 51.8 }

const closeUps: Record<PlanetId, CloseUpPlace> = {
  mercury: usual,
  venus: usual,
  earth: usual,
  mars: usual,
  jupiter: usual,
  saturn: { left: 38.0, top: 20.7, width: 36.2 },
  uranus: { left: 21.6, top: 22.2, width: 51.8 },
  neptune: usual,
}

export { closeUps }
