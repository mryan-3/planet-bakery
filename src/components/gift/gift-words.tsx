import type { Gift } from "../../lib/gift-link"
import { listPlanets, sliceCount } from "../../lib/words"
import { Action } from "../ui/action"
import { PageTitle } from "../ui/page-title"

type GiftWordsProps = { gift: Gift; open: boolean; onOpen: () => void }

const GiftWords = ({ gift, open, onOpen }: GiftWordsProps) => (
  <>
    <div className="order-1 flex animate-rise flex-col gap-2 wide:gap-4">
      <PageTitle className="text-heading leading-none text-balance wrap-anywhere text-title">
        {open ? "Dig in" : gift.name ? `${gift.name}, you've got cake` : "You've got cake"}
      </PageTitle>
      <p className="text-lead leading-snug text-pretty">
        {open
          ? `${sliceCount(gift.slices.length)}, cut from ${listPlanets(gift.slices)}. Tap one to see the cake it came from.`
          : "Someone packed you a box from Planet Bakery. Every slice was cut from a real planet, more or less."}
      </p>
    </div>
    <div className="order-3 wide:mt-6">
      {open ? (
        <Action href="#/">Pack a box of your own</Action>
      ) : (
        <Action onClick={onOpen}>Open the box</Action>
      )}
    </div>
  </>
)

export { GiftWords }
