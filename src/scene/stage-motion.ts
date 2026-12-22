import { frameAlong, mixFrames, smooth, type Frame } from "./frame"
import { letGo, push, startGlide, step } from "./glide"
import { paintBodies, paintRings, paintWords } from "./paint"
import { ringIds, type Size } from "./types"

type Plan = { stops: Frame[]; still: Frame | null; stop: number; size: Size }
type Parts = { stage: HTMLElement; canvas: HTMLCanvasElement; onStop: (stop: number) => void }

const jumpTime = 900
const easeInOut = (t: number) => (t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2)
const easeOut = (t: number) => 1 - (1 - t) ** 4
const calm = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false

const createMotion = ({ stage, canvas, onStop }: Parts) => {
  const colours = ringIds.map((id) => getComputedStyle(stage).getPropertyValue(`--color-ring-${id}`).trim())
  let plan: Plan | null = null
  let glide = startGlide(0)
  let jump: { from: Frame; start: number; ease: (t: number) => number } | null = null
  let now: Frame | null = null
  let asked = -1
  let ticking = 0
  let last = 0

  const draw = (time: number) => {
    if (!plan) return
    const goal = plan.still ?? frameAlong(plan.stops, glide.at)
    const t = jump ? (time - jump.start) / jumpTime : 1
    if (t >= 1) jump = null
    now = jump ? mixFrames(jump.from, goal, jump.ease(Math.max(0, t)), "b") : goal
    paintRings(canvas, now, colours, plan.size.w, plan.size.h)
    paintBodies(stage, now)
    const lean = plan.still ? 0 : glide.at - Math.round(glide.at)
    paintWords(stage, smooth((Math.abs(lean) - 0.04) / 0.36), lean, plan.size.compact)
  }

  const tick = (time: number) => {
    ticking = 0
    if (!plan) return
    if (!glide.resting) {
      glide = calm() && !glide.holding ? startGlide(glide.goal) : calm() ? glide : step(glide, Math.min(0.05, (time - last) / 1000))
      const nearest = Math.round(glide.at)
      if (nearest !== asked) {
        asked = nearest
        onStop(nearest)
      }
    }
    last = time
    draw(time)
    if (jump || !glide.resting) wake()
  }
  const wake = () => {
    if (ticking) return
    ticking = requestAnimationFrame(tick)
  }
  const begin = () => {
    if (!ticking) last = performance.now()
    wake()
  }

  return {
    isGliding: () => !glide.resting,
    // Called after every render: a new place travels there, anything else is repainted as it was.
    arrive: (next: Plan) => {
      const before = plan
      plan = next
      const resized = before?.size !== next.size
      const scrolled = !next.still && !glide.resting && next.stop === asked
      const moved = before && (before.still !== next.still || (!next.still && next.stop !== before.stop))
      if (!scrolled && (moved || !before)) {
        glide = startGlide(Math.max(0, next.stop))
        asked = next.stop
        if (before && now && !resized && !calm()) {
          jump = { from: now, start: performance.now(), ease: jump ? easeOut : easeInOut }
        }
      }
      if (resized) jump = null
      draw(performance.now())
      if (jump) begin()
    },
    push: (amount: number) => {
      if (!plan || plan.still) return
      glide = push(glide, amount, plan.stops.length - 1)
      begin()
    },
    letGo: (carry = 0) => {
      if (!plan || !glide.holding) return
      glide = letGo(glide, plan.stops.length - 1, carry)
      begin()
    },
    stop: () => cancelAnimationFrame(ticking),
  }
}

type Motion = ReturnType<typeof createMotion>

export { createMotion }
export type { Motion, Plan }
