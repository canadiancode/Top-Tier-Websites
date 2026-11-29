import { test, expect } from '@playwright/test'
import fs from 'node:fs'

const SHOTS = 'test-results/screens'

/** Scroll the whole page in steps so every in-view animation fires, then return to the top. */
async function scrollThrough(page) {
  const height = await page.evaluate(() => document.documentElement.scrollHeight)
  const step = await page.evaluate(() => Math.round(window.innerHeight * 0.6))
  for (let y = 0; y <= height; y += step) {
    await page.evaluate((v) => window.scrollTo(0, v), y)
    await page.waitForTimeout(90)
  }
  await page.waitForTimeout(1200)
}

/** Text of masked heading lines that haven't risen into place yet. */
const stuckHeadings = (page) =>
  page.evaluate(() =>
    [...document.querySelectorAll('.mask-line__inner')]
      .filter((el) => Math.abs(new DOMMatrixReadOnly(getComputedStyle(el).transform).m42) > 2)
      .map((el) => el.textContent),
  )

/** Centre a radio or checkbox chip on screen, then check it, retrying while Lenis settles. */
async function checkChip(locator) {
  await expect(async () => {
    await locator.evaluate((el) => el.closest('label').scrollIntoView({ block: 'center' }))
    await locator.check({ timeout: 3_000 })
  }).toPass({ timeout: 15_000 })
}

const isMobileSize = (name) => name.endsWith('-mobile') || name.endsWith('-tablet')

