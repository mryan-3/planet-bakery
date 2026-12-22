import { Action } from "../ui/action"
import { PageTitle } from "../ui/page-title"

const LostBox = () => (
  <div className="relative z-30 flex max-w-150 flex-col items-start gap-5 px-gutter pt-10 text-ink wide:pt-24">
    <PageTitle className="text-heading leading-none text-balance text-title">This box got squashed</PageTitle>
    <p className="text-lead leading-snug text-pretty">
      Part of the link went missing on the way here. Ask for it again, or go and look at the cakes.
    </p>
    <Action href="#/">See the cakes</Action>
  </div>
)

export { LostBox }
