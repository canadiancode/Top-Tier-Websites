// Edge logic for toptierwebsites.ca/garage-doors/:
// - http:// and www → 301 to https://toptierwebsites.ca, so there is one canonical origin.
// - everything else under /garage-doors/ is served from static assets.
// The domain root and its robots.txt / llms.txt belong to a different Worker.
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
