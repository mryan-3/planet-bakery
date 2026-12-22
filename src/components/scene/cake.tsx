import { Button } from "@ui-sdk/react/button"
import { planets, type PlanetId } from "../../data/planets"
import { planetPath } from "../../lib/route"
import { heightOf, type Pose } from "../../scene/types"
import { BodyTag } from "./body-tag"
import { CakePicture } from "./cake-picture"

type CakeProps = { planet: PlanetId; pose: Pose; full: number; here: boolean }

const Cake = ({ planet, pose, full, here }: CakeProps) => {
  const { name } = planets[planet]
  const height = pose.w * heightOf(planet)
  const place = `travel absolute top-0 left-0 ${pose.hidden ? "invisible opacity-0" : ""} ${here ? "z-10" : planet === "saturn" ? "" : "z-5"}`
  const style = { transform: `translate(${pose.x}px, ${pose.y}px)` }
  const inside = (
    <>
      <CakePicture planet={planet} width={full} scale={pose.w / full} close={here} />
      <BodyTag pose={pose} height={height} name={name} planet={planet} />
    </>
  )

  if (here || pose.hidden) {
    return (
      <div className={place} style={style}>
        {inside}
      </div>
    )
  }

  return (
    <div className={place} style={style}>
      <Button
        render={<a href={planetPath(planet)} />}
        aria-label={`Visit ${name}`}
        className="group pointer-events-auto absolute top-0 left-0 block"
        style={{ width: pose.w, height }}
      >
        {inside}
      </Button>
    </div>
  )
}

export { Cake }
