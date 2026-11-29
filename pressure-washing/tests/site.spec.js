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

/** Text of every masked heading line that hasn't risen into place. */
const hiddenLines = (page) =>
  page.evaluate(() =>
    [...document.querySelectorAll('.mask-line__inner')]
      .filter((el) => Math.abs(new DOMMatrixReadOnly(getComputedStyle(el).transform).m42) > 2)
      .map((el) => el.textContent),
  )

/** Centre a checkbox or radio on screen, then check it; retry while Lenis is still easing. */
async function checkSettled(locator) {
  await expect(async () => {
    await locator.evaluate((el) => el.scrollIntoView({ block: 'center' }))
    await locator.page().waitForTimeout(250)
    await locator.check({ timeout: 3000 })
    await expect(locator).toBeChecked({ timeout: 1000 })
  }).toPass({ timeout: 20_000 })
}

const isMobileSize = (name) => name.endsWith('-mobile') || name.endsWith('-tablet')

test.describe('Pressure Washing Company home page', () => {
  test('loads cleanly with no errors', async ({ page }) => {
    const errors = []
    page.on('pageerror', (e) => errors.push(e.message))
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))

    await page.goto('./', { waitUntil: 'load' })
    await expect(page).toHaveTitle(/Pressure Washing Company/)
    await expect(page.getByRole('heading', { level: 1 })).toContainText('right pressure')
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
    const width = page.viewportSize().width
    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth)
    expect(scrollWidth - width, 'page is wider than the viewport').toBeLessThanOrEqual(1)

    for (const id of ['services', 'process', 'plans', 'season', 'coverage', 'faq', 'quote']) {
      await expect(page.locator(`#${id}`)).toBeAttached()
    }

    // Each masked heading line must have finished rising into place. A heading a fast scroll skipped
    // gets one more chance: scroll it into view and wait for the reveal before failing.
    let stuck = await hiddenLines(page)
    if (stuck.length) {
      for (const text of stuck) {
        await page
          .locator('.mask-line__inner', { hasText: text })
          .first()
          .evaluate((el) => el.scrollIntoView({ block: 'center' }))
        await page.waitForTimeout(1500)
      }
      stuck = await hiddenLines(page)
    }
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
    await expect(page.locator('.pass video').first()).toHaveAttribute('poster', /\.jpg$/)
  })

  test('the clean pass wipes the grime as the services scroll by', async ({ page }) => {
    await page.goto('./', { waitUntil: 'load' })
    const mobile = page.viewportSize().width < 960
    const scope = mobile ? page.locator('.service__mobile-media').first() : page.locator('.services__stage')
    const grime = scope.locator('.pass__grime')
    const inset = () => grime.evaluate((el) => parseFloat(getComputedStyle(el).clipPath.match(/inset\(\S+ \S+ \S+ ([\d.]+)%/)?.[1] ?? '0'))

    if (mobile) {
      await scope.evaluate((el) => el.scrollIntoView({ block: 'end' }))
      await page.waitForTimeout(600)
      const before = await inset()
      // Scripted scroll: mobile WebKit has no mouse wheel.
      await page.evaluate(() => window.scrollBy(0, 320))
      await expect.poll(inset, { timeout: 8000 }).toBeGreaterThan(before)
    } else {
      // Scroll into the first service's slice: the grime should be partly wiped and the readout live.
      const first = page.locator('.service').first()
      await first.evaluate((el) => el.scrollIntoView({ block: 'center' }))
      await expect.poll(inset, { timeout: 8000 }).toBeGreaterThan(5)
      await expect(page.locator('.services__readout')).toContainText('PSI')
      await expect(page.locator('.services__meter')).toContainText('%')
      await page.locator('.service').nth(2).evaluate((el) => el.scrollIntoView({ block: 'center' }))
      await expect(page.locator('.services__readout')).toContainText('surface cleaner', { timeout: 8000 })
    }
  })

  test('growth calendar switches months', async ({ page }) => {
    await page.goto('./#season', { waitUntil: 'load' })
    const july = page.getByRole('button', { name: /^July/ })
    await july.evaluate((el) => el.scrollIntoView({ block: 'center' }))
    await july.click()
    await expect(july).toHaveAttribute('aria-pressed', 'true')
    await expect(page.locator('.season__panel')).toContainText('Dormant')
    await page.getByRole('button', { name: /^February/ }).click()
    await expect(page.locator('.season__panel')).toContainText('Roof moss treatment')
  })

  test('hero quote starter pre-fills the full form', async ({ page }) => {
    await page.goto('./', { waitUntil: 'load' })
    await page.locator('.starter select').nth(0).selectOption('Roof moss & streaks')
    await page.locator('.starter select').nth(1).selectOption('Burnaby')
    await page.getByRole('button', { name: /continue to quote/i }).click()
    await expect(page.locator('#surface')).toHaveValue('Roof moss & streaks')
    await expect(page.locator('#city')).toHaveValue('Burnaby')
    await expect(page.locator('#quote')).toBeInViewport({ ratio: 0.1 })
  })

  test('quote form validates, then shows success', async ({ page }) => {
    await page.goto('./#quote', { waitUntil: 'load' })
    const form = page.locator('form.form')
    await form.scrollIntoViewIfNeeded()
    await page.getByRole('button', { name: /send my quote request/i }).click()
    await expect(page.locator('.field__error')).toHaveCount(4)
    await expect(page.locator('#firstName')).toBeFocused()

    await page.locator('#firstName').fill('Alex')
    await page.locator('#lastName').fill('Morgan')
    await page.locator('#email').fill('alex@example.com')
    await page.locator('#phone').fill('604-555-0123')
    await page.locator('#size').selectOption('1,000–2,500 sq ft')
    await page.locator('#timeline').selectOption('This fall')
    const quote = page.locator('#quote')
    await checkSettled(quote.getByRole('radio', { name: 'Twice-a-year care' }))
    await checkSettled(quote.getByRole('checkbox', { name: 'Gutter clear-out' }))
    await expect(quote.locator('.chip--on')).toHaveCount(2)
    await page.locator('#message').fill('Two-storey house, moss on the north side of the roof.')
    await expect(page.locator('.field__error')).toHaveCount(0)

    await page.getByRole('button', { name: /send my quote request/i }).click()
    await expect(page.getByRole('status')).toContainText('Request received')
  })

  test('FAQ accordion opens and closes', async ({ page }) => {
    await page.goto('./#faq', { waitUntil: 'load' })
    const q = page.getByRole('button', { name: 'Where does the wash water go?' })
    await q.evaluate((el) => el.scrollIntoView({ block: 'center' }))
    await expect(q).toHaveAttribute('aria-expanded', 'false')
    await q.click()
    await expect(q).toHaveAttribute('aria-expanded', 'true')
    await expect(page.getByText(/Not into the storm drains/)).toBeVisible()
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
      await menu.getByRole('link', { name: 'Plans' }).click()
      await expect(menu).toBeHidden()
      await expect(page.locator('#plans')).toBeInViewport({ ratio: 0.05 })
    } else {
      await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Coverage' }).click()
      await expect(page.locator('#coverage')).toBeInViewport({ ratio: 0.05 })
    }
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
