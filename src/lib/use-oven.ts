import { useEffect, useState } from "react"

const decode = (src: string) => {
  const image = new Image()
  image.src = src
  return image.decode?.().catch(() => undefined)
}

const useOven = (wanted: boolean, images: string[]) => {
  const [inOven, setInOven] = useState(
    () => wanted && !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,
  )

  useEffect(() => {
    if (!inOven) return
    let stopped = false
    const longest = new Promise((resolve) => setTimeout(resolve, 1500))
    void Promise.race([Promise.all(images.map(decode)), longest]).then(() => {
      if (!stopped) setInOven(false)
    })
    return () => {
      stopped = true
    }
  }, [inOven, images])

  return inOven && wanted
}

export { useOven }
