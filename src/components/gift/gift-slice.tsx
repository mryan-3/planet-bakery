import { Button } from "@ui-sdk/react/button"
import { planets, type PlanetId } from "../../data/planets"
import { planetPath } from "../../lib/route"

const GiftSlice = ({ planet, place }: { planet: PlanetId; place: number }) => (
  <Button
    render={<a href={planetPath(planet)} />}
    aria-label={`Slice ${place}, ${planets[planet].slice} from ${planets[planet].name}`}
    className="pressable absolute inset-0 flex items-end justify-center rounded-tile pb-1.5 font-bold hover:bg-white/20 wide:pb-3"
  >
    {planets[planet].name}
  </Button>
)

export { GiftSlice }
