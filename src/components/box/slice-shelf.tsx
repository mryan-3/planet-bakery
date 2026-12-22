import { Button } from "@ui-sdk/react/button"
import { planetIds, planets } from "../../data/planets"
import { addSlice } from "../../lib/box-store"
import { boxLimit } from "../../lib/gift-link"

const SliceShelf = ({ count }: { count: number }) => {
  if (count >= boxLimit) return null
  return (
    <div className="flex w-full flex-col gap-3">
      <p className="text-lg font-bold wide:text-xl">{count ? "Pop another one in" : "Pop one in"}</p>
      <ul className="grid grid-cols-4 gap-2 wide:w-fit wide:gap-3">
        {planetIds.map((id) => (
          <li key={id} data-look={id}>
            <Button
              aria-label={`Add ${planets[id].name}`}
              onClick={() => addSlice(id)}
              className="pressable flex w-full flex-col items-center gap-1 rounded-tile bg-ground pt-2 pb-1.5 text-ink ring-2 ring-white hover:bg-white wide:w-20"
            >
              <img src={`/slices/${id}.webp`} alt="" className="h-12 w-full object-contain wide:h-15" />
              <span className="text-sm font-bold">{planets[id].name}</span>
            </Button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export { SliceShelf }
