// Renders the grime overlays used by the "clean pass" interaction (soil film, runoff streaks, moss growth)
// from SVG noise filters with Playwright, then converts them to alpha WebP with ffmpeg.
// Run once after changing a texture: node scripts/grime-textures.mjs  (needs `npx playwright install chromium`).
import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { chromium } from '@playwright/test'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const out = path.join(root, 'public', 'media')
const W = 960
const H = 600

// Each layer: noise → colour + alpha derived from the noise's red channel.
const layer = (id, freq, oct, seed, [r, g, b], gain, bias, extra = '') => `
  <filter id="${id}" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
    <feTurbulence type="fractalNoise" baseFrequency="${freq}" numOctaves="${oct}" seed="${seed}" stitchTiles="stitch"/>
    <feColorMatrix type="matrix" values="0 0 0 0 ${r}  0 0 0 0 ${g}  0 0 0 0 ${b}  ${gain} 0 0 0 ${bias}"/>
    ${extra}
  </filter>
  <rect width="${W}" height="${H}" filter="url(#${id})"/>`

const TEXTURES = {
  // Soil, tire and oil film on concrete and parkade decks: broad muddy mottling, darker blotches, a little grit.
  film: `
    ${layer('a', '0.004 0.006', 5, 7, [0.36, 0.31, 0.2], 1.9, -0.3)}
    ${layer('b', '0.018', 3, 21, [0.16, 0.14, 0.1], 2.4, -0.95)}
    ${layer('c', '0.35', 2, 3, [0.3, 0.27, 0.19], 1.1, -0.32)}`,
  // Algae film and runoff on siding and under gutters: green-grey mottle, soft drips heaviest under the eaves.
  streaks: `
    <defs>
      <linearGradient id="fall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#fff"/><stop offset="0.45" stop-color="#fff" stop-opacity="0.5"/>
        <stop offset="1" stop-color="#fff" stop-opacity="0.15"/>
      </linearGradient>
      <mask id="m"><rect width="${W}" height="${H}" fill="url(#fall)"/></mask>
    </defs>
    ${layer('a', '0.005 0.007', 4, 11, [0.33, 0.35, 0.24], 1.9, -0.3)}
    ${layer('b', '0.012', 3, 29, [0.24, 0.3, 0.16], 2.6, -1.05)}
    <g mask="url(#m)">
      ${layer('c', '0.022 0.0016', 2, 5, [0.17, 0.17, 0.13], 2.4, -0.95)}
    </g>`,
  // Moss and algae colonies on roofs and decks: thresholded noise for clumps, greener highlights on top.
  growth: `
    ${layer('a', '0.005', 4, 4, [0.33, 0.32, 0.22], 1.8, -0.28)}
    ${layer('b', '0.016', 4, 13, [0.22, 0.3, 0.1], 4.2, -1.8)}
    ${layer('c', '0.03', 3, 17, [0.42, 0.5, 0.16], 4.6, -2.25)}
    ${layer('d', '0.3', 2, 2, [0.16, 0.18, 0.1], 1.2, -0.38)}`,
}

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 })
for (const [name, body] of Object.entries(TEXTURES)) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${body}</svg>`
  await page.setContent(`<!doctype html><html><body style="margin:0;background:transparent">${svg}</body></html>`)
  const png = path.join(out, `_grime-${name}.png`)
  await page.screenshot({ path: png, omitBackground: true })
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', png, '-c:v', 'libwebp', '-pix_fmt', 'yuva420p', '-quality', '60', path.join(out, `grime-${name}.webp`)])
  fs.rmSync(png)
  console.log(`wrote media/grime-${name}.webp`)
}
await browser.close()
