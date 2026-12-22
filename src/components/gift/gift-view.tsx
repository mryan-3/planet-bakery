import { useState } from "react"
import type { Gift } from "../../lib/gift-link"
import { BoxLayout } from "../box/box-layout"
import { CakeBox } from "../box/cake-box"
import { Slot } from "../box/slot"
import { Delivery } from "./delivery"
import { GiftSlice } from "./gift-slice"
import { GiftWords } from "./gift-words"

const GiftView = ({ gift }: { gift: Gift }) => {
  const [open, setOpen] = useState(false)

  return (
    <BoxLayout
      still
      words={<GiftWords key={String(open)} gift={gift} open={open} onOpen={() => setOpen(true)} />}
      box={
        <Delivery ride={gift.ride}>
          <CakeBox places={gift.slices.length} name={gift.name} from={gift.from} closed={!open}>
            {gift.slices.map((planet, i) => (
              <Slot key={`${open}-${i}`} planet={planet} order={open ? i + 9 : 0} captioned>
                <GiftSlice planet={planet} place={i + 1} />
              </Slot>
            ))}
          </CakeBox>
        </Delivery>
      }
    />
  )
}

export { GiftView }
