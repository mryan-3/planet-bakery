import type { ReactNode } from "react"
import type { BodyId } from "../../scene/types"

type PictureProps = { id: BodyId | "sun"; full: number; height: number; src?: string; children?: ReactNode }

const Picture = ({ id, full, height, src = `/cakes/${id}.webp`, children }: PictureProps) => (
  <span
    data-picture={id}
    data-full={full}
    className="absolute top-0 left-0 block origin-top-left transition-[translate] duration-300 ease-out will-change-transform group-active:translate-y-0 group-has-[a:hover]:-translate-y-2 motion-reduce:transition-none"
    style={{ width: full, height }}
  >
    <img src={src} alt="" draggable={false} className="block size-full max-w-none select-none" />
    {children}
  </span>
)

export { Picture }
