import type { PlanetId } from "../../data/planets"

const Flag = ({ planet, name }: { planet: PlanetId; name: string }) => (
  <span data-look={planet} className="flex h-21 items-start">
    <span className="h-21 w-1 rounded-full bg-praline" />
    <span className="mt-1 flex h-9.5 items-center rounded-r-md bg-white px-3.5 font-display text-flag text-title">
      {name}
    </span>
  </span>
)

export { Flag }
