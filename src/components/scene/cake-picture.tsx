import type { PlanetId } from "../../data/planets"
import { heightOf } from "../../scene/types"
import { CloseUp } from "./close-up"

type CakePictureProps = { planet: PlanetId; width: number; scale: number; close: boolean }

const CakePicture = ({ planet, width, scale, close }: CakePictureProps) => (
  <span
    data-cake={planet}
    className="travel absolute top-0 left-0 block origin-top-left"
    style={{ width, height: width * heightOf(planet), transform: `scale(${scale})` }}
  >
    <span className="block transition-transform duration-300 ease-out group-hover:-translate-y-[2%] group-hover:-rotate-2 group-active:scale-98">
      <img src={`/cakes/${planet}.webp`} alt="" draggable={false} className="block w-full select-none" />
      {close && <CloseUp planet={planet} shown={scale > 1.3} />}
    </span>
  </span>
)

export { CakePicture }
