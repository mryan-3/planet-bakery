import { heightOf, ringIds, type Pose, type Scene, type Tag } from "./types"

type Spot = { x: number; y: number; w: number; seen: number }
type TagSpot = { x: number; y: number; seen: number; kind: Tag["kind"] | null }
type Frame = {
  rings: { x: number; y: number; r: number[] }
  sun: Spot
  bodies: Spot[]
  tags: TagSpot[]
}

const mix = (from: number, to: number, t: number) => from + (to - from) * t
const smooth = (t: number) => {
  const c = Math.min(1, Math.max(0, t))
  return c * c * (3 - 2 * c)
}

const spotOf = ({ x, y, w, hidden }: Pose): Spot => ({ x, y, w, seen: hidden ? 0 : 1 })

const tagOf = ({ x, y, w, hidden, tag }: Pose, height: number): TagSpot => {
  const seen = tag && !hidden ? 1 : 0
  const kind = tag?.kind ?? null
  if (tag?.kind === "flag") return { x: x + tag.x, y: y + tag.y, seen, kind }
  if (kind === "beside") return { x: x + w + 8, y: y + height / 2, seen, kind }
  if (kind === "before") return { x: x - 8, y: y + height / 2, seen, kind }
  return { x: x + w / 2, y: y + height + 2, seen, kind }
}

const frameOf = ({ rings, sun, bodies }: Scene): Frame => ({
  rings: { x: rings.x, y: rings.y, r: ringIds.map((id) => rings.r[id]) },
  sun: spotOf(sun),
  bodies: ringIds.map((id) => spotOf(bodies[id])),
  tags: ringIds.map((id) => tagOf(bodies[id], bodies[id].w * heightOf(id))),
})

// Something that is only there at one end is gone by halfway.
const mixSeen = (a: number, b: number, t: number) =>
  a === b ? a : Math.max(a * (1 - smooth(t / 0.5)), b * (1 - smooth((1 - t) / 0.5)))

const mixSpot = (a: Spot, b: Spot, t: number): Spot => ({
  x: mix(a.x, b.x, t),
  y: mix(a.y, b.y, t),
  w: mix(a.w, b.w, t),
  seen: mixSeen(a.seen, b.seen, t),
})

type End = { tag: TagSpot; body: Spot }

const mixTag = (a: End, b: End, body: Spot, t: number, shown: "a" | "b"): TagSpot => {
  if (a.tag.kind === b.tag.kind && a.tag.seen === b.tag.seen) {
    return { ...a.tag, x: mix(a.tag.x, b.tag.x, t), y: mix(a.tag.y, b.tag.y, t) }
  }
  const [near, left] = shown === "a" ? [a, t] : [b, 1 - t]
  const grown = near.body.w ? body.w / near.body.w : 1
  return {
    x: body.x + (near.tag.x - near.body.x) * grown,
    y: body.y + (near.tag.y - near.body.y) * grown,
    seen: near.tag.seen * (1 - smooth(left / 0.35)),
    kind: near.tag.kind,
  }
}

// `shown` is the end whose labels React has on the page.
const mixFrames = (a: Frame, b: Frame, t: number, shown: "a" | "b" = t < 0.5 ? "a" : "b"): Frame => {
  if (t <= 0 && shown === "a") return a
  if (t >= 1) return b
  const bodies = a.bodies.map((body, i) => mixSpot(body, b.bodies[i], t))
  return {
    rings: {
      x: mix(a.rings.x, b.rings.x, t),
      y: mix(a.rings.y, b.rings.y, t),
      r: a.rings.r.map((r, i) => mix(r, b.rings.r[i], t)),
    },
    sun: mixSpot(a.sun, b.sun, t),
    bodies,
    tags: bodies.map((body, i) =>
      mixTag({ tag: a.tags[i], body: a.bodies[i] }, { tag: b.tags[i], body: b.bodies[i] }, body, t, shown),
    ),
  }
}

const frameAlong = (stops: Frame[], position: number): Frame => {
  const at = Math.min(stops.length - 1, Math.max(0, position))
  const from = Math.floor(at)
  return from === at ? stops[from] : mixFrames(stops[from], stops[from + 1], at - from)
}

export { frameAlong, frameOf, mixFrames, smooth }
export type { Frame }
