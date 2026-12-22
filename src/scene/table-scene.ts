import { mapBodies, ringIds, type BodyId, type Pose, type Scene, type Size } from "./types"

type Place = { x: number; y: number; w: number; flag?: [number, number] }

const wide: Record<BodyId, Place> = {
  mercury: { x: 440, y: 774, w: 124 },
  venus: { x: 910, y: 690, w: 190, flag: [49, -9] },
  earth: { x: 376, y: 481, w: 300, flag: [76, 18] },
  mars: { x: 903, y: 396, w: 260, flag: [65, 7] },
  jupiter: { x: 20, y: 593, w: 350, flag: [92, 27] },
  saturn: { x: 430, y: 109, w: 430, flag: [164, 1] },
  uranus: { x: 1196, y: 356, w: 236, flag: [96, -4] },
  neptune: { x: 14, y: 318, w: 220, flag: [58, 0] },
}
const phone: Record<BodyId, Place> = {
  mercury: { x: 296, y: 724, w: 84 },
  venus: { x: 17, y: 716, w: 96 },
  earth: { x: 30, y: 544, w: 190, flag: [47, -5] },
  mars: { x: 236, y: 433, w: 176, flag: [42, -8] },
  jupiter: { x: 2, y: 365, w: 150, flag: [29, -10] },
  saturn: { x: 4, y: 224, w: 276, flag: [98, -13] },
  uranus: { x: 276, y: 240, w: 108 },
  neptune: { x: 272, y: 84, w: 108 },
}
const wideRadii = [276, 338, 452, 556, 640, 740, 806]
const phoneRadii = [172, 202, 322, 436, 486, 590, 690]
const flagHeight = 84

const tableScene = ({ w, h, compact }: Size): Scene => {
  const places = compact ? phone : wide
  const [dw, dh, sunY, sunSize] = compact ? [390, 844, 890, 340] : [1440, 900, 960, 524]
  const ky = compact ? Math.min(h / dh, (h - 185) / 646) : Math.min(w / dw, h / dh)
  const kx = compact ? w / dw : ky
  const size = Math.min(kx, ky * 1.1)
  const cx = w / 2
  const cy = h + (sunY - dh) * ky
  const radii = compact ? phoneRadii : wideRadii

  const pose = (id: BodyId): Pose => {
    const { x, y, w: width, flag } = places[id]
    const at = { x: cx + (x - dw / 2) * kx, y: cy + (y - sunY) * ky, w: width * size }
    if (!flag) return { ...at, tag: { kind: id === "mercury" && !compact ? "before" : "below" } }
    return { ...at, tag: { kind: "flag", x: flag[0] * size, y: (flag[1] + flagHeight) * size - flagHeight } }
  }

  return {
    rings: {
      x: cx,
      y: cy,
      r: mapBodies((id) => (radii[ringIds.indexOf(id)] ?? (w + h) / ky) * ky),
    },
    sun: { x: cx - (sunSize * ky) / 2, y: cy - (sunSize * ky) / 2, w: sunSize * ky },
    bodies: mapBodies(pose),
    vars: {},
  }
}

const ovenScene = (size: Size): Scene => {
  const scene = tableScene(size)
  const { x, y } = scene.rings
  return {
    ...scene,
    rings: { x, y, r: mapBodies((id) => scene.sun.w * (0.2 + ringIds.indexOf(id) * 0.03)) },
    bodies: mapBodies((id) => {
      const w = scene.bodies[id].w * 0.6
      return { x: x - w / 2, y: y - scene.sun.w * 0.3, w, hidden: true, tag: scene.bodies[id].tag }
    }),
  }
}

export { flagHeight, ovenScene, tableScene }
