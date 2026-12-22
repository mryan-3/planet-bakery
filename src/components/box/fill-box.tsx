import { Field, FieldLabel } from "@ui-sdk/react/field"
import { Input } from "@ui-sdk/react/input"
import { setName } from "../../lib/box-store"
import { nameLimit } from "../../lib/gift-link"
import { boxSummary } from "../../lib/words"
import { Action } from "../ui/action"
import { PageTitle } from "../ui/page-title"

type FillBoxProps = { name: string; count: number; onClose: () => void }

const FillBox = ({ name, count, onClose }: FillBoxProps) => (
  <>
    <div className="order-1 flex flex-col gap-2 wide:gap-4">
      <PageTitle className="text-heading leading-none text-title">Your box</PageTitle>
      <p className="text-lead leading-snug text-pretty">{boxSummary(count)}</p>
    </div>
    {count > 0 && (
      <div className="order-3 flex flex-col items-start gap-5 wide:mt-6">
        <Field className="flex w-full flex-col gap-2.5">
          <FieldLabel className="text-lg font-bold wide:text-xl">Whose name goes on the lid?</FieldLabel>
          <Input
            value={name}
            maxLength={nameLimit}
            autoComplete="off"
            onValueChange={(value) => setName(value)}
            className="h-14 w-full rounded-tile bg-white px-5 font-display text-2xl text-title wide:h-16"
          />
        </Field>
        <Action onClick={onClose}>Close the lid</Action>
        <p className="text-note">This is a pretend bakery. Nothing is for sale, sadly.</p>
      </div>
    )}
  </>
)

export { FillBox }
