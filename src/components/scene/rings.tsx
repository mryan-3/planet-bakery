import { memo } from "react"
import { base, scallop } from "../../scene/scallop"
import { ringIds, type BodyId, type Rings as RingPlaces } from "../../scene/types"

const looks: Record<BodyId, { fill: string; path: string }> = {
  mercury: { fill: "fill-ring-mercury", path: scallop(60) },
  venus: { fill: "fill-ring-venus", path: scallop(84) },
  earth: { fill: "fill-ring-earth", path: scallop(104) },
  mars: { fill: "fill-ring-mars", path: scallop(116) },
  jupiter: { fill: "fill-ring-jupiter", path: scallop(128) },
  saturn: { fill: "fill-ring-saturn", path: scallop(148) },
  uranus: { fill: "fill-ring-uranus", path: scallop(156) },
  neptune: { fill: "fill-ring-neptune", path: "" },
}
const outsideIn = ringIds.slice(0, -1).reverse()
const span = base * 1.04

const Rings = memo(({ rings }: { rings: RingPlaces }) => (
  <div aria-hidden="true" className="absolute inset-0 overflow-clip bg-ring-neptune">
    {outsideIn.map((id) => (
      <svg
        key={id}
        viewBox={`${-span} ${-span} ${span * 2} ${span * 2}`}
        width={span * 2}
        height={span * 2}
        className={`travel absolute top-0 left-0 max-w-none ${looks[id].fill}`}
        style={{
          transform: `translate(${rings.x - span}px, ${rings.y - span}px) scale(${rings.r[id] / base})`,
        }}
      >
        <path d={looks[id].path} />
      </svg>
    ))}
  </div>
))

export { Rings }
