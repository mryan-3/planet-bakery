import type { Planet } from "../../data/planets"
import { AddSlice } from "./add-slice"

const PlanetCopy = ({ planet, className }: { planet: Planet; className: string }) => (
  <div
    className={`absolute bottom-strip left-copy-x z-30 mb-19 max-wide:right-5 wide:top-copy-y wide:bottom-auto wide:mb-0 wide:w-copy ${className}`}
  >
    <div className="flex animate-rise flex-col items-start gap-5 text-lead leading-snug text-ink [animation-delay:380ms]">
      <p className="text-pretty">{planet.about}</p>
      <p className="hidden font-bold wide:block">{planet.serves}</p>
      <div className="pointer-events-auto">
        <AddSlice planet={planet} />
      </div>
    </div>
  </div>
)

export { PlanetCopy }
