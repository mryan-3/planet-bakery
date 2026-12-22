import { decodeGift } from "../../lib/gift-link"
import type { Route } from "../../lib/route"
import { BoxView } from "../box/box-view"
import { GiftView } from "../gift/gift-view"
import { LostBox } from "../gift/lost-box"
import { PlanetView } from "../planet/planet-view"
import { TableView } from "../table/table-view"

const CurrentView = ({ route }: { route: Route }) => {
  if (route.place === "table") return <TableView />
  if (route.place === "box") return <BoxView step={route.step} />
  if (route.place === "planet") return <PlanetView key={route.planet} planet={route.planet} layer={route.layer} />
  const gift = decodeGift(route.code)
  return gift ? <GiftView key={route.code} gift={gift} /> : <LostBox />
}

export { CurrentView }
