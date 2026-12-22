type LidProps = { name: string; from: string; closed: boolean }

const Lid = ({ name, from, closed }: LidProps) => (
  <div
    aria-hidden={!closed}
    className={`pointer-events-none absolute -inset-1.5 flex flex-col items-center justify-center gap-3 rounded-box bg-title px-6 text-center text-white transition-[translate,rotate,opacity,visibility] motion-reduce:transition-opacity ${closed ? "duration-600 ease-lid" : "invisible -translate-y-[130vh] -rotate-12 duration-900 ease-travel motion-reduce:opacity-0"}`}
  >
    <img src="/cakes/sun.webp" alt="" className="h-2/5 max-w-1/2 object-contain" />
    <p className="font-display text-3xl leading-none text-balance wrap-anywhere wide:text-5xl">
      {name ? `For ${name}` : "Baked by the Sun"}
    </p>
    <p className="text-lg font-bold wrap-anywhere wide:text-xl">from {from || "Planet Bakery"}</p>
  </div>
)

export { Lid }
