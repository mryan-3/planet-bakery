import { useEffect, useMemo } from "react"
import { Cakes } from "./components/scene/cakes"
import { Rings } from "./components/scene/rings"
import { CurrentView } from "./components/shell/current-view"
import { TopBar } from "./components/shell/top-bar"
import { planetIds } from "./data/planets"
import { parseRoute, useHash, type Route } from "./lib/route"
import { pageTitle } from "./lib/page-title"
import { useOven } from "./lib/use-oven"
import { useSize } from "./lib/use-size"
import { useStage } from "./lib/use-stage"
import { fullSizes } from "./scene/full-sizes"
import { sceneFor } from "./scene/scene"
import type { View } from "./scene/types"

const cakeImages = ["sun", ...planetIds].map((id) => `/cakes/${id}.webp`)

const viewOf = (route: Route, inOven: boolean): View => {
  if (route.place === "planet") return route
  if (route.place === "table") return { place: inOven ? "oven" : "table" }
  return { place: "box" }
}

const App = () => {
  const hash = useHash()
  const route = useMemo(() => parseRoute(hash), [hash])
  const size = useSize()
  const inOven = useOven(route.place === "table", cakeImages)
  const view = useMemo(() => viewOf(route, inOven), [route, inOven])
  const scene = useMemo(() => sceneFor(view, size), [view, size])
  const { stage, canvas } = useStage(view, scene, size)
  const full = useMemo(() => fullSizes(size), [size])
  const planet = route.place === "planet" ? route.planet : null
  const look = planet ?? (route.place === "table" ? "table" : "earth")
  const fixed = planet !== null || route.place === "table"

  useEffect(() => {
    document.title = pageTitle(route)
  }, [route])

  return (
    <main
      ref={stage}
      data-look={look}
      className={`relative overflow-clip text-ink ${fixed && size.fits ? "touch-pinch-zoom" : ""} ${fixed ? "" : "flex flex-col"}`}
      style={{ ...scene.vars, minHeight: size.h, height: fixed ? size.h : undefined }}
    >
      <Rings canvas={canvas} />
      <Cakes scene={scene} full={full} planet={planet} close={route.place === "planet" && route.layer !== null} />
      <TopBar route={route} />
      <CurrentView route={route} />
    </main>
  )
}

export { App }
