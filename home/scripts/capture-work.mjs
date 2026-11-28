// Records a concept site for the homepage: a smooth top-to-bottom scroll as an H.264 MP4
// (public/media/work-<slug>.mp4) plus a poster JPEG of the first frame (work-<slug>.jpg).
//
//   node scripts/capture-work.mjs snow [electrical ...]
//
// Needs Playwright's Chromium and ffmpeg. Captures the live site at https://toptierwebsites.ca/<slug>/.
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from '@playwright/test'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const out = path.join(root, 'public', 'media')
const tmp = path.join(root, '.capture')
const slugs = process.argv.slice(2)
if (!slugs.length) throw new Error('Pass at least one slug, e.g. `node scripts/capture-work.mjs snow`')

const W = 1280
const H = 800
const SECONDS = 14

const browser = await chromium.launch()
for (const slug of slugs) {
  fs.rmSync(tmp, { recursive: true, force: true })
  const ctx = await browser.newContext({
    viewport: { width: W, height: H },
    deviceScaleFactor: 1,
    reducedMotion: 'no-preference',
    recordVideo: { dir: tmp, size: { width: W, height: H } },
  })
  const page = await ctx.newPage()
  const recStart = Date.now()
  await page.mouse.move(W / 2, H / 2)
  await page.goto(`https://toptierwebsites.ca/${slug}/`, { waitUntil: 'networkidle' })
  await page.waitForTimeout(3200) // let the hero entrance finish
  await page.screenshot({ path: path.join(out, `work-${slug}.jpg`), type: 'jpeg', quality: 80 })
  const lead = (Date.now() - recStart) / 1000 - 0.3 // where the clip starts: on the settled hero
  // Scroll the top 55% of the page with wheel events (the sites use Lenis, which owns scroll position).
  const total = await page.evaluate(() => (document.documentElement.scrollHeight - innerHeight) * 0.55)
  const ticks = (SECONDS - 2.5) * 20
  for (let i = 0; i < ticks; i++) {
    const t = i / ticks
    const w = Math.sin(Math.PI * t) * (Math.PI / 2) // ease in and out, integrates to ~1
    await page.mouse.wheel(0, (total / ticks) * w)
    await page.waitForTimeout(50)
  }
  await page.waitForTimeout(1500)
  const video = page.video()
  await ctx.close()
  const webm = await video.path()
  execFileSync('ffmpeg', [
    '-y', '-loglevel', 'error',
    '-ss', String(lead), '-i', webm,
    '-t', String(SECONDS),
    '-vf', `scale=${W}:-2,fps=30`,
    '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-profile:v', 'high', '-crf', '30', '-preset', 'slow',
    '-movflags', '+faststart', '-an',
    path.join(out, `work-${slug}.mp4`),
  ])
  const kb = (f) => (fs.statSync(path.join(out, f)).size / 1024).toFixed(0)
  console.log(`captured ${slug}: work-${slug}.mp4 (${kb(`work-${slug}.mp4`)} KB), work-${slug}.jpg (${kb(`work-${slug}.jpg`)} KB)`)
}
await browser.close()
fs.rmSync(tmp, { recursive: true, force: true })
