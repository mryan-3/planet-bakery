const paths = {
  back: "M20 12H4M10 6l-6 6 6 6",
  close: "M6 6l12 12M18 6L6 18",
  plus: "M12 5v14M5 12h14",
}

const Icon = ({ name, className = "size-6" }: { name: keyof typeof paths; className?: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={`fill-none stroke-current ${className}`}>
    <path d={paths[name]} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export { Icon }
