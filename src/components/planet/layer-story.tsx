import type { Planet } from "../../data/planets"
import { planetPath } from "../../lib/route"
import { Action } from "../ui/action"
import { Icon } from "../ui/icon"
import { PageTitle } from "../ui/page-title"

type LayerStoryProps = { planet: Planet; layer: number; open: boolean }

const LayerStory = ({ planet, layer, open }: LayerStoryProps) => {
  const { flavour, real, fact, aside } = planet.layers[layer]
  const next = planet.layers[layer + 1]
  const longest = Math.max(...flavour.split(" ").map((word) => word.length))
  const size = longest > 8 ? "text-layer-long" : "text-layer"
  const Title = open ? PageTitle : "h2"

  return (
    <div className="flex animate-rise flex-col gap-3 pt-5 pb-7 text-ink wide:h-full wide:justify-center wide:gap-5 wide:pt-20 wide:pb-8">
      <Title className={`font-display leading-[0.95] text-title ${size}`}>{flavour}</Title>
      <p className="text-lead leading-snug font-bold wide:hidden">{real}</p>
      <p className="text-lead leading-snug text-pretty">{fact}</p>
      <p className="hidden text-lead leading-snug font-bold text-pretty wide:block">{aside}</p>
      <div className="flex flex-wrap items-center gap-x-6">
        <Action href={planetPath(planet.id)}>
          <Icon name="back" />
          Back to the cake
        </Action>
        {next && (
          <Action quiet href={planetPath(planet.id, next.slug)}>
            Go deeper
          </Action>
        )}
      </div>
    </div>
  )
}

export { LayerStory }
