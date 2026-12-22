import { planetIds as ringIds, type PlanetId } from "../data/planets"

type BodyId = PlanetId

type Tag = { kind: "flag"; x: number; y: number } | { kind: "below" | "before" }
type Pose = { x: number; y: number; w: number; hidden?: boolean; tag?: Tag }
type Rings = { x: number; y: number; r: Record<BodyId, number> }

type View =
  | { place: "oven" | "table" | "box" }
  | { place: "planet"; planet: PlanetId; layer: number | null }

type Size = { w: number; h: number; compact: boolean; fits: boolean }
type Scene = {
  rings: Rings
  sun: Pose
  bodies: Record<BodyId, Pose>
  vars: Record<`--${string}`, string>
}

const heightOf = (id: BodyId) => (id === "saturn" ? 0.6386 : 0.9093)
const orderOf = (id: BodyId) => ringIds.indexOf(id)
const mapBodies = <T,>(make: (id: BodyId) => T) =>
  Object.fromEntries(ringIds.map((id) => [id, make(id)])) as Record<BodyId, T>

export { heightOf, mapBodies, orderOf, ringIds }
export type { BodyId, Pose, Rings, Scene, Size, Tag, View }
