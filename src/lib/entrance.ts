import { useState } from "react"

// Words that arrive by scrolling are faded in by the scroll itself, so they skip their own entrance.
const entrance = { byScroll: false }

const useEntrance = () => useState(() => !entrance.byScroll)[0]

export { entrance, useEntrance }
