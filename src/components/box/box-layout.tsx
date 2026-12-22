import type { ReactNode } from "react"

const BoxLayout = ({ words, box }: { words: ReactNode; box: ReactNode }) => (
  <div className="relative z-30 mx-auto flex max-w-120 flex-col gap-6 px-gutter pt-2 pb-10 text-ink wide:max-w-none wide:flex-row wide:items-center wide:justify-between wide:pt-9">
    <div className="contents wide:block wide:w-words">{words}</div>
    <div className="order-2 animate-rise">{box}</div>
  </div>
)

export { BoxLayout }
