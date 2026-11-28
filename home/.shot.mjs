import { chromium } from '@playwright/test'
const [,, out, w, h] = process.argv
const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] })
const page = await browser.newPage({ viewport: { width: +w, height: +h } })
const errs = []
page.on('pageerror', (e) => errs.push(e.message)); page.on('console', (m) => m.type() === 'error' && errs.push(m.text()))
await page.goto('http://localhost:5221/', { waitUntil: 'networkidle' })
for (const t of [1200, 2600, 6000]) { await page.waitForTimeout(t === 1200 ? 1200 : t - 1200); await page.screenshot({ path: `${out}-${t}.png` }) }
console.log(await page.evaluate(() => document.querySelector('.hero__object').dataset.ready), JSON.stringify(errs))
await browser.close()
