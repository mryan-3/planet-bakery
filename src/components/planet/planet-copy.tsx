import type { Planet } from "../../data/planets"
import { useEntrance } from "../../lib/entrance"
import { AddSlice } from "./add-slice"

const PlanetCopy = ({ planet, className }: { planet: Planet; className: string }) => {
  const rise = useEntrance() ? "animate-rise [animation-delay:380ms]" : ""
  return (
    <div
      data-words
      className="absolute bottom-strip left-copy-x z-30 mb-19 max-wide:right-5 wide:top-copy-y wide:bottom-auto wide:mb-0 wide:w-copy"
    >
      <div className={`flex flex-col items-start gap-5 text-lead leading-snug text-ink ${rise} ${className}`}>
        <p className="text-pretty">{planet.about}</p>
        <p className="hidden font-bold wide:block">{planet.serves}</p>
        <div className="pointer-events-auto">
          <AddSlice planet={planet} />
        </div>
      </div>
    </div>
  )
}

export { PlanetCopy }
