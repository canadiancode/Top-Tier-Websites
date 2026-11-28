import { test, expect } from '@playwright/test'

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
      'base up.',
      'Everything from',
      'Excavation &amp; base',
      'Mill &amp; overlay',
      'Pavement care plan',
      'Crushed gravel base',
      'Lower Mainland',
      'Can you pave over my old asphalt?',
      '3211 Grant McConachie Way',
      '604-123-7669',
    ]) {
      expect(html, `missing in raw HTML: ${text}`).toContain(text)
    }
    expect((html.match(/<h1[\s>]/g) || []).length).toBe(1)
    expect(html).toContain('<link rel="canonical" href="https://toptierwebsites.ca/paving/"')
    const desc = html.match(/<meta\s+name="description"\s+content="([^"]+)"/)?.[1].replace(/&amp;/g, '&')
    expect(desc?.length, 'meta description length').toBeGreaterThanOrEqual(120)
    expect(desc.length, 'meta description length').toBeLessThanOrEqual(160)
  })

  test('structured data parses and covers business + FAQ', async ({ request }) => {
    const html = await (await request.get('./')).text()
    const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]))
    const types = JSON.stringify(blocks)
    expect(types).toContain('"LocalBusiness"')
    expect(types).toContain('"GeneralContractor"')
    expect(types).toContain('"FAQPage"')
    expect(types).toContain('"WebSite"')
    expect(types).not.toContain('Review')
    const faq = blocks.find((b) => b['@type'] === 'FAQPage')
    expect(faq.mainEntity.length).toBe(8)
  })

  test('icons, manifest, sitemap, llms.txt, OG image all resolve', async ({ request }) => {
    for (const p of ['favicon.ico', 'favicon.svg', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png', 'site.webmanifest', 'sitemap.xml', 'llms.txt', 'og-image.jpg', 'logo.png', 'logo-on-dark.png', 'media/hero.mp4']) {
      const r = await request.get(`./${p}`)
      expect(r.status(), p).toBe(200)
    }
    const manifest = await (await request.get('./site.webmanifest')).json()
    expect(manifest.name).toBe('Asphalt & Paving Company')
    expect(manifest.start_url).toBe('/paving/')
    const sitemap = await (await request.get('./sitemap.xml')).text()
    expect(sitemap).toContain('https://toptierwebsites.ca/paving/')
  })
})
