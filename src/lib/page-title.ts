import { planets } from "../data/planets"
import type { Route } from "./route"

const pageTitle = (route: Route) => {
  if (route.place === "box") return `${{ pack: "Your box", send: "Send it off", preview: "Preview" }[route.step]} | Planet Bakery`
  if (route.place === "gift") return "A box for you | Planet Bakery"
  if (route.place === "table") return "Planet Bakery"
  const planet = planets[route.planet]
  const name = route.layer === null ? planet.name : planet.layers[route.layer].flavour
  return `${name} | Planet Bakery`
}

export { pageTitle }
