import type { PlanetId } from "../data/planets"

const flySlice = (planet: PlanetId) => {
  const cake = document.querySelector(`[data-picture="${planet}"]`)
  const target = document.querySelector("[data-box-link]")
  if (!cake || !target || !Element.prototype.animate) return
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

  const from = cake.getBoundingClientRect()
  const to = target.getBoundingClientRect()
  const width = from.width * 0.4
  const image = new Image()
  image.src = `/slices/${planet}.webp`
  image.alt = ""
  image.className = "pointer-events-none fixed top-0 left-0 z-50"
  image.style.width = `${width}px`
  document.body.append(image)

  const x = from.left + from.width * 0.68
  const y = from.top + from.height * 0.08
  const endX = to.left + to.width / 2 - width / 2
  const endY = to.top + to.height / 2 - width / 2
  const flight = image.animate(
    [
      { transform: `translate(${x}px, ${y}px) scale(0.95)`, opacity: 0 },
      { transform: `translate(${x}px, ${y - 24}px) scale(1) rotate(-6deg)`, opacity: 1, offset: 0.25 },
      { transform: `translate(${endX}px, ${endY}px) scale(0.12) rotate(24deg)`, opacity: 1 },
    ],
    { duration: 620, easing: "cubic-bezier(0.65, 0, 0.15, 1)" },
  )
  void flight.finished.catch(() => undefined).then(() => image.remove())
}

export { flySlice }
