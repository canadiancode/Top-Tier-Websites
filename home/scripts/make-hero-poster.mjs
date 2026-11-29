// Renders the finished hero object (src/heroScene.js) to public/media/hero-object.png.
// The page shows this still until three.js loads, and keeps it where WebGL or JS is unavailable.
//   npm run dev  (in another terminal, port 5220), then: node scripts/make-hero-poster.mjs [url]
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from '@playwright/test'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const url = process.argv[2] || 'http://localhost:5220/'
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1.5, reducedMotion: 'reduce' })
await page.goto(url, { waitUntil: 'networkidle' })
await page.waitForFunction(() => document.querySelector('.hero__object')?.dataset.ready === 'true')
await page.addStyleTag({ content: '.hero__pixels{display:none!important} .hero__ground,.chrome,.hero__bar,.hero__copy{visibility:hidden!important} html,body,.hero{background:transparent!important}' })
await page.waitForTimeout(400)
await page.locator('.hero__object').screenshot({ path: path.join(root, 'public', 'media', 'hero-object.png'), omitBackground: true })
await browser.close()
console.log('wrote public/media/hero-object.png')
