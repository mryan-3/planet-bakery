import { Field, FieldLabel } from "@ui-sdk/react/field"
import { Radio, RadioGroup } from "@ui-sdk/react/radio"
import { isRideId, rideIds, rides, type RideId } from "../../data/rides"
import { writeCard } from "../../lib/box-store"

const RidePicker = ({ ride }: { ride: RideId }) => (
  <Field className="flex w-full flex-col gap-1.5">
    <FieldLabel className="font-bold">How should it get there?</FieldLabel>
    <RadioGroup
      value={ride}
      onValueChange={(next) => typeof next === "string" && isRideId(next) && writeCard({ ride: next })}
      className="grid grid-cols-3 gap-2 wide:gap-3"
    >
      {rideIds.map((id) => (
        <label
          key={id}
          className="pressable relative flex cursor-pointer flex-col items-center rounded-tile bg-white/45 px-1 pt-2 pb-2.5 text-center hover:bg-white/70 has-data-checked:bg-white has-data-checked:ring-3 has-data-checked:ring-ink has-focus-visible:outline-3 has-focus-visible:outline-offset-4 has-focus-visible:outline-ink"
        >
          <Radio value={id} className="absolute inset-0 rounded-tile opacity-0" />
          <img src={`/rides/${id}.webp`} alt="" className="h-16 w-full object-contain wide:h-18" />
          <span className="mt-1 text-sm font-bold wide:text-base">{rides[id].name}</span>
          <span className="hidden text-sm wide:block">{rides[id].time}</span>
        </label>
      ))}
    </RadioGroup>
  </Field>
)

export { RidePicker }
