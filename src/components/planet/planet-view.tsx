import { planets, type PlanetId } from "../../data/planets"
import { useEntrance } from "../../lib/entrance"
import { PageTitle } from "../ui/page-title"
import { CoreSample } from "./core-sample"
import { LayerPanel } from "./layer-panel"
import { PlanetCopy } from "./planet-copy"

type PlanetViewProps = { planet: PlanetId; layer: number | null }

const PlanetView = ({ planet: id, layer }: PlanetViewProps) => {
  const planet = planets[id]
  const rise = useEntrance() ? "animate-rise [animation-delay:120ms]" : ""
  const away = layer !== null
  const fade = `transition-opacity duration-200 ${away ? "opacity-0" : "opacity-100"}`

  return (
    <>
      <div inert={away} className="pointer-events-none">
        <div data-words className="absolute top-title-y left-copy-x z-10">
          <PageTitle className={`-ml-[0.03em] text-planet leading-none text-title ${rise} ${fade}`}>{planet.name}</PageTitle>
        </div>
        <PlanetCopy planet={planet} className={fade} />
        <div data-words className="absolute bottom-strip left-gutter z-30 mb-6 hidden w-135 wide:block">
          <p className={`text-note leading-snug text-pretty text-ink ${fade}`}>{planet.note}</p>
        </div>
        <div data-words className="absolute inset-x-0 bottom-strip z-30 mb-3 wide:hidden">
          <p className={`text-center text-note text-ink ${fade}`}>Tap a layer to dive in.</p>
        </div>
      </div>
      <LayerPanel planet={planet} layer={layer} />
      <CoreSample planet={planet} layer={layer} />
    </>
  )
}

export { PlanetView }
