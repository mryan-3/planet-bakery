const base = 1000

const scallop = (lobes: number) => {
  const step = (2 * Math.PI) / lobes
  const bump = ((Math.PI * base) / lobes) * 1.08
  const arcs = Array.from({ length: lobes }, (_, i) => {
    const angle = step * (i + 1)
    return `A${bump.toFixed(2)} ${bump.toFixed(2)} 0 0 1 ${(base * Math.cos(angle)).toFixed(2)} ${(base * Math.sin(angle)).toFixed(2)}`
  })
  return `M${base} 0${arcs.join("")}Z`
}

export { base, scallop }
