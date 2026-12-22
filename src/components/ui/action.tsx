import { Button } from "@ui-sdk/react/button"
import type { ComponentProps, ReactElement, ReactNode } from "react"

type ActionProps = {
  children: ReactNode
  href?: string
  quiet?: boolean
  onClick?: ComponentProps<typeof Button>["onClick"]
}

const shape =
  "pressable inline-flex items-center justify-center gap-2.5 text-lg font-bold whitespace-nowrap select-none wide:text-xl"
const solid = "h-14 rounded-full bg-ink px-7 text-white wide:h-15"
const plain = "h-11 text-ink underline underline-offset-4"

const Action = ({ children, href, quiet, onClick }: ActionProps) => {
  const link: ReactElement | undefined = href ? <a href={href} /> : undefined
  return (
    <Button render={link} onClick={onClick} className={`${shape} ${quiet ? plain : solid}`}>
      {children}
    </Button>
  )
}

export { Action }
