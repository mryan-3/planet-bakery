import type { Slice } from "../../lib/box-store"
import { boxLeast } from "../../lib/gift-link"
import { boxSummary } from "../../lib/words"
import { Action } from "../ui/action"
import { PageTitle } from "../ui/page-title"
import { BoxLayout } from "./box-layout"
import { CakeBox } from "./cake-box"
import { EmptySlot } from "./empty-slot"
import { RemoveSlice } from "./remove-slice"
import { SliceShelf } from "./slice-shelf"
import { Slot } from "./slot"

type PackBoxProps = { slices: Slice[]; name: string; from: string }

const PackBox = ({ slices, name, from }: PackBoxProps) => {
  const count = slices.length
  const places = Math.max(boxLeast, count)
  const missing = Array.from({ length: places - count }, (_, i) => count + i + 1)

  return (
    <BoxLayout
      words={
        <>
          <div className="order-1 flex flex-col gap-3 wide:gap-6">
            <PageTitle className="text-heading leading-none text-title">Your box</PageTitle>
            <p aria-live="polite" className="max-w-120 text-lead leading-normal text-pretty">
              {boxSummary(count)}
            </p>
          </div>
          <div className="order-3 flex flex-col items-start gap-6 wide:mt-9">
            <SliceShelf count={count} />
            {count >= boxLeast && <Action href="#/box/send">Close the lid</Action>}
            <p className="text-note">This is a pretend bakery. Nothing is for sale, sadly.</p>
          </div>
        </>
      }
      box={
        <CakeBox places={places} name={name} from={from} closed={false}>
          {slices.map((slice, i) => (
            <Slot key={slice.id} planet={slice.planet}>
              <RemoveSlice slice={slice} place={i + 1} />
            </Slot>
          ))}
          {missing.map((place) => (
            <EmptySlot key={place} place={place} />
          ))}
        </CakeBox>
      }
    />
  )
}

export { PackBox }
