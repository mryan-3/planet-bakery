import { Button } from "@ui-sdk/react/button"
import { planets } from "../../data/planets"
import { removeSlice, type Slice } from "../../lib/box-store"
import { Icon } from "../ui/icon"

const RemoveSlice = ({ slice, place }: { slice: Slice; place: number }) => (
  <Button
    aria-label={`Take out slice ${place}, ${planets[slice.planet].name}`}
    onClick={() => removeSlice(slice.id)}
    className="pressable absolute top-0 right-0 flex size-11 items-center justify-center rounded-full hover:bg-white/50"
  >
    <Icon name="close" className="size-5" />
  </Button>
)

export { RemoveSlice }
