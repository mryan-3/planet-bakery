import { entrance } from "../../lib/entrance"
import { useEffect, useRef, type ReactNode } from "react"

let firstPage = true

const PageTitle = ({ children, className }: { children: ReactNode; className: string }) => {
  const heading = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (!firstPage && !entrance.byScroll) heading.current?.focus({ preventScroll: true })
    firstPage = false
  }, [])

  return (
    <h1 ref={heading} tabIndex={-1} className={`font-display ${className}`}>
      {children}
    </h1>
  )
}

export { PageTitle }
