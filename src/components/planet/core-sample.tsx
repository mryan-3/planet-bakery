import type { Planet } from "../../data/planets"
import { CoreLayer } from "./core-layer"

const CoreSample = ({ planet, layer }: { planet: Planet; layer: number | null }) => (
  <nav
    data-strip
    aria-label={`Layers of ${planet.name}, from the outside in`}
    className="absolute inset-x-0 bottom-0 z-40 flex h-strip"
  >
    {planet.layers.map((entry, i) => (
      <CoreLayer key={entry.slug} planet={planet.id} layer={entry} chosen={i === layer} />
    ))}
  </nav>
)

export { CoreSample }
