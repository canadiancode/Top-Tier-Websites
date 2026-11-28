// Edge logic for toptierwebsites.ca:
// - http:// and www → 301 to https://toptierwebsites.ca, so there is one canonical origin.
// - toptierwebsites.ca/ → 302 to /snow/ until a real homepage exists (remove this when it does).
// - everything else under /snow/ is served from static assets.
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

    // Root-level files crawlers, AI agents and browsers look for, served from the /snow/ build.
    const ROOT_FILES = { '/robots.txt': 'robots.txt', '/llms.txt': 'llms.txt', '/favicon.ico': 'favicon.ico' }
    if (ROOT_FILES[url.pathname]) {
      return env.ASSETS.fetch(new Request(`${url.origin}/snow/${ROOT_FILES[url.pathname]}`, request))
    }

    if (url.pathname === '/' || url.pathname === '') {
      return Response.redirect(`${url.origin}/snow/`, 302)
    }

    return env.ASSETS.fetch(request)
  },
}
