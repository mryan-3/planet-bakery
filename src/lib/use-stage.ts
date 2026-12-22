import { useEffect, useLayoutEffect, useMemo, useRef } from "react"
import { flushSync } from "react-dom"
import { planetIds } from "../data/planets"
import { frameOf } from "../scene/frame"
import { sceneFor } from "../scene/scene"
import { createMotion, type Motion } from "../scene/stage-motion"
import type { Scene, Size, View } from "../scene/types"
import { entrance } from "./entrance"
import { go, planetPath } from "./route"
import { useScroll } from "./use-scroll"

const stopViews: View[] = [
  { place: "table" },
  ...planetIds.map((planet) => ({ place: "planet" as const, planet, layer: null })),
]

const stopOf = (view: View) => {
  if (view.place === "table") return 0
  return view.place === "planet" && view.layer === null ? planetIds.indexOf(view.planet) + 1 : -1
}

const useStage = (view: View, scene: Scene, size: Size) => {
  const stage = useRef<HTMLElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const motion = useRef<Motion>(null)
  const stops = useMemo(() => stopViews.map((stop) => frameOf(sceneFor(stop, size))), [size])
  const stop = stopOf(view)
  const still = useMemo(() => (stop < 0 ? frameOf(scene) : null), [stop, scene])

  useLayoutEffect(() => {
    const made = createMotion({
      stage: stage.current!,
      canvas: canvas.current!,
      onStop: (next) => {
        entrance.byScroll = true
        flushSync(() => go(next === 0 ? "#/" : planetPath(planetIds[next - 1]), { replace: true }))
        entrance.byScroll = false
      },
    })
    motion.current = made
    return made.stop
  }, [])

  useLayoutEffect(() => {
    motion.current?.arrive({ stops, still, stop, size })
  })

  const { fits, compact, h } = size
  useScroll(motion, fits && stop >= 0, compact ? h * 0.75 : 850)
  useEffect(() => () => void (entrance.byScroll = false), [])

  return { stage, canvas }
}

export { useStage }
