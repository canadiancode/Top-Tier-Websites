import { test, expect } from '@playwright/test'

const LIVE = Boolean(process.env.LIVE_URL)

// HTTP-level checks run once; they don't depend on the browser engine.
test.describe('SEO & AI readiness', () => {
  test.beforeEach(() => {
    test.skip(test.info().project.name !== 'chromium-desktop', 'engine-independent')
  })

  test('raw HTML is prerendered with the full page content (no JS needed)', async ({ request }) => {
    const res = await request.get('./')
    expect(res.ok()).toBeTruthy()
    const html = await res.text()
    for (const text of [
      'the obvious call.',
      'Every site we build has three jobs.',
      'Web design + build',
      'SEO + AI-search visibility',
      'AI automations',
      'Care plan: hosting + updates',
      'Concept',
      'Snow Removal Company',
      'Six steps.',
      'two years at Shopify',
      'Nick designs every site we ship',
      'How much does a website cost?',
      'Project brief',
      'hello@toptierwebsites.ca',
    ]) {
      expect(html, `missing in raw HTML: ${text}`).toContain(text)
    }
    expect((html.match(/<h1[\s>]/g) || []).length).toBe(1)
    expect(html).toContain('<link rel="canonical" href="https://toptierwebsites.ca/"')
    const desc = html.match(/<meta\s+name="description"\s+content="([^"]+)"/)?.[1].replace(/&amp;/g, '&')
    expect(desc?.length, 'meta description length').toBeGreaterThanOrEqual(120)
    expect(desc.length, 'meta description length').toBeLessThanOrEqual(165)
    // The reviews section only renders when real reviews exist.
    expect(html).not.toContain('In their words.')
  })

  test('structured data parses and covers organization, founders, site and FAQ', async ({ request }) => {
    const html = await (await request.get('./')).text()
    const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]))
    const nodes = blocks.flatMap((b) => b['@graph'] || [b])
    const types = nodes.map((n) => [].concat(n['@type'])).flat()
    for (const t of ['Organization', 'ProfessionalService', 'WebSite', 'WebPage', 'FAQPage']) expect(types, t).toContain(t)
    const people = nodes.filter((n) => n['@type'] === 'Person').map((p) => p.name)
    expect(people.sort()).toEqual(['Kevin', 'Nick'])
    const faq = nodes.find((n) => n['@type'] === 'FAQPage')
    expect(faq.mainEntity.length).toBe(7)
    // No reviews or ratings until real ones are added.
    expect(JSON.stringify(blocks)).not.toMatch(/"(Review|AggregateRating)"/)
  })

  test('icons, manifest, sitemap, root files, OG image and media all resolve', async ({ request }) => {
    for (const p of [
      'favicon.ico',
      'favicon.svg',
      'apple-touch-icon.png',
      'icon-192.png',
      'icon-512.png',
      'site.webmanifest',
      'sitemap.xml',
      'robots.txt',
      'llms.txt',
      'og-image.jpg',
      'logo.png',
      'logo-mark.svg',
      'media/work-snow.mp4',
      'media/work-snow.jpg',
      'media/hero-object.png',
      'media/nick-character.png',
      'media/kevin-character.png',
    ]) {
      const r = await request.get(`./${p}`)
      expect(r.status(), p).toBe(200)
    }
    const manifest = await (await request.get('./site.webmanifest')).json()
    expect(manifest.name).toBe('Top Tier Websites')
  })

  test('robots.txt lists every live site’s sitemap; llms.txt covers the agency and links the sites', async ({ request }) => {
    const robots = await (await request.get('./robots.txt')).text()
    expect(robots).toContain('Sitemap: https://toptierwebsites.ca/sitemap.xml')
    expect(robots).toContain('Sitemap: https://toptierwebsites.ca/snow/sitemap.xml')
    expect(robots).toContain('User-agent: GPTBot')
    expect((robots.match(/^Sitemap: /gm) || []).length, 'home + all eleven concept sites').toBe(12)
    const llms = await (await request.get('./llms.txt')).text()
    expect(llms).toMatch(/^# Top Tier Websites/)
    expect(llms).toContain('https://toptierwebsites.ca/snow/')
    expect(llms).toContain('Kevin')
    expect(llms).toContain('not client work')
  })

  test('live: canonical redirects, 404 page, and the industry sites still answer', async ({ request }) => {
    test.skip(!LIVE, 'only meaningful against the deployed Worker')
    const www = await request.get('https://www.toptierwebsites.ca/?x=1', { maxRedirects: 0 })
    expect(www.status()).toBe(301)
    expect(www.headers().location).toBe('https://toptierwebsites.ca/?x=1')
    const http = await request.get('http://toptierwebsites.ca/', { maxRedirects: 0 })
    expect([301, 308]).toContain(http.status())
    const missing = await request.get('https://toptierwebsites.ca/this-page-does-not-exist')
    expect(missing.status()).toBe(404)
    expect(await missing.text()).toContain('This page isn’t built yet.')
    const snow = await request.get('https://toptierwebsites.ca/snow/')
    expect(snow.status()).toBe(200)
    expect(await snow.text()).toContain('Snow Removal Company')
  })
})
