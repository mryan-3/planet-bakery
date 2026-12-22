import { useState } from "react"
import { giftOf, useBox } from "../../lib/box-store"
import { boxLeast } from "../../lib/gift-link"
import { GiftView } from "../gift/gift-view"
import { PackBox } from "./pack-box"
import { PreviewBar } from "./preview-bar"
import { SendBox } from "./send-box"

const BoxView = ({ step }: { step: "pack" | "send" | "preview" }) => {
  const box = useBox()
  const [round, setRound] = useState(0)
  const gift = giftOf(box)

  if (step === "preview" && box.slices.length >= boxLeast) {
    return (
      <>
        <GiftView key={round} gift={gift} />
        <PreviewBar gift={gift} onReplay={() => setRound(round + 1)} />
      </>
    )
  }
  if (step !== "pack" && box.slices.length >= boxLeast) return <SendBox gift={gift} />
  return <PackBox slices={box.slices} name={box.name} from={box.from} />
}

export { BoxView }
