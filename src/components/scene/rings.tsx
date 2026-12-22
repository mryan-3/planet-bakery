import type { RefObject } from "react"

const Rings = ({ canvas }: { canvas: RefObject<HTMLCanvasElement | null> }) => (
  <canvas ref={canvas} aria-hidden="true" className="absolute top-0 left-0 size-full" />
)

export { Rings }
