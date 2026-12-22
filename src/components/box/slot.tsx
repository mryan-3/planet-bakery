import type { ReactNode } from "react"
import type { PlanetId } from "../../data/planets"

type SlotProps = { planet: PlanetId; order?: number; captioned?: boolean; children?: ReactNode }

const Slot = ({ planet, order = 0, captioned, children }: SlotProps) => (
  <li
    data-look={planet}
    className="relative aspect-5/7 animate-settle rounded-tile bg-ground text-ink wide:aspect-29/36"
    style={{ animationDelay: `${order * 60}ms` }}
  >
    <img src={`/slices/${planet}.webp`} alt="" className={`absolute inset-0 size-full object-contain p-[9%] ${captioned ? "pb-[26%]" : ""}`} />
    {children}
  </li>
)

export { Slot }
