import { useEffect } from "react"
import { planetIds, type PlanetId } from "../data/planets"
import { go, planetPath } from "./route"

const rest = 1000
const swipe = 48

const neighbour = (planet: PlanetId, step: 1 | -1) => {
  const next = planetIds[planetIds.indexOf(planet) + step]
  if (next) return planetPath(next)
  return step < 0 ? "#/" : null
}

let restUntil = 0

const useTravel = (planet: PlanetId | null, compact: boolean) => {
  useEffect(() => {
    if (!planet) return
    const move = (step: 1 | -1) => {
      const path = neighbour(planet, step)
      if (!path) return
      restUntil = Date.now() + rest
      go(path)
    }
    const fits = () => document.documentElement.scrollHeight <= window.innerHeight + 1

    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey || !fits() || Math.abs(event.deltaY) < 12) return
      if (Date.now() < restUntil) return
      move(event.deltaY > 0 ? 1 : -1)
    }

    let start: Touch | null = null
    const onStart = (event: TouchEvent) => {
      start = event.touches.length === 1 ? event.touches[0] : null
    }
    const onEnd = (event: TouchEvent) => {
      if (!start || !compact || !fits()) return
      const end = event.changedTouches[0]
      const up = start.clientY - end.clientY
      const across = Math.abs(start.clientX - end.clientX)
      start = null
      if (Math.abs(up) > swipe && Math.abs(up) > across * 1.5) move(up > 0 ? 1 : -1)
    }

    window.addEventListener("wheel", onWheel, { passive: true })
    window.addEventListener("touchstart", onStart, { passive: true })
    window.addEventListener("touchend", onEnd, { passive: true })
    return () => {
      window.removeEventListener("wheel", onWheel)
      window.removeEventListener("touchstart", onStart)
      window.removeEventListener("touchend", onEnd)
    }
  }, [planet, compact])
}

export { useTravel }
