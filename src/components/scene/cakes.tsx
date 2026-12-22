import { planetIds, type PlanetId } from "../../data/planets"
import type { BodyId, Scene } from "../../scene/types"
import { Cake } from "./cake"
import { Doily } from "./doily"

type CakesProps = { scene: Scene; full: Record<BodyId, number>; planet: PlanetId | null }

const unbaked = [
  { id: "mercury", name: "Mercury" },
  { id: "uranus", name: "Uranus" },
  { id: "neptune", name: "Neptune" },
] as const

const sunSize = 520

const Cakes = ({ scene, full, planet }: CakesProps) => (
  <div className="pointer-events-none absolute inset-0 z-20 overflow-clip">
    <img
      src="/cakes/sun.webp"
      alt=""
      width={sunSize}
      height={sunSize}
      className={`travel absolute top-0 left-0 max-w-none origin-top-left ${scene.sun.hidden ? "opacity-0" : ""}`}
      style={{ transform: `translate(${scene.sun.x}px, ${scene.sun.y}px) scale(${scene.sun.w / sunSize})` }}
    />
    {unbaked.map(({ id, name }) => (
      <Doily key={id} name={name} pose={scene.bodies[id]} />
    ))}
    {planetIds.map((id) => (
      <Cake key={id} planet={id} pose={scene.bodies[id]} full={full[id]} here={id === planet} />
    ))}
  </div>
)

export { Cakes }
