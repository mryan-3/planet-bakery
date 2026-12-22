import { useState } from "react"
import { boxSize, type Gift } from "../../lib/gift-link"
import { BoxLayout } from "../box/box-layout"
import { CakeBox } from "../box/cake-box"
import { Slot } from "../box/slot"
import { GiftSlice } from "./gift-slice"
import { GiftWords } from "./gift-words"

const GiftView = ({ gift }: { gift: Gift }) => {
  const [open, setOpen] = useState(false)

  return (
    <BoxLayout
      words={<GiftWords key={String(open)} gift={gift} open={open} onOpen={() => setOpen(true)} />}
      box={
        <CakeBox name={gift.name} closed={!open}>
          {gift.slices.map((planet, i) => (
            <Slot key={`${open}-${i}`} planet={planet} order={open ? i + 9 : 0} captioned>
              <GiftSlice planet={planet} place={i + 1} />
            </Slot>
          ))}
          {Array.from({ length: boxSize - gift.slices.length }, (_, i) => (
            <li key={`spare-${i}`} aria-hidden="true" className="aspect-5/7 rounded-tile bg-ink/9 wide:aspect-29/36" />
          ))}
        </CakeBox>
      }
    />
  )
}

export { GiftView }
