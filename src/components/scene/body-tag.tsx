import type { PlanetId } from "../../data/planets"
import type { BodyId, Pose } from "../../scene/types"
import { Flag } from "./flag"

const anchors = {
  flag: "",
  below: "-translate-x-1/2",
  beside: "-translate-y-1/2",
  before: "-translate-x-full -translate-y-1/2",
}

type BodyTagProps = { id: BodyId; pose: Pose; name: string; planet?: PlanetId }

const BodyTag = ({ id, pose, name, planet }: BodyTagProps) => {
  const kind = pose.tag?.kind
  return (
    <span data-tag={id} className={`absolute top-0 left-0 whitespace-nowrap ${kind ? anchors[kind] : ""}`}>
      {kind === "flag" && planet ? (
        <Flag planet={planet} name={name} />
      ) : (
        kind && <span className="font-semibold text-ink">{name}</span>
      )}
    </span>
  )
}

export { BodyTag }
