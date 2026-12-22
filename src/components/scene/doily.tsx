import type { Pose } from "../../scene/types"
import { BodyTag } from "./body-tag"

const full = 120

const Doily = ({ name, pose }: { name: string; pose: Pose }) => (
  <div
    className={`travel absolute top-0 left-0 ${pose.hidden ? "invisible opacity-0" : ""}`}
    style={{ transform: `translate(${pose.x}px, ${pose.y}px)` }}
  >
    <img
      src="/art/doily.svg"
      alt=""
      width={full}
      height={full}
      className="travel max-w-none origin-top-left"
      style={{ transform: `scale(${pose.w / full})` }}
    />
    <BodyTag pose={pose} height={pose.w} name={name} />
  </div>
)

export { Doily }
