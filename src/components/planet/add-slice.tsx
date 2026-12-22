import { useState } from "react"
import type { Planet } from "../../data/planets"
import { addSlice, useBox } from "../../lib/box-store"
import { flySlice } from "../../lib/fly-slice"
import { boxLimit } from "../../lib/gift-link"
import { Action } from "../ui/action"

const AddSlice = ({ planet }: { planet: Planet }) => {
  const { slices } = useBox()
  const [added, setAdded] = useState(false)
  const full = slices.length >= boxLimit

  const add = () => {
    if (!addSlice(planet.id)) return
    setAdded(true)
    flySlice(planet.id)
  }

  return (
    <>
      {full ? <Action href="#/box">Open your full box</Action> : <Action onClick={add}>Add a slice</Action>}
      <p role="status" className="sr-only">
        {added && `${planet.name} slice added. ${slices.length} of ${boxLimit} in your box.`}
      </p>
    </>
  )
}

export { AddSlice }
