import { isPlanetId } from "../data/planets"
import { planetScene } from "./planet-scene"
import { mapBodies, type BodyId, type Size } from "./types"

const fullSizes = (size: Size): Record<BodyId, number> =>
  mapBodies((id) => (isPlanetId(id) ? planetScene(id, size).bodies[id].w : 120))

export { fullSizes }
