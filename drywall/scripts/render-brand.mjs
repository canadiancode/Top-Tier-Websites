// Renders the raster brand assets (icons, logo lockups, OG image) from the SVG mark with Playwright.
// Run once after changing the mark or wordmark: `node scripts/render-brand.mjs`, then
// `python3 -c "from PIL import Image; Image.open('public/icon-32.png').save('public/favicon.ico', sizes=[(32, 32)])"` for the .ico.
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { chromium } from '@playwright/test'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const pub = (f) => path.join(root, 'public', f)
const font = (pkg, file) => pathToFileURL(path.join(root, 'node_modules/@fontsource-variable', pkg, 'files', file)).href
const markLight = fs.readFileSync(pub('logo-mark.svg'), 'utf8')
const markDark = fs.readFileSync(pub('logo-mark-dark.svg'), 'utf8')
const heroPoster = pathToFileURL(pub('media/hero.jpg')).href

const head = `<style>
@font-face { font-family: 'Bricolage'; src: url(${font('bricolage-grotesque', 'bricolage-grotesque-latin-wdth-normal.woff2')}) format('woff2'); font-weight: 200 800; font-stretch: 75% 100%; }
@font-face { font-family: 'Hanken'; src: url(${font('hanken-grotesk', 'hanken-grotesk-latin-wght-normal.woff2')}) format('woff2'); font-weight: 100 900; }
* { margin: 0; box-sizing: border-box; }
html, body { background: transparent; }
.lockup { display: inline-flex; align-items: center; gap: 26px; padding: 24px 28px; font-family: 'Bricolage'; font-size: 64px; letter-spacing: -0.025em; white-space: nowrap; }
.lockup svg { width: 104px; height: 104px; flex: none; }
.lockup--sm svg { width: 60px; height: 60px; }
.lockup b { font-weight: 760; } .lockup span { font-weight: 480; }
</style>`

const browser = await chromium.launch()
const page = await browser.newPage({ deviceScaleFactor: 1 })

async function shot(html, file, { width, height, type = 'png', omitBackground = true, selector } = {}) {
  await page.setViewportSize({ width: width || 1200, height: height || 630 })
  // Load from a file:// URL so the local font files and poster image resolve.
  const tmp = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'brand-')), 'page.html')
  fs.writeFileSync(tmp, `<!doctype html><html><head>${head}</head><body>${html}</body></html>`)
  await page.goto(pathToFileURL(tmp).href)
  await page.evaluate(() => document.fonts.ready)
  const target = selector ? page.locator(selector) : page
  await target.screenshot({ path: pub(file), type, omitBackground, ...(type === 'jpeg' ? { quality: 86 } : {}) })
  console.log('wrote', file)
}

// App icons: full-bleed tile (maskable-safe) with the joint mark centred.
const icon = (size) => `<div style="width:${size}px;height:${size}px;background:#1A1618;display:grid;place-items:center">
  <div style="width:${size * 0.78}px;height:${size * 0.78}px">${markLight.replace('<svg ', '<svg width="100%" height="100%" ')}</div></div>`
await shot(icon(512), 'icon-512.png', { width: 512, height: 512, omitBackground: false })
await shot(icon(192), 'icon-192.png', { width: 192, height: 192, omitBackground: false })
await shot(icon(180), 'apple-touch-icon.png', { width: 180, height: 180, omitBackground: false })
await shot(`<div style="width:32px;height:32px">${markLight.replace('<svg ', '<svg width="32" height="32" ')}</div>`, 'icon-32.png', { width: 32, height: 32 })

// Lockups.
await shot(`<div class="lockup" style="color:#1A1618">${markLight}<div><b>Drywall &amp; Mudding</b><span> Company</span></div></div>`, 'logo.png', { width: 900, height: 200, selector: '.lockup' })
await shot(`<div class="lockup" style="color:#FFFFFF">${markDark}<div><b>Drywall &amp; Mudding</b><span> Company</span></div></div>`, 'logo-on-dark.png', { width: 900, height: 200, selector: '.lockup' })

// Open Graph card: the hero frame graded to night, with the mark, headline and contact line.
await shot(
  `<div style="position:relative;width:1200px;height:630px;overflow:hidden;background:#0B0A0B url(${heroPoster}) center/cover;font-family:'Hanken';color:#fff">
    <div style="position:absolute;inset:0;background:linear-gradient(90deg,rgba(11,10,11,.92) 0%,rgba(11,10,11,.74) 46%,rgba(11,10,11,.2) 100%),linear-gradient(0deg,rgba(11,10,11,.7),rgba(11,10,11,0) 50%)"></div>
    <div style="position:absolute;left:72px;top:60px;font-size:38px;padding:0;gap:16px" class="lockup lockup--sm">${markDark}<div><b>Drywall &amp; Mudding</b><span> Company</span></div></div>
    <h1 style="position:absolute;left:72px;bottom:118px;font-family:'Bricolage';font-stretch:90%;font-weight:780;font-size:80px;line-height:0.98;letter-spacing:-0.035em;max-width:11ch">Walls so flat the light has nothing to find.</h1>
    <p style="position:absolute;left:74px;bottom:62px;font-size:26px;color:#B7AEB2">Drywall, taping &amp; Level 4–5 finishing · Metro Vancouver · 604-123-7669</p>
  </div>`,
  'og-image.jpg',
  { width: 1200, height: 630, type: 'jpeg', omitBackground: false },
)

await browser.close()
