import { giftPreview } from "../../src/lib/gift-preview"

type Visit = { request: Request; params: { code: string }; env: { ASSETS: { fetch: (url: URL) => Promise<Response> } } }

export const onRequest = async ({ request, params, env }: Visit) => {
  const { origin } = new URL(request.url)
  const page = await env.ASSETS.fetch(new URL("/", origin))
  return new Response(giftPreview(await page.text(), params.code, origin), {
    status: page.status,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "no-cache",
      "referrer-policy": "no-referrer",
      "x-robots-tag": "noindex",
    },
  })
}
