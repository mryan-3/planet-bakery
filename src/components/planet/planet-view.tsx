import { planets, type PlanetId } from "../../data/planets"
import { PageTitle } from "../ui/page-title"
import { CoreSample } from "./core-sample"
import { LayerPanel } from "./layer-panel"
import { PlanetCopy } from "./planet-copy"

type PlanetViewProps = { planet: PlanetId; layer: number | null }

const PlanetView = ({ planet: id, layer }: PlanetViewProps) => {
  const planet = planets[id]
  const away = layer !== null
  const fade = `transition-opacity duration-200 ${away ? "opacity-0" : "opacity-100"}`

  return (
    <>
      <div inert={away} className="pointer-events-none">
        <div className={`absolute top-title-y left-copy-x z-10 -ml-[0.03em] ${fade}`}>
          <PageTitle className="animate-rise [animation-delay:120ms] text-planet leading-none text-title">{planet.name}</PageTitle>
        </div>
        <PlanetCopy planet={planet} className={fade} />
        <p
          className={`absolute bottom-strip left-gutter z-30 mb-6 hidden w-135 text-note leading-snug text-pretty text-ink wide:block ${fade}`}
        >
          {planet.note}
        </p>
        <p
          className={`absolute inset-x-0 bottom-strip z-30 mb-3 text-center text-note text-ink wide:hidden ${fade}`}
        >
          Tap a layer to dive in.
        </p>
      </div>
      <LayerPanel planet={planet} layer={layer} />
      <CoreSample planet={planet} layer={layer} />
    </>
  )
}

export { PlanetView }
