import { giftUrl, type Gift } from "../../lib/gift-link"
import { Action } from "../ui/action"
import { PageTitle } from "../ui/page-title"
import { BoxLayout } from "./box-layout"
import { CakeBox } from "./cake-box"
import { CardFields } from "./card-fields"
import { CopyLink } from "./copy-link"
import { RidePicker } from "./ride-picker"
import { Slot } from "./slot"

const SendBox = ({ gift }: { gift: Gift }) => (
  <BoxLayout
    words={
      <>
        <div className="order-1 flex flex-col gap-3">
          <PageTitle className="text-layer leading-none text-title">Send it off</PageTitle>
          <p className="max-w-120 text-lead leading-normal text-pretty">
            Fill in the card, pick a ride, and we'll make a link. The lid stays shut until they open it.
          </p>
        </div>
        <div className="order-3 flex flex-col items-start gap-5 wide:mt-6 wide:max-w-130">
          <CardFields gift={gift} />
          <RidePicker ride={gift.ride} />
          <CopyLink url={giftUrl(gift)}>
            <Action quiet href="#/box/preview">
              Preview it
            </Action>
            <Action quiet href="#/box">
              Take the lid off
            </Action>
          </CopyLink>
        </div>
      </>
    }
    box={
      <CakeBox places={gift.slices.length} name={gift.name} from={gift.from} closed>
        {gift.slices.map((planet, i) => (
          <Slot key={i} planet={planet} />
        ))}
      </CakeBox>
    }
  />
)

export { SendBox }
