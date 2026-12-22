import { useState } from "react"
import { useBox } from "../../lib/box-store"
import { boxSize } from "../../lib/gift-link"
import { BoxLayout } from "./box-layout"
import { CakeBox } from "./cake-box"
import { EmptySlot } from "./empty-slot"
import { FillBox } from "./fill-box"
import { RemoveSlice } from "./remove-slice"
import { SendBox } from "./send-box"
import { Slot } from "./slot"

const BoxView = () => {
  const { name, slices } = useBox()
  const [closed, setClosed] = useState(false)
  const spare = Array.from({ length: boxSize - slices.length }, (_, i) => slices.length + i + 1)

  return (
    <BoxLayout
      words={
        closed ? (
          <SendBox gift={{ name, slices: slices.map((slice) => slice.planet) }} onOpen={() => setClosed(false)} />
        ) : (
          <FillBox name={name} count={slices.length} onClose={() => setClosed(true)} />
        )
      }
      box={
        <CakeBox name={name} closed={closed}>
          {slices.map((slice, i) => (
            <Slot key={slice.id} planet={slice.planet}>
              <RemoveSlice slice={slice} place={i + 1} />
            </Slot>
          ))}
          {spare.map((place) => (
            <EmptySlot key={place} place={place} />
          ))}
        </CakeBox>
      }
    />
  )
}

export { BoxView }
