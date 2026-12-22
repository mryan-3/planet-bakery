import { Button } from "@ui-sdk/react/button"
import { Icon } from "../ui/icon"

const EmptySlot = ({ place }: { place: number }) => (
  <li className="aspect-5/7 wide:aspect-29/36">
    <Button
      render={<a href="#/" />}
      aria-label={`Pick a cake for place ${place}`}
      className="pressable flex size-full items-center justify-center rounded-tile bg-ink/9 text-ink hover:bg-ink/15"
    >
      <Icon name="plus" className="size-8" />
    </Button>
  </li>
)

export { EmptySlot }
