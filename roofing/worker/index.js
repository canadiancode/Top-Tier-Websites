// Edge logic for toptierwebsites.ca/roofing/:
// - http:// and www → 301 to https://toptierwebsites.ca, so there is one canonical origin.
// - everything under /roofing/ is served from static assets.
// The domain root (/, /robots.txt, /llms.txt, /favicon.ico) is owned by another Worker, so it is not handled here.
export default {
  async fetch(request, env) {
    const url = new URL(request.url)

    // One canonical origin: https://toptierwebsites.ca
    const isProd = url.hostname.endsWith('toptierwebsites.ca')
    if (isProd && (url.protocol === 'http:' || url.hostname === 'www.toptierwebsites.ca')) {
      url.protocol = 'https:'
      url.hostname = 'toptierwebsites.ca'
      return Response.redirect(url.toString(), 301)
    }

    return env.ASSETS.fetch(request)
  },
}
