import { planets, type PlanetId } from "../data/planets"
import { closeUps } from "./close-ups"
import { planetScene } from "./planet-scene"
import { heightOf, mapBodies, orderOf, type Scene, type Size } from "./types"

const closeRatio = 10 / 11
const margin = 0.94

const slide = (start: number, length: number, seen: number, along: number) =>
  start + seen / 2 + Math.max(0, length - seen) * along

const layerScene = (planet: PlanetId, layer: number, size: Size): Scene => {
  const { w, h, compact } = size
  const scene = planetScene(planet, size)
  const strip = parseFloat(scene.vars["--strip"])
  const left = compact ? 0 : 560 * Math.min(w / 1440, h / 900)
  const top = compact ? 56 : 0
  const bottom = compact ? Math.max(260, h - strip - 372) : h - strip

  const sharp = closeUps[planet]
  const across = sharp.width / 100
  const down = (across * closeRatio) / heightOf(planet)
  const width = Math.max((w - left) / across, (bottom - top) / (across * closeRatio)) / margin
  const height = width * heightOf(planet)

  const depth = layer / (planets[planet].layers.length - 1)
  const focusX = slide(sharp.left / 100, across, (w - left) / width, 1 - depth)
  const focusY = slide(sharp.top / 100, down, (bottom - top) / height, depth)
  const far = w + h + 100

  return {
    ...scene,
    rings: {
      ...scene.rings,
      r: mapBodies((id) => (orderOf(id) < orderOf(planet) ? scene.rings.r[id] : far + orderOf(id) * 60)),
    },
    bodies: mapBodies((id) => {
      if (id !== planet) {
        const pose = scene.bodies[id]
        const outer = orderOf(id) > orderOf(planet)
        return { ...pose, x: outer ? pose.x + w * 0.4 : pose.x - w * 0.3, hidden: true }
      }
      return { x: (left + w) / 2 - focusX * width, y: (top + bottom) / 2 - focusY * height, w: width }
    }),
  }
}

export { layerScene }
