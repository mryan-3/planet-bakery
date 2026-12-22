import type { ReactNode } from "react"

type BarLinkProps = { href: string; children: ReactNode; current?: boolean; box?: boolean }

const BarLink = ({ href, children, current, box }: BarLinkProps) => (
  <a
    href={href}
    aria-current={current ? "page" : undefined}
    data-box-link={box ? "" : undefined}
    className="flex min-h-11 items-center text-lg font-bold whitespace-nowrap tabular-nums decoration-2 underline-offset-4 hover:underline aria-[current=page]:underline wide:text-xl"
  >
    {children}
  </a>
)

export { BarLink }
