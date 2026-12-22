// Where you are between stops (0 is the table, 1 is Venus) and how you get to rest.
type Glide = { at: number; speed: number; goal: number; pushed: number; way: 1 | -1; holding: boolean; resting: boolean }

const follow = 13
const settle = 6.5
const nudge = 0.07

const startGlide = (stop: number): Glide => ({ at: stop, speed: 0, goal: stop, pushed: stop, way: 1, holding: false, resting: true })

// While it settles, a new push counts from where you are or have scrolled to, not from where it is heading.
const baseFor = (glide: Glide, way: 1 | -1) => {
  if (glide.holding) return glide.pushed
  if (glide.resting || way !== glide.way) return glide.at
  return way * Math.max(way * glide.pushed, way * glide.at)
}

const push = (glide: Glide, amount: number, last: number): Glide => {
  const way = amount > 0 ? 1 : -1
  const pushed = Math.min(last, Math.max(0, baseFor(glide, way) + amount))
  return { ...glide, pushed, goal: pushed, way, holding: true, resting: false }
}

const letGo = (glide: Glide, last: number, carry = 0): Glide => {
  const from = glide.pushed + carry
  const stop = glide.way > 0 ? Math.ceil(from - nudge) : Math.floor(from + nudge)
  return { ...glide, goal: Math.min(last, Math.max(0, stop)), holding: false }
}

// Exact step of a critically damped spring, so it never overshoots or depends on frame rate.
const step = (glide: Glide, seconds: number): Glide => {
  const pull = glide.holding ? follow : settle
  const gap = glide.at - glide.goal
  const lean = glide.speed + pull * gap
  const fade = Math.exp(-pull * seconds)
  const at = glide.goal + (gap + lean * seconds) * fade
  const speed = (glide.speed - pull * lean * seconds) * fade
  if (!glide.holding && Math.abs(at - glide.goal) < 0.0004 && Math.abs(speed) < 0.004) {
    return { ...glide, at: glide.goal, speed: 0, resting: true }
  }
  return { ...glide, at, speed }
}

export { letGo, push, startGlide, step }
export type { Glide }
