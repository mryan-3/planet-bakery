import { layerScene } from "./layer-scene"
import { planetScene } from "./planet-scene"
import { ovenScene, tableScene } from "./table-scene"
import { mapBodies, orderOf, type Scene, type Size, type View } from "./types"

const boxScene = (size: Size): Scene => {
  const scene = planetScene("earth", size)
  const { x, y, r } = scene.rings
  const far = size.w + size.h + 100
  return {
    ...scene,
    rings: { x: size.compact ? x : x - size.w * 0.3, y, r: mapBodies((id) => (orderOf(id) < orderOf("earth") ? r[id] * 0.1 : far * 1.4 + orderOf(id) * 60)) },
    sun: { ...scene.sun, x: -scene.sun.w * 1.4, hidden: true },
    bodies: mapBodies((id) => {
      const pose = scene.bodies[id]
      return { ...pose, y: pose.y + size.h * 0.9, w: pose.w * 0.8, hidden: true }
    }),
  }
}

const sceneFor = (view: View, size: Size): Scene => {
  const scene = sceneAt(view, size)
  const s = size.compact ? size.w / 1440 : Math.min(size.w / 1440, size.h / 900)
  return { ...scene, vars: { "--s": `${s}`, ...scene.vars } }
}

const sceneAt = (view: View, size: Size): Scene => {
  if (view.place !== "planet") return { oven: ovenScene, table: tableScene, box: boxScene }[view.place](size)
  return view.layer === null
    ? planetScene(view.planet, size)
    : layerScene(view.planet, view.layer, size)
}

export { sceneFor }
