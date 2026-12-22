import { Field, FieldLabel } from "@ui-sdk/react/field"
import { Input } from "@ui-sdk/react/input"
import { Textarea } from "@ui-sdk/react/textarea"
import { writeCard } from "../../lib/box-store"
import { nameLimit, noteLimit, type Gift } from "../../lib/gift-link"

const label = "font-bold"
const box = "w-full rounded-tile bg-white px-4 text-title"

const CardFields = ({ gift }: { gift: Gift }) => (
  <div className="grid w-full grid-cols-2 gap-x-3 gap-y-4">
    <Field className="flex flex-col gap-1.5">
      <FieldLabel className={label}>Who's it for?</FieldLabel>
      <Input
        value={gift.name}
        maxLength={nameLimit}
        autoComplete="off"
        onValueChange={(name) => writeCard({ name })}
        className={`${box} h-13 font-display text-xl`}
      />
    </Field>
    <Field className="flex flex-col gap-1.5">
      <FieldLabel className={label}>Who's it from?</FieldLabel>
      <Input
        value={gift.from}
        maxLength={nameLimit}
        autoComplete="off"
        onValueChange={(from) => writeCard({ from })}
        className={`${box} h-13 font-display text-xl`}
      />
    </Field>
    <Field className="col-span-2 flex flex-col gap-1.5">
      <FieldLabel className={label}>A note under the lid</FieldLabel>
      <Textarea
        rows={2}
        value={gift.note}
        maxLength={noteLimit}
        placeholder="You're out of this world"
        onValueChange={(note) => writeCard({ note })}
        className={`${box} resize-none py-3 text-lg leading-snug placeholder:text-ink/75`}
      />
    </Field>
  </div>
)

export { CardFields }
