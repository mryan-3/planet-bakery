import { Button } from "@ui-sdk/react/button"
import { planets, type PlanetId } from "../../data/planets"
import { planetPath } from "../../lib/route"
import { heightOf, type Pose } from "../../scene/types"
import { BodyTag } from "./body-tag"
import { CloseUp } from "./close-up"
import { Picture } from "./picture"

type CakeProps = { planet: PlanetId; pose: Pose; full: number; here: boolean; close: boolean }

const Cake = ({ planet, pose, full, here, close }: CakeProps) => {
  const { name } = planets[planet]
  const layer = here ? "z-10" : planet === "saturn" ? "" : "z-5"

  return (
    <div className={`group absolute top-0 left-0 ${layer}`}>
      <Picture id={planet} full={full} height={full * heightOf(planet)}>
        {here && <CloseUp planet={planet} shown={close} />}
      </Picture>
      <BodyTag id={planet} pose={pose} name={name} planet={planet} />
      {!here && !pose.hidden && (
        <Button
          render={<a href={planetPath(planet)} />}
          aria-label={`Visit ${name}`}
          className="pointer-events-auto absolute top-0 left-0 block"
          style={{
            width: pose.w,
            height: pose.w * heightOf(planet),
            transform: `translate(${pose.x}px, ${pose.y}px)`,
          }}
        />
      )}
    </div>
  )
}

export { Cake }
