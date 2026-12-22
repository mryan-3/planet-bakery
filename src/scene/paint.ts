import type { Frame } from "./frame"
import { base, scallop } from "./scallop"
import { ringIds } from "./types"

const lobes = [60, 84, 104, 116, 128, 148, 156]
let shapes: Path2D[] | null = null

const paintRings = (canvas: HTMLCanvasElement, { rings }: Frame, colours: string[], w: number, h: number) => {
  const pen = canvas.getContext("2d")
  if (!pen) return
  shapes ??= lobes.map((count) => new Path2D(scallop(count)))
  const dots = Math.min(2, window.devicePixelRatio || 1)
  const [width, height] = [Math.round(w * dots), Math.round(h * dots)]
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width
    canvas.height = height
  }

  const corner = Math.hypot(Math.max(rings.x, w - rings.x), Math.max(rings.y, h - rings.y))
  const covering = rings.r.findIndex((r) => r * 0.98 > corner)
  const outer = covering < 0 ? lobes.length : covering
  pen.setTransform(1, 0, 0, 1, 0, 0)
  pen.fillStyle = colours[outer]
  pen.fillRect(0, 0, width, height)
  for (let i = outer - 1; i >= 0; i--) {
    const scale = (rings.r[i] / base) * dots
    pen.setTransform(scale, 0, 0, scale, rings.x * dots, rings.y * dots)
    pen.fillStyle = colours[i]
    pen.fill(shapes[i])
  }
}

const show = (element: HTMLElement, seen: number) => {
  element.style.opacity = seen >= 1 ? "" : `${seen}`
  element.style.visibility = seen <= 0.001 ? "hidden" : ""
}

const paintBodies = (stage: HTMLElement, frame: Frame) => {
  for (const element of stage.querySelectorAll<HTMLElement>("[data-picture]")) {
    const id = element.dataset.picture
    const { x, y, w, seen } = id === "sun" ? frame.sun : frame.bodies[ringIds.findIndex((ring) => ring === id)]
    element.style.transform = `translate(${x}px, ${y}px) scale(${w / Number(element.dataset.full)})`
    show(element, seen)
  }
  for (const element of stage.querySelectorAll<HTMLElement>("[data-tag]")) {
    const { x, y, seen } = frame.tags[ringIds.findIndex((ring) => ring === element.dataset.tag)]
    element.style.transform = `translate(${x}px, ${y}px)`
    show(element, seen)
  }
}

const paintWords = (stage: HTMLElement, away: number, lean: number, compact: boolean) => {
  for (const element of stage.querySelectorAll<HTMLElement>("[data-words]")) {
    const slide = compact ? `0, ${lean * 90}px` : `${lean * -150}px, 0`
    element.style.opacity = away ? `${1 - away}` : ""
    element.style.transform = away ? `translate(${slide})` : ""
  }
  const strip = stage.querySelector<HTMLElement>("[data-strip]")
  if (strip) strip.style.transform = away ? `translateY(${away * 100}%)` : ""
}

export { paintBodies, paintRings, paintWords }
