import { planetIds, type PlanetId } from "../../data/planets"
import type { BodyId, Scene } from "../../scene/types"
import { Cake } from "./cake"
import { Doily } from "./doily"
import { Picture } from "./picture"

type CakesProps = { scene: Scene; full: Record<BodyId, number>; planet: PlanetId | null; close: boolean }

const unbaked = [
  { id: "mercury", name: "Mercury" },
  { id: "uranus", name: "Uranus" },
  { id: "neptune", name: "Neptune" },
] as const

const sunSize = 520

const Cakes = ({ scene, full, planet, close }: CakesProps) => (
  <div className="pointer-events-none absolute inset-0 z-20 overflow-clip">
    <Picture id="sun" full={sunSize} height={sunSize} />
    {unbaked.map(({ id, name }) => (
      <Doily key={id} id={id} name={name} pose={scene.bodies[id]} />
    ))}
    {planetIds.map((id) => (
      <Cake key={id} planet={id} pose={scene.bodies[id]} full={full[id]} here={id === planet} close={close} />
    ))}
  </div>
)

export { Cakes }
