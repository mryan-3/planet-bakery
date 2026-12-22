import { planets, type PlanetId } from "../data/planets"
import { boxLeast, boxLimit } from "./gift-link"

const numbers = ["no", "one", "two", "three", "four", "five", "six"]
const capital = (text: string) => text.charAt(0).toUpperCase() + text.slice(1)

const sliceCount = (count: number) => `${capital(numbers[count])} ${count === 1 ? "slice" : "slices"}`

const boxSummary = (count: number) => {
  const short = boxLeast - count
  if (count === 0) return `Boxes start at ${numbers[boxLeast]} slices. Pick any cakes you like, or the same one three times.`
  if (short > 0) return `${sliceCount(count)} in. ${capital(numbers[short])} more and we can close the lid.`
  if (count === boxLimit) return "Six slices in, and not a crumb of room left."
  return `${sliceCount(count)} make a proper box. There's space for ${numbers[boxLimit - count]} more, if they're hungry.`
}

const listPlanets = (slices: PlanetId[]) => {
  const names = [...new Set(slices)].map((planet) => planets[planet].name)
  return new Intl.ListFormat("en-GB", { type: "conjunction" }).format(names)
}

export { boxSummary, listPlanets, sliceCount }
