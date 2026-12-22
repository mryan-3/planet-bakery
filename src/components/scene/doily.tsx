import type { BodyId, Pose } from "../../scene/types"
import { BodyTag } from "./body-tag"
import { Picture } from "./picture"

const full = 120

const Doily = ({ id, name, pose }: { id: BodyId; name: string; pose: Pose }) => (
  <div className="absolute top-0 left-0">
    <Picture id={id} full={full} height={full} src="/art/doily.svg" />
    <BodyTag id={id} pose={pose} name={name} />
  </div>
)

export { Doily }
