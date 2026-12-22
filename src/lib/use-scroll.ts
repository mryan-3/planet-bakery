import { useEffect, type RefObject } from "react"
import type { Motion } from "../scene/stage-motion"

const quiet = 110
const tail = 4
const lineHeight = 33

const keys: Record<string, 1 | -1> = { ArrowDown: 1, ArrowRight: 1, PageDown: 1, ArrowUp: -1, ArrowLeft: -1, PageUp: -1 }

const useScroll = (motion: RefObject<Motion | null>, on: boolean, perStop: number) => {
  useEffect(() => {
    if (!on) return
    let timer = 0
    const settle = () => motion.current?.letGo()

    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey) return
      const amount = event.deltaMode === 1 ? event.deltaY * lineHeight : event.deltaY
      if (Math.abs(amount) < tail || Math.abs(event.deltaX) > Math.abs(amount)) return
      motion.current?.push(amount / perStop)
      clearTimeout(timer)
      timer = window.setTimeout(settle, quiet)
    }

    let finger: { id: number; y: number; time: number; speed: number } | null = null
    const onStart = (event: TouchEvent) => {
      const [touch] = event.touches
      if (event.touches.length > 1) return onEnd()
      finger = { id: touch.identifier, y: touch.clientY, time: event.timeStamp, speed: 0 }
    }
    const onMove = (event: TouchEvent) => {
      const touch = [...event.changedTouches].find((each) => each.identifier === finger?.id)
      if (!finger || !touch) return
      const moved = finger.y - touch.clientY
      const speed = moved / Math.max(1, event.timeStamp - finger.time)
      if (moved) motion.current?.push(moved / perStop)
      finger = { ...finger, y: touch.clientY, time: event.timeStamp, speed: speed * 0.6 + finger.speed * 0.4 }
    }
    const onEnd = () => {
      if (finger) motion.current?.letGo((finger.speed * 120) / perStop)
      finger = null
    }

    const onKey = (event: KeyboardEvent) => {
      const way = keys[event.key]
      if (!way || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.repeat) return
      event.preventDefault()
      motion.current?.push(way * 0.2)
      settle()
    }

    const listen = { passive: true }
    window.addEventListener("wheel", onWheel, listen)
    window.addEventListener("touchstart", onStart, listen)
    window.addEventListener("touchmove", onMove, listen)
    window.addEventListener("touchend", onEnd, listen)
    window.addEventListener("touchcancel", onEnd, listen)
    window.addEventListener("keydown", onKey)
    return () => {
      clearTimeout(timer)
      settle()
      window.removeEventListener("wheel", onWheel)
      window.removeEventListener("touchstart", onStart)
      window.removeEventListener("touchmove", onMove)
      window.removeEventListener("touchend", onEnd)
      window.removeEventListener("touchcancel", onEnd)
      window.removeEventListener("keydown", onKey)
    }
  }, [motion, on, perStop])
}

export { useScroll }
