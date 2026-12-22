import { useState } from "react"
import type { Planet } from "../../data/planets"
import { LayerStory } from "./layer-story"

const LayerPanel = ({ planet, layer }: { planet: Planet; layer: number | null }) => {
  const [last, setLast] = useState(layer)
  if (layer !== null && layer !== last) setLast(layer)
  const open = layer !== null

  return (
    <section
      inert={!open}
      aria-label="About this layer"
      className={`absolute inset-x-0 bottom-strip z-30 bg-ground px-gutter transition-transform ease-lid motion-reduce:transition-none wide:top-0 wide:right-auto wide:w-panel ${open ? "duration-500" : "invisible duration-300 [transition-property:translate,visibility] max-wide:translate-y-[calc(100%+6rem)] wide:-translate-x-full"}`}
    >
      {last !== null && <LayerStory key={last} planet={planet} layer={last} open={open} />}
    </section>
  )
}

export { LayerPanel }
