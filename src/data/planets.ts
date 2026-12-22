import { layers, type Layer } from "./layers"

const planetIds = ["venus", "earth", "mars", "jupiter", "saturn"] as const
type PlanetId = (typeof planetIds)[number]

type Planet = {
  id: PlanetId
  name: string
  about: string
  serves: string
  note: string
  slice: string
  layers: Layer[]
}

const realSize =
  "From crust to centre. Every layer is as thick as the real one, except the crust. We cheated so you could see it."
const melting = (name: string) =>
  `From clouds to centre. ${name}'s real layers melt into each other, so these edges are our best guess.`

const planets: Record<PlanetId, Planet> = {
  venus: {
    id: "venus",
    name: "Venus",
    about: "The hottest planet, so naturally a crème brûlée. Burnt sugar, ginger sponge and very sour lime.",
    serves: "Serves nobody. It's 465 degrees.",
    note: "From crust to centre. Nobody has looked inside Venus yet, so the middle is a careful guess. The crust is thicker than life.",
    slice: "Ginger and lime",
    layers: layers.venus,
  },
  earth: {
    id: "earth",
    name: "Earth",
    about: "Caramel sponge under a thin chocolate crust, with a runny caramel middle that never sits still.",
    serves: "Serves 8 billion.",
    note: realSize,
    slice: "Caramel",
    layers: layers.earth,
  },
  mars: {
    id: "mars",
    name: "Mars",
    about: "Red velvet with molten dark chocolate inside, rolled in chilli cocoa. It has a kick, and two truffles for moons.",
    serves: "Serves two rovers.",
    note: realSize,
    slice: "Red velvet",
    layers: layers.mars,
  },
  jupiter: {
    id: "jupiter",
    name: "Jupiter",
    about: "A Black Forest gateau big enough to hold 1,300 Earths. Marbled buttercream, chocolate sponge and a red spot made of cherry jam.",
    serves: "Serves everyone, twice.",
    note: melting("Jupiter"),
    slice: "Black Forest",
    layers: layers.jupiter,
  },
  saturn: {
    id: "saturn",
    name: "Saturn",
    about: "The lightest sponge we bake. Blackcurrant in the middle, buttercream combed into stripes, and rings of sugar.",
    serves: "Serves a few hundred moons.",
    note: melting("Saturn"),
    slice: "Blackcurrant",
    layers: layers.saturn,
  },
}

const isPlanetId = (value: string): value is PlanetId =>
  (planetIds as readonly string[]).includes(value)

export { isPlanetId, planetIds, planets }
export type { Planet, PlanetId }
