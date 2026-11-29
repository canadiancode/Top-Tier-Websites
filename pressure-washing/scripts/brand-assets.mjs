// Renders the raster brand set (icons, logo lockups, OG image) from the SVG mark with Playwright.
// Run once after changing the mark: node scripts/brand-assets.mjs  (needs `npx playwright install chromium`).
import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { chromium } from '@playwright/test'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const pub = path.join(root, 'public')
// setContent pages can't read file:// URLs, so fonts and the hero frame are inlined as data URLs.
const dataUrl = (file, type) => `data:${type};base64,${fs.readFileSync(file).toString('base64')}`
const font = (pkg, file) => dataUrl(path.join(root, 'node_modules/@fontsource-variable', pkg, 'files', file), 'font/woff2')
const mark = fs.readFileSync(path.join(pub, 'logo-mark.svg'), 'utf8')
const markDark = fs.readFileSync(path.join(pub, 'logo-mark-dark.svg'), 'utf8')
const hero = dataUrl(path.join(pub, 'media', 'hero.jpg'), 'image/jpeg')
const sized = (svg, n) => svg.replace('<svg ', `<svg width="${n}" height="${n}" `)

const INK = '#0E171B'
const SLATE = '#09161B'
const JET = '#12B5D6'

const css = `
@font-face { font-family: 'Red Hat Display'; src: url(${font('red-hat-display', 'red-hat-display-latin-wght-normal.woff2')}) format('woff2'); font-weight: 300 900; }
@font-face { font-family: 'Red Hat Text'; src: url(${font('red-hat-text', 'red-hat-text-latin-wght-normal.woff2')}) format('woff2'); font-weight: 300 700; }
html, body { margin: 0; }
.word { font-family: 'Red Hat Display'; letter-spacing: -0.025em; white-space: nowrap; }
.word b { font-weight: 800; } .word span { font-weight: 480; }
`
const page = (body, w, h, bg = 'transparent') =>
  `<!doctype html><html><head><style>${css} body{width:${w}px;height:${h}px;background:${bg};overflow:hidden}</style></head><body>${body}</body></html>`

const lockup = (svg, color) => `<div style="display:flex;align-items:center;gap:28px;padding:40px 48px;">
  <div style="width:112px;height:112px">${sized(svg, 112)}</div>
  <div class="word" style="font-size:64px;color:${color}"><b>Pressure Washing</b><span> Company</span></div></div>`

const jobs = [
  { file: 'icon-512.png', w: 512, h: 512, html: page(sized(mark, 512), 512, 512) },
  { file: 'icon-192.png', w: 192, h: 192, html: page(sized(mark, 192), 192, 192) },
  { file: 'apple-touch-icon.png', w: 180, h: 180, html: page(`<div style="width:180px;height:180px;background:${INK}">${sized(mark, 180)}</div>`, 180, 180) },
  { file: '_favicon-32.png', w: 32, h: 32, html: page(sized(mark, 32), 32, 32) },
  { file: 'logo.png', w: 1100, h: 192, html: page(lockup(mark, INK), 1100, 192) },
  { file: 'logo-on-dark.png', w: 1100, h: 192, html: page(lockup(markDark, '#FFFFFF'), 1100, 192, SLATE) },
  {
    file: 'og-image.jpg',
    w: 1200,
    h: 630,
    type: 'jpeg',
    html: page(
      `<div style="position:relative;width:1200px;height:630px;background:${SLATE} url(${hero}) center/cover;">
        <div style="position:absolute;inset:0;background:linear-gradient(90deg,rgba(6,16,20,.95) 0%,rgba(6,16,20,.82) 48%,rgba(6,16,20,.25) 100%)"></div>
        <div style="position:absolute;left:72px;top:64px;display:flex;align-items:center;gap:18px">
          <div style="width:64px;height:64px">${sized(markDark, 64)}</div>
          <div class="word" style="font-size:34px;color:#fff"><b>Pressure Washing</b><span> Company</span></div>
        </div>
        <div style="position:absolute;left:72px;bottom:156px;font-family:'Red Hat Display';font-size:84px;line-height:.98;font-weight:800;color:#fff;letter-spacing:-0.035em;width:900px">The right pressure<br/>for every surface.</div>
        <div style="position:absolute;left:72px;bottom:118px;width:96px;height:4px;border-radius:2px;background:${JET}"></div>
        <div style="position:absolute;left:72px;bottom:64px;font-family:'Red Hat Text';font-size:25px;color:#c9d8dc">Soft wash · Roof moss · Concrete · Parkades · Metro Vancouver · 604-123-7669</div>
      </div>`,
      1200,
      630,
    ),
  },
]

const browser = await chromium.launch()
const ctx = await browser.newContext({ deviceScaleFactor: 1 })
const p = await ctx.newPage()
for (const j of jobs) {
  await p.setViewportSize({ width: j.w, height: j.h })
  await p.setContent(j.html, { waitUntil: 'load' })
  await p.evaluate(() => document.fonts.ready)
  await p.screenshot({
    path: path.join(pub, j.file),
    type: j.type || 'png',
    quality: j.type === 'jpeg' ? 86 : undefined,
    omitBackground: !j.type,
  })
  console.log('wrote', j.file)
}
await browser.close()

// favicon.ico (32×32) via ffmpeg, then drop the temporary PNG.
const tmp = path.join(pub, '_favicon-32.png')
execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', tmp, path.join(pub, 'favicon.ico')])
fs.rmSync(tmp)
console.log('wrote favicon.ico')
