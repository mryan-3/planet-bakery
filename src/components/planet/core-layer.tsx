import { Button } from "@ui-sdk/react/button"
import type { Layer } from "../../data/layers"
import type { PlanetId } from "../../data/planets"
import { planetPath } from "../../lib/route"

type CoreLayerProps = { planet: PlanetId; layer: Layer; chosen: boolean }

const CoreLayer = ({ planet, layer, chosen }: CoreLayerProps) => (
  <Button
    render={<a href={planetPath(planet, chosen ? undefined : layer.slug)} />}
    aria-label={`Taste ${layer.flavour}`}
    aria-current={chosen ? "true" : undefined}
    className="group @container relative min-w-0 focus-visible:z-10 focus-visible:-outline-offset-4"
    style={{ flex: `${layer.share} 0 0` }}
  >
    <span
      className={`absolute inset-x-0 top-0 flex h-[calc(100%+2rem)] flex-col justify-center overflow-clip pb-8 transition-transform duration-300 ease-out ${layer.tone} ${chosen ? "-translate-y-4 wide:-translate-y-8" : "group-hover:-translate-y-2"}`}
    >
      <span className="hidden px-2.5 text-base wide:@min-[7rem]:block wide:@min-[12rem]:px-5 wide:@min-[12rem]:text-xl">
        <span className="block truncate font-bold">{layer.flavour}</span>
        <span className="block truncate text-note">{layer.real}</span>
      </span>
    </span>
  </Button>
)

export { CoreLayer }
