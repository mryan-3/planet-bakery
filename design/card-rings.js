const scallop = (r, lobes) => {
  const bump = ((Math.PI * r) / lobes) * 1.08
  const arcs = Array.from({ length: lobes }, (_, i) => {
    const angle = (2 * Math.PI * (i + 1)) / lobes
    return `A${bump} ${bump} 0 0 1 ${r * Math.cos(angle)} ${r * Math.sin(angle)}`
  })
  return `M${r} 0${arcs.join("")}Z`
}

const drawRings = (svg, [x, y], rings, ground) => {
  const paths = rings.map(([r, lobes, fill]) => `<path d="${scallop(r, lobes)}" fill="${fill}"/>`)
  svg.innerHTML = `<rect width="1200" height="630" fill="${ground}"/><g transform="translate(${x} ${y})">${paths.join("")}</g>`
}

export { drawRings }
