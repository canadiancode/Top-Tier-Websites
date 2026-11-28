// Draws the brand files from src/brand.js (the same cells the page uses):
// favicon.svg, favicon.ico, apple-touch-icon.png, icon-192/512.png, logo-mark(-dark).svg, logo.png, og-image.jpg.
//   node scripts/make-brand.mjs
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { chromium } from '@playwright/test'
import { COLORS, layoutWord, markCells } from '../src/brand.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const pub = path.join(root, 'public')
const font = (p) => pathToFileURL(path.join(root, 'node_modules', p)).href

const rects = (cells, fill) =>
  cells.map((c) => `<rect x="${c.x}" y="${c.y}" width="1.02" height="1.02" fill="${fill(c)}"/>`).join('')

function markSvg({ light = false, pad = 0, bg } = {}) {
  const size = 6 + pad * 2
  const body = rects(markCells(), (c) => (c.tone === 'orange' ? COLORS.orange : light ? COLORS.paper : COLORS.green))
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-pad} ${-pad} ${size} ${size}" shape-rendering="crispEdges">${bg ? `<rect x="${-pad}" y="${-pad}" width="${size}" height="${size}" fill="${bg}"/>` : ''}${body}</svg>`
}

function wordSvg(colors = {}, fill = COLORS.green) {
  const w = layoutWord('TOP TIER')
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w.cols} ${w.rows}" shape-rendering="crispEdges">${rects(w.cells, (c) => colors[c.letter] || fill)}</svg>`
}

// SVG files
fs.writeFileSync(path.join(pub, 'logo-mark.svg'), markSvg())
fs.writeFileSync(path.join(pub, 'logo-mark-dark.svg'), markSvg({ light: true }))
// Favicon: the mark on paper with a 1-cell margin so it reads in both light and dark browser chrome.
fs.writeFileSync(path.join(pub, 'favicon.svg'), markSvg({ pad: 1, bg: COLORS.paper }))

const fontsCss = `
@font-face { font-family: Geist; src: url(${font('@fontsource-variable/geist/files/geist-latin-wght-normal.woff2')}) format('woff2'); font-weight: 100 900; }
@font-face { font-family: GeistMono; src: url(${font('@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2')}) format('woff2'); font-weight: 100 900; }
* { margin: 0; box-sizing: border-box; }
body { background: transparent; }
`

const browser = await chromium.launch()
const page = await browser.newPage({ deviceScaleFactor: 1 })

async function shoot(html, w, h, out, type = 'png') {
  await page.setViewportSize({ width: w, height: h })
  // Loaded from a file (not setContent) so the file:// font URLs are allowed.
  const tmp = path.join(root, '.brand-tmp.html')
  fs.writeFileSync(tmp, `<!doctype html><html><head><style>${fontsCss}</style></head><body>${html}</body></html>`)
  await page.goto(pathToFileURL(tmp).href)
  fs.rmSync(tmp)
  await page.evaluate(() => document.fonts.ready)
  await page.screenshot({ path: out, type, omitBackground: type === 'png', ...(type === 'jpeg' ? { quality: 88 } : {}) })
}

const square = (size, svg, bg) =>
  `<div style="width:${size}px;height:${size}px;background:${bg};display:grid;place-items:center">${svg.replace('<svg ', `<svg width="${Math.round(size * 0.62)}" height="${Math.round(size * 0.62)}" `)}</div>`

await shoot(square(180, markSvg(), COLORS.paper), 180, 180, path.join(pub, 'apple-touch-icon.png'))
await shoot(square(192, markSvg(), COLORS.paper), 192, 192, path.join(pub, 'icon-192.png'))
await shoot(square(512, markSvg(), COLORS.paper), 512, 512, path.join(pub, 'icon-512.png'))
const fav32 = path.join(root, '.capture-fav32.png')
await shoot(`<div style="width:32px;height:32px">${markSvg({ pad: 1, bg: COLORS.paper }).replace('<svg ', '<svg width="32" height="32" ')}</div>`, 32, 32, fav32)
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', fav32, path.join(pub, 'favicon.ico')])
fs.rmSync(fav32)

// Lockup for email signatures and directories
await shoot(
  `<div style="display:flex;align-items:center;gap:28px;padding:40px 48px;width:1000px;height:240px;background:${COLORS.paper}">
     ${markSvg().replace('<svg ', '<svg width="140" height="140" ')}
     <span style="font-family:Geist;font-weight:620;font-size:72px;letter-spacing:-0.035em;color:${COLORS.green}">Top Tier Websites</span>
   </div>`,
  1000,
  240,
  path.join(pub, 'logo.png'),
)

// Open Graph card, 1200 × 630
await shoot(
  `<div style="position:relative;width:1200px;height:630px;background:${COLORS.paper};font-family:Geist;color:${COLORS.green};padding:40px 44px;display:flex;flex-direction:column">
     <div style="display:flex;justify-content:space-between;font-family:GeistMono;font-size:17px;text-transform:uppercase;letter-spacing:0.01em">
       <span>Web design, search + AI automation</span><span>For service businesses</span><span>Vancouver, BC</span>
     </div>
     <div style="margin-top:34px;flex:1;background:${COLORS.green};color:${COLORS.paper};padding:44px 48px;display:flex;align-items:flex-end;justify-content:space-between;clip-path:polygon(0 0,calc(100% - 44px) 0,100% 44px,100% 100%,0 100%)">
       <div style="font-size:68px;font-weight:540;line-height:0.98;letter-spacing:-0.04em;max-width:760px">Websites that make you the obvious call.</div>
       ${markSvg({ light: true }).replace('<svg ', '<svg width="150" height="150" ')}
     </div>
     <div style="margin-top:22px">${wordSvg({ 1: COLORS.orange }).replace('<svg ', '<svg width="1112" ')}</div>
   </div>`,
  1200,
  630,
  path.join(pub, 'og-image.jpg'),
  'jpeg',
)

await browser.close()
console.log('brand files written to public/')
