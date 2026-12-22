const Lid = ({ name, closed }: { name: string; closed: boolean }) => (
  <div
    aria-hidden={!closed}
    className={`pointer-events-none absolute -inset-1.5 flex flex-col items-center justify-center gap-4 rounded-box bg-title px-6 text-center text-white transition-[translate,rotate,opacity,visibility] motion-reduce:transition-opacity ${closed ? "duration-600 ease-lid" : "invisible -translate-y-[130vh] -rotate-12 duration-900 ease-travel motion-reduce:opacity-0"}`}
  >
    <img src="/cakes/sun.webp" alt="" className="w-2/5" />
    <p className="font-display text-4xl leading-none text-balance wrap-anywhere wide:text-6xl">
      {name ? `For ${name}` : "Baked by the Sun"}
    </p>
    <p className="text-lg font-bold wide:text-xl">from Planet Bakery</p>
  </div>
)

export { Lid }
