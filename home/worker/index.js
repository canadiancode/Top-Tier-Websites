// Edge logic for the toptierwebsites.ca root:
// - http:// and www → 301 to https://toptierwebsites.ca, so there is one canonical origin.
// - everything else is served from the static build in .deploy/ (the homepage, /robots.txt,
//   /llms.txt, /sitemap.xml, /favicon.ico, and a 404 page for unknown paths).
// Each industry site keeps its own Worker on a more specific route (toptierwebsites.ca/<slug>*),
// which wins over this Worker's toptierwebsites.ca/* route.
export default {
  async fetch(request, env) {
    const url = new URL(request.url)

    const isProd = url.hostname.endsWith('toptierwebsites.ca')
    if (isProd && (url.protocol === 'http:' || url.hostname === 'www.toptierwebsites.ca')) {
      url.protocol = 'https:'
      url.hostname = 'toptierwebsites.ca'
      return Response.redirect(url.toString(), 301)
    }

    return env.ASSETS.fetch(request)
  },
}
