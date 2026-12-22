import type { PlanetId } from "../../data/planets"
import { closeUps } from "../../scene/close-ups"

const CloseUp = ({ planet, shown }: { planet: PlanetId; shown: boolean }) => {
  const { left, top, width } = closeUps[planet]
  return (
    <img
      src={`/close/${planet}.webp`}
      alt=""
      draggable={false}
      className={`absolute max-w-none select-none transition-opacity duration-300 ${shown ? "opacity-100 delay-500" : "opacity-0"}`}
      style={{ left: `${left}%`, top: `${top}%`, width: `${width}%` }}
    />
  )
}

export { CloseUp }