test.describe('Excavation Company home page', () => {
  test('loads cleanly with no errors', async ({ page }) => {
    const errors = []
    page.on('pageerror', (e) => errors.push(e.message))
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))

    await page.goto('./', { waitUntil: 'load' })
    await expect(page).toHaveTitle(/Excavation Company/)
    await expect(page.getByRole('heading', { level: 1 })).toContainText('underneath')
    await expect(page.getByRole('link', { name: /604-123-7669/ }).first()).toBeVisible()
    await page.waitForTimeout(2200)
    fs.mkdirSync(SHOTS, { recursive: true })
    await page.screenshot({ path: `${SHOTS}/${test.info().project.name}-fold.png` })
    expect(errors, errors.join('\n')).toEqual([])
  })

  test('every section renders, no horizontal overflow, all headings revealed', async ({ page }) => {
    await page.goto('./', { waitUntil: 'load' })
    await scrollThrough(page)

    // Compare against the configured viewport: mobile emulation can widen innerWidth and hide real overflow.
    const viewportWidth = page.viewportSize().width
    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth)
    expect(scrollWidth - viewportWidth, 'page is wider than the viewport').toBeLessThanOrEqual(1)

    for (const id of ['services', 'process', 'pricing', 'dig', 'coverage', 'faq', 'quote']) {
      await expect(page.locator(`#${id}`)).toBeAttached()
    }

    // Each masked heading line must have finished rising into place. A fast scripted scroll can jump
    // past a heading in one frame, so give any still-hidden heading one direct visit before failing.
    for (const text of await stuckHeadings(page)) {
      await page
        .locator('.mask-line__inner', { hasText: text })
        .first()
        .evaluate((el) => el.closest('h1, h2, h3').scrollIntoView({ block: 'center' }))
      await page.waitForTimeout(1400)
    }
    const stuck = await stuckHeadings(page)
    expect(stuck, `headings still hidden: ${stuck.join(', ')}`).toEqual([])

    await page.evaluate(() => window.scrollTo(0, 0))
    await page.waitForTimeout(800)
    await page.screenshot({ path: `${SHOTS}/${test.info().project.name}-full.png`, fullPage: true })
  })

  test('background videos are wired up and playable', async ({ page }) => {
    await page.goto('./', { waitUntil: 'load' })
    const hero = page.locator('.hero video')
    await expect(hero).toHaveAttribute('poster', /hero\.jpg/)
    const info = await hero.evaluate(async (v) => {
      const canPlay = v.canPlayType('video/mp4; codecs="avc1.42E01E"')
      await new Promise((r) => setTimeout(r, 2500))
      return { canPlay, src: v.currentSrc, ready: v.readyState, paused: v.paused }
    })
    test.info().annotations.push({ type: 'hero-video', description: JSON.stringify(info) })
    expect(info.src).toMatch(/hero\.mp4$/)
    // Engines without H.264 (some Linux Firefox builds) fall back to the poster image.
    if (info.canPlay) expect(info.ready).toBeGreaterThan(0)
  })

  test('hero quote starter pre-fills the full form', async ({ page }) => {
    await page.goto('./', { waitUntil: 'load' })
    // Retry until hydration has wired the starter (a click before hydration does nothing).
    await expect(async () => {
      await page.locator('.starter select').nth(0).selectOption('Perimeter drain tile or drainage')
      await page.locator('.starter select').nth(1).selectOption('Burnaby')
      await page.getByRole('button', { name: /continue to quote/i }).click()
      await expect(page.locator('#projectType')).toHaveValue('Perimeter drain tile or drainage', { timeout: 2_000 })
    }).toPass({ timeout: 20_000 })
    await expect(page.locator('#city')).toHaveValue('Burnaby')
    await expect(page.locator('#quote')).toBeInViewport({ ratio: 0.1 })
  })

  test('quote form validates, then shows success', async ({ page }) => {
    await page.goto('./#quote', { waitUntil: 'load' })
    const form = page.locator('form.form')
    await form.scrollIntoViewIfNeeded()
    await page.getByRole('button', { name: /book my site visit/i }).click()
    await expect(page.locator('.field__error')).toHaveCount(4)
    await expect(page.locator('#firstName')).toBeFocused()

    await page.locator('#firstName').fill('Alex')
    await page.locator('#lastName').fill('Morgan')
    await page.locator('#email').fill('alex@example.com')
    await page.locator('#phone').fill('604-555-0123')
    await page.locator('#size').fill('About 1,800 sq ft footprint')
    const quote = page.locator('#quote')
    await checkChip(quote.getByRole('radio', { name: 'Side yard only' }))
    await checkChip(quote.getByRole('checkbox', { name: 'Trees to protect' }))
    await expect(quote.locator('.chip--on')).toHaveCount(2)
    await page.locator('#message').fill('New laneway house, engineer on board, permit applied for.')
    await expect(page.locator('.field__error')).toHaveCount(0)

    await page.getByRole('button', { name: /book my site visit/i }).click()
    await expect(page.getByRole('status')).toContainText('Request received')
  })

  test('FAQ accordion opens and closes', async ({ page }) => {
    await page.goto('./#faq', { waitUntil: 'load' })
    const q = page.getByRole('button', { name: 'What happens if you hit rock, water or an old oil tank?' })
    await q.scrollIntoViewIfNeeded()
    await expect(q).toHaveAttribute('aria-expanded', 'false')
    await q.click()
    await expect(q).toHaveAttribute('aria-expanded', 'true')
    await expect(page.getByText(/We stop, show you what we found/)).toBeVisible()
    await q.click()
    await expect(q).toHaveAttribute('aria-expanded', 'false')
  })

  test('navigation works at this window size', async ({ page }) => {
    await page.goto('./', { waitUntil: 'load' })
    if (isMobileSize(test.info().project.name)) {
      const burger = page.getByRole('button', { name: 'Open menu' })
      await expect(burger).toBeVisible()
      await burger.click()
      const menu = page.locator('#mobile-menu')
      await expect(menu).toBeVisible()
      await page.waitForTimeout(900)
      await page.screenshot({ path: `${SHOTS}/${test.info().project.name}-menu.png` })
      await menu.getByRole('link', { name: 'Pricing' }).click()
      await expect(menu).toBeHidden()
      await expect(page.locator('#pricing')).toBeInViewport({ ratio: 0.05 })
    } else {
      await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Coverage' }).click()
      await expect(page.locator('#coverage')).toBeInViewport({ ratio: 0.05 })
    }
  })

  test('the dig cross-section deepens, then backfills, as the page scrolls', async ({ page }) => {
    await page.goto('./', { waitUntil: 'load' })
    const scrollToTrack = (f) =>
      page.evaluate((frac) => {
        const el = document.querySelector('.dig__track')
        const top = el.getBoundingClientRect().top + window.scrollY
        window.scrollTo(0, top + (el.offsetHeight - window.innerHeight) * frac + 2)
      }, f)

    await scrollToTrack(0)
    await expect(page.locator('.dig-stage--on .dig-stage__title')).toContainText('Locate', { timeout: 15_000 })
    await expect(page.locator('.dig__readout')).toHaveAttribute('data-depth', '0.00')

    // Mid-dig: the cut is past the 1.2 m line.
    await scrollToTrack(0.55)
    await expect(page.locator('.dig-stage--on .dig-stage__title')).toContainText('Excavate', { timeout: 15_000 })
    await expect
      .poll(async () => Number(await page.locator('.dig__readout').getAttribute('data-depth')), { timeout: 15_000 })
      .toBeGreaterThan(1.2)
    await page.waitForTimeout(500)
    await page.screenshot({ path: `${SHOTS}/${test.info().project.name}-dig.png` })

    // Nearly done: foundation in, backfill rising, step 5 of 5.
    await scrollToTrack(0.97)
    await expect(page.locator('.dig-stage--on .dig-stage__title')).toContainText('Backfill', { timeout: 15_000 })
    await expect(page.locator('.dig__count')).toContainText('5 of 5')
    await expect(page.locator('.xsec__fill')).toBeAttached()
    await expect
      .poll(async () => Number(await page.locator('.dig__readout').getAttribute('data-depth')), { timeout: 15_000 })
      .toBeLessThan(1)
    await page.waitForTimeout(500)
    await page.screenshot({ path: `${SHOTS}/${test.info().project.name}-dig-end.png` })
  })
})

test.describe('Background video on phones', () => {
  test('autoplay refused: the poster shows as a still image, with no paused video', async ({ page }) => {
    await page.addInitScript(() => {
      HTMLMediaElement.prototype.play = function () {
        return Promise.reject(new DOMException('Autoplay refused', 'NotAllowedError'))
      }
    })
    await page.goto('./', { waitUntil: 'load' })
    await expect(page.locator('.hero video')).toHaveCount(0)
    await expect(page.locator('.hero img[src*="hero."]').first()).toBeVisible()
  })

  test('reduced motion: no video elements are rendered', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('./', { waitUntil: 'load' })
    await expect(page.locator('video')).toHaveCount(0)
    await expect(page.locator('.hero img[src*="hero."]').first()).toBeVisible()
  })
})
