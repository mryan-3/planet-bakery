import type { PlanetId } from "../data/planets"
import { flagHeight } from "./table-scene"
import { heightOf, mapBodies, orderOf, type BodyId, type Pose, type Scene, type Size } from "./types"

type Neighbour = [x: number, y: number, w: number]
type Close = {
  edge: number
  sun: number
  inner: Partial<Record<BodyId, Neighbour>>
  rings: number[]
  next?: Neighbour
  flag?: [number, number]
}

const middle = 398
const close: Record<PlanetId, Close> = {
  mercury: { edge: 1290, sun: 600, rings: [], inner: {}, next: [1315, 391, 310], flag: [1340, 404] },
  venus: { edge: 1290, sun: 481, rings: [272], inner: { mercury: [112, 500, 84] }, next: [1315, 391, 310], flag: [1340, 404] },
  earth: { edge: 1290, sun: 372, rings: [202, 246], inner: { venus: [92, 484, 84] }, next: [1318, 397, 300], flag: [1340, 406] },
  mars: { edge: 1290, sun: 267, rings: [142, 164, 232], inner: { earth: [51, 473, 108] }, next: [1289, 359, 370], flag: [1332, 388] },
  jupiter: { edge: 1310, sun: 197, rings: [106, 122, 172, 228], inner: { earth: [34, 446, 70], mars: [84, 253, 72] }, next: [1240, 412, 420], flag: [1330, 406] },
  saturn: { edge: 1330, sun: 136, rings: [76, 90, 122, 156, 226], inner: { earth: [15, 425, 48], mars: [40, 294, 54], jupiter: [34, 475, 112] }, next: [1290, 380, 370], flag: [1348, 404] },
  uranus: { edge: 1330, sun: 112, rings: [62, 72, 98, 126, 172, 238], inner: { mars: [16, 286, 44], jupiter: [40, 222, 88], saturn: [22, 470, 128] }, next: [1280, 391, 330], flag: [1312, 404] },
  neptune: { edge: 2400, sun: 92, rings: [50, 58, 78, 100, 136, 186, 246], inner: { jupiter: [30, 262, 66], saturn: [14, 420, 88], uranus: [66, 496, 100] } },
}

const widePlanet = (planet: PlanetId, { w, h }: Size): Scene => {
  const s = Math.min(w / 1440, h / 900)
  const strip = Math.max(88, 104 * s)
  const spare = w - 1440 * s
  const cy = (h - strip) / 2
  const cx = -60 * s
  const here = close[planet]
  const rank = orderOf(planet)
  const fromRight = (x: number) => w - (1440 - x) * s
  const fromMiddle = (y: number) => cy + (y - middle) * s

  const pose = (id: BodyId): Pose => {
    const steps = orderOf(id) - rank
    if (steps === 0) {
      const [x, y, width] = planet === "saturn" ? [548, 82, 800] : [575, 62, 745]
      return { x: x * s + spare * 0.55, y: fromMiddle(y), w: width * s }
    }
    if (steps === 1 && here.next) {
      const [x, y, width] = here.next
      const top = fromMiddle(y)
      if (!here.flag) return { x: fromRight(x), y: top, w: width * s, tag: { kind: "below" } }
      const flagY = fromMiddle(here.flag[1] + flagHeight) - flagHeight - top
      const flagX = w - (1440 - here.flag[0]) - fromRight(x)
      return { x: fromRight(x), y: top, w: width * s, tag: { kind: "flag", x: flagX, y: flagY } }
    }
    if (steps > 1) return { x: w + 300 * steps, y: cy, w: 300 * s, hidden: true }
    const spot = here.inner[id]
    if (!spot) return { x: cx, y: cy, w: 40 * s, hidden: true }
    const [x, y, width] = spot
    const named = steps === -1 && width < 110
    return { x: x * s, y: fromMiddle(y), w: width * s, tag: named ? { kind: "below" } : undefined }
  }

  return {
    rings: {
      x: cx,
      y: cy,
      r: mapBodies((id) => {
        const i = orderOf(id)
        if (i < rank) return here.rings[i] * s
        return i === rank ? fromRight(here.edge) - cx : w + h + 100 + i * 60
      }),
    },
    sun: { x: cx - (here.sun * s) / 2, y: cy - (here.sun * s) / 2, w: here.sun * s },
    bodies: mapBodies(pose),
    vars: {
      "--strip": `${strip}px`,
      "--planet-size": `${196 * s}px`,
      "--copy-x": `${230 * s + spare * 0.12}px`,
      "--title-y": `${cy - (middle - 104) * s}px`,
    },
  }
}

const emWidth: Record<PlanetId, number> = { mercury: 4.15, venus: 2.9, earth: 2.7, mars: 2.6, jupiter: 3.4, saturn: 3.4, uranus: 3.7, neptune: 4.15 }

const phonePlanet = (planet: PlanetId, { w, h }: Size): Scene => {
  const strip = h < 740 ? 72 : 84
  const cx = w / 2
  const cy = h * 1.66
  const rank = orderOf(planet)
  const title = Math.min(128, (w - 40) / emWidth[planet], h * 0.16)
  const words = w < 360 ? 368 : 336
  const room = h - words - 96
  const buttonMiddle = h - strip - 104

  const pose = (id: BodyId): Pose => {
    const steps = orderOf(id) - rank
    const ratio = heightOf(id)
    if (steps === 0) {
      const width = Math.min(w * (planet === "saturn" ? 1.08 : 1.143), (room + 20) / ratio)
      const x = w < width ? (w - width) * 0.25 + 4 : (w - width) / 2 + width * 0.03
      return { x, y: h - words - width * ratio + (room - width * ratio) * -0.4, w: width }
    }
    if (steps === 1) {
      const [width, peek] = id === "saturn" ? [200, 104] : [140, 84]
      return { x: w - peek, y: buttonMiddle - (width * ratio) / 2, w: width }
    }
    return { x: cx, y: steps > 0 ? -300 : h + 100, w: 84, hidden: true }
  }

  return {
    rings: {
      x: cx,
      y: cy,
      r: mapBodies((id) => {
        const i = orderOf(id)
        if (i > rank) return cy + w + i * 60
        return i === rank ? cy - 70 : cy - (h - strip - 52) - (rank - 1 - i) * 90
      }),
    },
    sun: rank ? { x: cx - 170, y: cy - 170, w: 340 } : { x: cx - w * 1.5, y: h - strip - 60 - w * 0.12, w: w * 3 },
    bodies: mapBodies(pose),
    vars: { "--strip": `${strip}px`, "--planet-size": `${title}px`, "--copy-x": "20px", "--title-y": "84px" },
  }
}

const planetScene = (planet: PlanetId, size: Size) =>
  size.compact ? phonePlanet(planet, size) : widePlanet(planet, size)

export { planetScene }
