import { useEntrance } from "../../lib/entrance"
import { PageTitle } from "../ui/page-title"

const TableView = () => {
  const rise = useEntrance() ? "animate-rise" : ""
  return (
    <div className="pointer-events-none text-ink">
      <div data-words className="absolute top-18 left-gutter z-10 wide:top-hero-y">
        <PageTitle className={`max-w-[5.6em] text-hero leading-none text-balance ${rise}`}>Baked by the Sun</PageTitle>
      </div>
      <p data-words className="absolute top-28 right-gutter z-30 hidden w-copy text-lead leading-snug text-pretty wide:block">
        Eight planets on one table, in their real order. Five are out of the oven. The rest are still
        baking.
      </p>
    </div>
  )
}

export { TableView }
