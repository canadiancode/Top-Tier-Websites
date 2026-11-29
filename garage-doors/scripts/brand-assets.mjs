// Renders the raster brand set (icons, logo lockups, OG image) from the SVG mark with Playwright.
// Run once after changing the mark: node scripts/brand-assets.mjs  (needs `npx playwright install chromium` and ffmpeg).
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

const css = `
@font-face { font-family: 'Mona Sans'; src: url(${font('mona-sans', 'mona-sans-latin-standard-normal.woff2')}) format('woff2'); font-weight: 200 900; font-stretch: 75% 125%; }
@font-face { font-family: 'IBM Plex Sans'; src: url(${font('ibm-plex-sans', 'ibm-plex-sans-latin-wght-normal.woff2')}) format('woff2'); font-weight: 100 700; }
html, body { margin: 0; }
.word { font-family: 'Mona Sans'; letter-spacing: -0.015em; white-space: nowrap; }
.word b { font-weight: 740; font-stretch: 108%; } .word span { font-weight: 480; }
`
const page = (body, w, h, bg = 'transparent') =>
  `<!doctype html><html><head><style>${css} body{width:${w}px;height:${h}px;background:${bg};overflow:hidden}</style></head><body>${body}</body></html>`

const lockup = (svg, color) => `<div style="display:flex;align-items:center;gap:26px;padding:40px 48px;">
  <div style="width:112px;height:112px">${sized(svg, 112)}</div>
  <div class="word" style="font-size:60px;color:${color}"><b>Garage Door &amp; Gate</b><span> Company</span></div></div>`

const jobs = [
  { file: 'icon-512.png', w: 512, h: 512, html: page(sized(mark, 512), 512, 512) },
  { file: 'icon-192.png', w: 192, h: 192, html: page(sized(mark, 192), 192, 192) },
  { file: 'apple-touch-icon.png', w: 180, h: 180, html: page(`<div style="width:180px;height:180px;background:#14181C">${sized(mark, 180)}</div>`, 180, 180) },
  { file: '_favicon-32.png', w: 32, h: 32, html: page(sized(mark, 32), 32, 32) },
  { file: 'logo.png', w: 1120, h: 192, html: page(lockup(mark, '#121518'), 1120, 192) },
  { file: 'logo-on-dark.png', w: 1120, h: 192, html: page(lockup(markDark, '#FFFFFF'), 1120, 192, '#101316') },
  {
    file: 'og-image.jpg',
    w: 1200,
    h: 630,
    type: 'jpeg',
    html: page(
      `<div style="position:relative;width:1200px;height:630px;background:#0a0c0e url(${hero}) center/cover;">
        <div style="position:absolute;inset:0;background:linear-gradient(90deg,rgba(10,12,14,.95) 0%,rgba(10,12,14,.82) 52%,rgba(10,12,14,.35) 100%)"></div>
        <div style="position:absolute;left:72px;top:64px;display:flex;align-items:center;gap:18px">
          <div style="width:60px;height:60px">${sized(markDark, 60)}</div>
          <div class="word" style="font-size:32px;color:#fff"><b>Garage Door &amp; Gate</b><span> Company</span></div>
        </div>
        <div style="position:absolute;left:72px;bottom:156px;font-family:'Mona Sans';font-stretch:116%;font-size:86px;line-height:.98;font-weight:760;color:#fff;letter-spacing:-0.04em;width:900px">Open on cue.<br/>Shut tight.<br/>Every cycle.</div>
        <div style="position:absolute;left:72px;bottom:118px;width:120px;height:4px;border-radius:2px;background:#FF4F5E"></div>
        <div style="position:absolute;left:72px;bottom:64px;font-family:'IBM Plex Sans';font-size:25px;color:#d3d8dc">Commercial doors · Parkade gates · Loading docks · 24/7 · 604-123-7669</div>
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
