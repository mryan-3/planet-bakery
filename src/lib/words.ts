import { planets, type PlanetId } from "../data/planets"
import { boxSize } from "./gift-link"

const numbers = ["no", "one", "two", "three", "four", "five", "six"]
const capital = (text: string) => text.charAt(0).toUpperCase() + text.slice(1)

const sliceCount = (count: number) =>
  `${capital(numbers[count])} ${count === 1 ? "slice" : "slices"}`

const boxSummary = (count: number) => {
  if (count === 0) return "Nothing in it yet. Tap an empty place to go and pick a cake."
  if (count === boxSize) return "Six slices in, and not a crumb of room left."
  return `${sliceCount(count)} in, room for ${numbers[boxSize - count]} more. Mixing planets is encouraged.`
}

const listPlanets = (slices: PlanetId[]) => {
  const names = [...new Set(slices)].map((planet) => planets[planet].name)
  return new Intl.ListFormat("en-GB", { type: "conjunction" }).format(names)
}

export { boxSummary, listPlanets, sliceCount }
