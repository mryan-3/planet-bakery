import type { ReactNode } from "react"

const BoxLayout = ({ words, box, still }: { words: ReactNode; box: ReactNode; still?: boolean }) => (
  <div className="relative z-30 mx-auto flex w-full max-w-120 flex-col gap-6 px-gutter pt-2 pb-10 text-ink wide:max-w-pair wide:flex-1 wide:flex-row wide:items-center wide:gap-between wide:pt-6 wide:pb-16">
    <div className="contents wide:block wide:min-w-0 wide:flex-1">{words}</div>
    <div className={`order-2 wide:shrink-0 ${still ? "" : "animate-rise"}`}>{box}</div>
  </div>
)

export { BoxLayout }
