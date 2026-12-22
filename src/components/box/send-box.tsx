import { Field, FieldLabel } from "@ui-sdk/react/field"
import { Input } from "@ui-sdk/react/input"
import { giftUrl, type Gift } from "../../lib/gift-link"
import { Action } from "../ui/action"
import { PageTitle } from "../ui/page-title"
import { CopyLink } from "./copy-link"

const SendBox = ({ gift, onOpen }: { gift: Gift; onOpen: () => void }) => {
  const url = giftUrl(gift)
  const who = gift.name.trim() || "someone"

  return (
    <>
      <div className="order-1 flex flex-col gap-2 wide:gap-4">
        <PageTitle className="text-heading leading-none text-title">All shut</PageTitle>
        <p className="text-lead leading-snug text-pretty">
          Send this link to {who}. The lid stays on until they open it.
        </p>
      </div>
      <div className="order-3 flex flex-col items-start gap-5 wide:mt-6">
        <Field className="flex w-full flex-col gap-2.5">
          <FieldLabel className="text-lg font-bold wide:text-xl">Link to the box</FieldLabel>
          <Input
            readOnly
            value={url}
            onFocus={(event) => event.currentTarget.select()}
            className="h-14 w-full truncate rounded-tile bg-white px-5 text-lg text-ink wide:h-16"
          />
        </Field>
        <CopyLink url={url} />
        <div className="flex flex-wrap gap-x-6">
          <Action quiet href={url}>
            See what they'll see
          </Action>
          <Action quiet onClick={onOpen}>
            Take the lid off
          </Action>
        </div>
      </div>
    </>
  )
}

export { SendBox }
