import { decodeGift } from "./gift-link"
import { giftArrival, giftGreeting } from "./words"

const escapes: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }
const escape = (text: string) => text.replace(/[&<>"]/g, (char) => escapes[char])

// The note and the slices stay out of this, so a chat preview can't spoil the box.
const giftPreview = (page: string, code: string, origin: string) => {
  const gift = decodeGift(code)
  if (!gift) return page
  const tags: Record<string, string> = {
    "og:title": giftGreeting(gift),
    "og:description": giftArrival(gift),
    "og:url": `${origin}/for/${code}`,
    "og:image": `${origin}/share-${gift.ride}.jpg`,
    "og:image:alt": "A blue cake box from Planet Bakery with a sun tart on the lid. The words say: You've got cake.",
  }
  return Object.entries(tags).reduce(
    (html, [name, text]) =>
      html.replace(new RegExp(`(<meta property="${name}" content=")[^"]*`), (_, start) => start + escape(text)),
    page,
  )
}

export { giftPreview }
