const rideIds = ["rover", "comet", "parachute"] as const
type RideId = (typeof rideIds)[number]

type Ride = { name: string; time: string; arrival: string }

const rides: Record<RideId, Ride> = {
  rover: { name: "By rover", time: "Slow and careful", arrival: "It came by rover, so it's been on the road a while." },
  comet: { name: "By comet", time: "Very, very fast", arrival: "It came by comet, so mind the icing." },
  parachute: { name: "By parachute", time: "Lands softly", arrival: "It came down by parachute, right way up." },
}

const isRideId = (value: string): value is RideId => (rideIds as readonly string[]).includes(value)

export { isRideId, rideIds, rides }
export type { RideId }
