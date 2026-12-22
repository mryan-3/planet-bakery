import { expect, test } from "vitest"
import { planetIds, planets } from "../data/planets"
import { sceneFor } from "./scene"
import { ringIds, type Size, type View } from "./types"

const sizes: Size[] = [
  { w: 1440, h: 900, compact: false },
  { w: 1920, h: 1080, compact: false },
  { w: 1120, h: 1000, compact: false },
  { w: 390, h: 844, compact: true },
  { w: 320, h: 600, compact: true },
  { w: 820, h: 1180, compact: true },
]
const views: View[] = [
  { place: "oven" },
  { place: "table" },
  { place: "box" },
  ...planetIds.flatMap((planet) => [
    { place: "planet" as const, planet, layer: null },
    ...planets[planet].layers.map((_, layer) => ({ place: "planet" as const, planet, layer })),
  ]),
]

test.each(sizes)("rings stay in their real order at $w by $h", (size) => {
  for (const view of views) {
    const { r } = sceneFor(view, size).rings
    const radii = ringIds.slice(0, -1).map((id) => r[id])
    expect(radii, JSON.stringify(view)).toEqual([...radii].sort((a, b) => a - b))
  }
})

test.each(sizes)("the planet you visit is in view, and the next one is waiting, at $w by $h", (size) => {
  planetIds.forEach((planet, i) => {
    const { bodies } = sceneFor({ place: "planet", planet, layer: null }, size)
    const here = bodies[planet]
    expect(here.hidden).toBeFalsy()
    expect(here.x + here.w * 0.35).toBeGreaterThan(0)
    expect(here.x + here.w * 0.35).toBeLessThan(size.w)
    const next = planetIds[i + 1]
    if (next) expect(bodies[next].hidden).toBeFalsy()
  })
})

test("every planet's layers have their own address and add up to the whole strip", () => {
  for (const planet of planetIds) {
    const { layers } = planets[planet]
    expect(new Set(layers.map((layer) => layer.slug)).size).toBe(layers.length)
    expect(layers.reduce((sum, layer) => sum + layer.share, 0)).toBe(1440)
  }
})
