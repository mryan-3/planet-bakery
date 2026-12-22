import { PageTitle } from "../ui/page-title"

const TableView = () => (
  <div className="pointer-events-none text-ink">
    <PageTitle className="absolute top-18 left-gutter z-10 max-w-[5.6em] animate-rise text-hero leading-none text-balance wide:top-hero-y">
      Baked by the Sun
    </PageTitle>
    <p className="absolute top-28 right-gutter z-30 hidden w-copy animate-rise text-lead leading-snug text-pretty wide:block">
      Eight planets on one table, in their real order. Five are out of the oven. The rest are still
      baking.
    </p>
  </div>
)

export { TableView }
