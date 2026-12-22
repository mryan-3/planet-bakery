type Layer = {
  slug: string
  flavour: string
  real: string
  share: number
  tone: string
  fact: string
  aside: string
}

const layer = (
  share: number, tone: string, flavour: string, real: string, fact: string, aside: string,
): Layer => ({ slug: flavour.toLowerCase().replaceAll(" ", "-"), flavour, real, share, tone, fact, aside })

const layers = {
  venus: [
    layer(28, "bg-chocolate text-white", "Chocolate crust", "Crust",
      "This is the ground on Venus: rock covered in old lava, with more volcanoes than any other planet. The air above it is hot enough to melt lead.",
      "We used a blowtorch. Venus didn't need one."),
    layer(664, "bg-ginger text-chocolate", "Ginger sponge", "Rocky mantle",
      "Under the crust there is probably about 2,900 km of hot rock. Venus is almost the same size as Earth, so scientists start from Earth's recipe and adjust it.",
      "Same tin, very different cake."),
    layer(480, "bg-lime text-chocolate", "Sour lime curd", "Core, probably liquid metal",
      "The core should be iron, and at least some of it is probably liquid. Yet Venus has no magnetic field of its own, and nobody is quite sure why.",
      "Sour, and a bit of a mystery."),
    layer(268, "bg-burnt-sugar text-white", "Burnt sugar", "Solid centre, if there is one",
      "There may be a solid ball in the middle, like Earth's, or nothing solid at all. The longest any lander has lasted down there is about two hours, which isn't long enough to find out.",
      "Crack it open and tell us."),
  ],
  earth: [
    layer(28, "bg-chocolate text-white", "Chocolate crust", "Crust",
      "The only part anyone has ever stood on. It's about 35 km thick under the land and only 7 km under the sea. For its size, that's thinner than an eggshell.",
      "The deepest hole ever dug didn't get through it. Your fork will."),
    layer(146, "bg-vanilla text-chocolate", "Vanilla", "Upper mantle",
      "Solid rock, but hot enough to creep along about as fast as your fingernails grow. That slow creep carries the continents around.",
      "Diamonds form down here. Chew carefully."),
    layer(494, "bg-caramel-sponge text-chocolate", "Caramel sponge", "Lower mantle",
      "About 2,200 km of hot, squeezed rock. More than half of the whole planet is this one layer.",
      "It's solid, but give it a few million years and it flows."),
    layer(501, "bg-caramel text-chocolate", "Runny caramel", "Outer core, liquid metal",
      "This is Earth's outer core: liquid iron and nickel, about 2,260 km thick. It never stops churning, and that churning makes the magnetic field that points your compass north.",
      "At its hottest it matches the surface of the Sun. Blow on it first."),
    layer(271, "bg-toffee text-white", "Hard toffee", "Inner core, solid metal",
      "A ball of iron and nickel about the size of Pluto. It's hot enough to melt, but the weight of everything above squeezes it solid.",
      "It grows by about a millimetre a year. We can wait."),
  ],
  mars: [
    layer(28, "bg-chocolate text-white", "Chocolate crust", "Crust",
      "The ground on Mars is rusty, which is why the planet looks red. The crust is around 50 km thick, thicker than most of Earth's on a planet half the width.",
      "The dust gets everywhere. So does ours."),
    layer(725, "bg-red-velvet text-white", "Red velvet", "Rocky mantle",
      "About 1,700 km of rock. It once fed Olympus Mons, the tallest volcano in the solar system. We know how deep it goes because a lander called InSight listened to marsquakes.",
      "It has a kick. That's the chilli."),
    layer(432, "bg-molten-chocolate text-white", "Molten chocolate", "Core, liquid metal",
      "Liquid iron with lighter things such as sulphur mixed in. It stopped making a magnetic field for the whole planet about four billion years ago.",
      "Best eaten while it still moves."),
    layer(255, "bg-cherry text-white", "Cherry candy", "Solid centre, probably",
      "In 2025, scientists went back over old marsquake recordings and found signs of a solid ball here, about 600 km from middle to edge. Not everyone is convinced yet.",
      "It might just be a cherry stone."),
  ],
  jupiter: [
    layer(130, "bg-buttercream text-chocolate", "Buttercream", "Cloud tops",
      "Jupiter has no ground. The stripes are clouds of ammonia ice, pulled into bands by winds of hundreds of kilometres an hour. The real cloud layer is only about 50 km deep.",
      "We were generous with the icing."),
    layer(262, "bg-mocha text-chocolate", "Mocha sponge", "Hydrogen",
      "Below the clouds it's nearly all hydrogen and helium. There's no surface to land on. It just gets thicker and hotter until the gas behaves like a liquid.",
      "You'd sink. So does the coffee."),
    layer(393, "bg-chocolate-sponge text-white", "Chocolate sponge", "Hydrogen squeezed into liquid metal",
      "Deep down, hydrogen is pressed so hard that it carries electricity like a metal. That gives Jupiter the strongest magnetic field of any planet.",
      "Please don't microwave this one."),
    layer(393, "bg-cherry-jam text-white", "Cherry jam", "A blurry core, rock mixed in",
      "We used to picture a neat, solid core. Then the Juno spacecraft found a wide blur instead, with rock and ice stirred into the hydrogen.",
      "Somebody overmixed it. We think it's better this way."),
    layer(262, "bg-white-truffle text-chocolate", "White truffle", "The densest part",
      "There may be a small packed heart in the very middle, or it may just be the thickest part of the mix. Either way it's far hotter than the surface of the Sun.",
      "Nobody has seen it, so nobody can say we got it wrong."),
  ],
  saturn: [
    layer(130, "bg-buttercream text-chocolate", "Buttercream", "Cloud tops",
      "Pale clouds of ammonia ice, combed into stripes by winds of up to 1,800 km an hour. At the north pole they make a six-sided pattern wider than two Earths.",
      "We only had a round comb."),
    layer(561, "bg-vanilla-airy text-chocolate", "Airy vanilla", "Hydrogen gas",
      "Mostly hydrogen and helium. Saturn is so light for its size that it would float in water, if you could find a big enough bath.",
      "Do not dunk."),
    layer(446, "bg-blackcurrant text-white", "Blackcurrant", "Hydrogen squeezed into liquid metal",
      "Here the hydrogen acts like liquid metal. Helium probably falls through it like rain, which helps to keep Saturn warmer than it should be.",
      "It stains. Rain usually doesn't."),
    layer(303, "bg-praline text-white", "Praline", "Rock and ice, roughly",
      "About 17 Earths' worth of rock and ice, mixed into the hydrogen around it. The Cassini spacecraft helped to find it by watching ripples in the rings.",
      "The rings gave the recipe away."),
  ],
}

export { layers }
export type { Layer }
