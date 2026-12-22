import type { ReactNode } from "react"
import { Lid } from "./lid"

type CakeBoxProps = { places: number; name: string; from: string; closed: boolean; children: ReactNode }

// Six columns to share out, so five slices sit as three over two with no gaps.
const shapes: Record<number, string> = {
  1: "[&>li]:col-span-6",
  2: "[&>li]:col-span-3",
  3: "[&>li]:col-span-2",
  4: "[&>li]:col-span-3 max-wide:[&>li]:aspect-square",
  5: "[&>li]:col-span-2 [&>li:nth-child(n+4)]:col-span-3 [&>li:nth-child(n+4)]:aspect-12/11 wide:[&>li:nth-child(n+4)]:aspect-5/4",
  6: "[&>li]:col-span-2",
}
const narrow = "mx-auto max-w-80 wide:max-w-none wide:w-tray-two"
const widths: Record<number, string> = { 1: narrow, 2: narrow, 4: narrow }

const label = (name: string, from: string) => {
  const start = name.trim() ? `For ${name.trim()}, from` : "From"
  return `${start} ${from.trim() || "Planet Bakery"}`
}

const CakeBox = ({ places, name, from, closed, children }: CakeBoxProps) => (
  <div className={`relative w-full rounded-box bg-white p-3 wide:p-tray-edge ${widths[places] ?? "wide:w-tray"}`}>
    <div inert={closed}>
      <ul className={`grid grid-cols-6 gap-2 wide:gap-3 ${shapes[places]}`}>{children}</ul>
      <p className="px-2 pt-3 pb-1 text-center font-display text-xl wrap-anywhere text-title wide:pt-5 wide:pb-0 wide:text-3xl">
        {label(name, from)}
      </p>
    </div>
    <Lid name={name.trim()} from={from.trim()} closed={closed} />
  </div>
)

export { CakeBox }
