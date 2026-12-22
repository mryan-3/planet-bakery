import type { ReactNode } from "react"
import type { RideId } from "../../data/rides"

const rides: Record<RideId, { box: string; ride: string }> = {
  rover: { box: "animate-roll-in", ride: "right-[92%] -bottom-[6%] w-4/5 animate-rover wide:w-3/5" },
  comet: { box: "animate-swoop-in", ride: "-bottom-[10%] -left-1/3 w-full animate-comet" },
  parachute: { box: "animate-float-in", ride: "inset-x-0 bottom-[94%] mx-auto w-4/5 animate-canopy" },
}

const Delivery = ({ ride, children }: { ride: RideId; children: ReactNode }) => {
  const picture = (
    <img
      src={`/rides/${ride}.webp`}
      alt=""
      className={`pointer-events-none absolute z-10 max-w-none motion-reduce:hidden ${rides[ride].ride}`}
    />
  )
  const carried = ride === "parachute"

  return (
    <div className="relative">
      {!carried && picture}
      <div className={`relative motion-reduce:animate-none ${rides[ride].box}`}>
        {carried && picture}
        {children}
      </div>
    </div>
  )
}

export { Delivery }
