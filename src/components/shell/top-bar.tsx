import { planetIds, planets } from "../../data/planets"
import { useBox } from "../../lib/box-store"
import { planetPath, type Route } from "../../lib/route"
import { BarLink } from "./bar-link"

const TopBar = ({ route }: { route: Route }) => {
  const { slices } = useBox()
  const inLayer = route.place === "planet" && route.layer !== null
  const browsing = route.place === "table" || (route.place === "planet" && !inLayer)
  const planet = route.place === "planet" ? route.planet : null

  return (
    <header
      className={`relative z-50 flex items-center justify-between px-gutter pt-[max(0.5rem,env(safe-area-inset-top))] pb-1 text-ink wide:pt-6 ${inLayer ? "max-wide:bg-ground" : ""}`}
    >
      <a href="#/" className="flex min-h-11 items-center font-display text-2xl whitespace-nowrap wide:text-3xl">
        Planet Bakery
      </a>
      {browsing && (
        <nav aria-label="Planets" className="absolute inset-x-0 mx-auto hidden w-fit gap-8 wide:flex">
          <BarLink href="#/" current={route.place === "table"}>
            The table
          </BarLink>
          {planetIds.map((id) => (
            <BarLink key={id} href={planetPath(id)} current={id === planet}>
              {planets[id].name}
            </BarLink>
          ))}
        </nav>
      )}
      {browsing && (
        <BarLink href="#/box" box>
          Your box ({slices.length})
        </BarLink>
      )}
      {route.place === "box" && route.step !== "preview" && (
        <BarLink href="#/">
          Back<span className="hidden wide:inline">&nbsp;to the cakes</span>
        </BarLink>
      )}
    </header>
  )
}

export { TopBar }
