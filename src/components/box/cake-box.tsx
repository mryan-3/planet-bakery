import type { ReactNode } from "react"
import { Lid } from "./lid"

type CakeBoxProps = { name: string; closed: boolean; children: ReactNode }

const lidText = (name: string) => (name.trim() ? `For ${name.trim()}, from Planet Bakery` : "From Planet Bakery")

const CakeBox = ({ name, closed, children }: CakeBoxProps) => (
  <div className="relative w-full rounded-box bg-white p-3 wide:w-tray wide:p-tray-edge">
    <div inert={closed}>
      <ul className="grid grid-cols-3 gap-2 wide:gap-3">{children}</ul>
      <p className="px-2 pt-3 pb-1 text-center font-display text-xl wrap-anywhere text-title wide:pt-5 wide:pb-0 wide:text-3xl">
        {lidText(name)}
      </p>
    </div>
    <Lid name={name.trim()} closed={closed} />
  </div>
)

export { CakeBox }
