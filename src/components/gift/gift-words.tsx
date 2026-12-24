import type { RideId } from "../../data/rides"
import type { Gift } from "../../lib/gift-link"
import { giftArrival, giftGreeting, listPlanets, sliceCount } from "../../lib/words"
import { Action } from "../ui/action"
import { PageTitle } from "../ui/page-title"
import { Note } from "./note"

type GiftWordsProps = { gift: Gift; open: boolean; onOpen: () => void }

const landed: Record<RideId, string> = {
  rover: "[animation-delay:3000ms]",
  comet: "[animation-delay:1200ms]",
  parachute: "[animation-delay:3100ms]",
}

const GiftWords = ({ gift, open, onOpen }: GiftWordsProps) => {
  const { from, note, ride, slices } = gift
  const wait = open ? "" : landed[ride]
  const story = open
    ? `${sliceCount(slices.length)}, cut from ${listPlanets(slices)}. Tap one to see the cake it came from.`
    : giftArrival(gift)

  return (
    <>
      <div className={`order-1 flex animate-rise flex-col gap-3 wide:gap-6 ${wait}`}>
        <PageTitle className="text-greeting leading-[1.05] text-balance wrap-anywhere text-title">
          {open ? "Dig in" : giftGreeting(gift)}
        </PageTitle>
        <p className="max-w-120 text-lead leading-normal text-pretty">{story}</p>
        {open && note && <Note note={note} from={from} />}
      </div>
      <div className={`order-3 animate-rise wide:mt-9 ${wait}`}>
        {open ? <Action href="#/">Pack a box of your own</Action> : <Action onClick={onOpen}>Open the box</Action>}
      </div>
    </>
  )
}

export { GiftWords }
