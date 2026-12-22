import type { PlanetId } from "../../data/planets"
import type { Pose } from "../../scene/types"
import { Flag } from "./flag"

type BodyTagProps = { pose: Pose; height: number; name: string; planet?: PlanetId }

const placeTag = ({ tag, w }: Pose, height: number) => {
  if (tag?.kind === "flag") return `translate(${tag.x}px, ${tag.y}px)`
  if (tag?.kind === "beside") return `translate(${w + 8}px, ${height / 2}px) translateY(-50%)`
  if (tag?.kind === "before") return `translate(-8px, ${height / 2}px) translate(-100%, -50%)`
  return `translate(${w / 2}px, ${height + 2}px) translateX(-50%)`
}

const BodyTag = ({ pose, height, name, planet }: BodyTagProps) => {
  const { tag } = pose
  return (
    <span
      className={`travel absolute top-0 left-0 whitespace-nowrap ${tag ? "opacity-100" : "opacity-0"}`}
      style={{ transform: placeTag(pose, height) }}
    >
      {tag?.kind === "flag" && planet ? (
        <Flag planet={planet} name={name} />
      ) : (
        <span className="font-semibold text-ink">{name}</span>
      )}
    </span>
  )
}

export { BodyTag }
