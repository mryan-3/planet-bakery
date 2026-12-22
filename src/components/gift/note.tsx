const Note = ({ note, from }: { note: string; from: string }) => (
  <figure className="max-w-120 -rotate-1 animate-settle rounded-tile bg-white p-5 text-title [animation-delay:900ms] wide:p-7">
    <blockquote className="font-display text-xl leading-snug whitespace-pre-line text-pretty wrap-anywhere wide:text-2xl">
      {note}
    </blockquote>
    {from && <figcaption className="mt-2 font-bold wrap-anywhere text-ink">{from}</figcaption>}
  </figure>
)

export { Note }
