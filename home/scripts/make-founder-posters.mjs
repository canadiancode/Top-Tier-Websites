// Renders Nick and Kevin's voxel characters (src/founderScene.js) to transparent stills:
// public/media/nick-character.png and kevin-character.png. The page shows these until three.js
// loads, keeps them without WebGL or JS, and the structured data uses them as the founders' images.
//   npm run dev  (port 5220), then: node scripts/make-founder-posters.mjs [url]
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from '@playwright/test'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const url = process.argv[2] || 'http://localhost:5220/'
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 })
await page.goto(`${url}#studio`, { waitUntil: 'networkidle' })
await page.evaluate(() => document.querySelector('#studio').scrollIntoView())
await page.waitForFunction(() => [...document.querySelectorAll('.character')].every((c) => typeof c.__seek === 'function'))
await page.addStyleTag({ content: '.character,.character.is-live,.founder,html,body,.founders{background:transparent!important} .founder{clip-path:none!important}' })
await page.evaluate(() => document.querySelectorAll('.character').forEach((c) => c.__seek(1.0)))
await page.waitForTimeout(300)
for (const id of ['nick', 'kevin']) {
  await page.locator(`.founder--${id} .character`).screenshot({ path: path.join(root, 'public', 'media', `${id}-character.png`), omitBackground: true })
}
await browser.close()
console.log('wrote public/media/nick-character.png and kevin-character.png')
