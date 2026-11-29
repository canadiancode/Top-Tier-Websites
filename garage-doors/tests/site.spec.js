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

/** Text of masked heading lines that have not finished rising into place. */
const stuckLines = (page) =>
  page.evaluate(() =>
    [...document.querySelectorAll('.mask-line__inner')]
      .filter((el) => Math.abs(new DOMMatrixReadOnly(getComputedStyle(el).transform).m42) > 2)
      .map((el) => el.textContent),
  )

/** Bring an element to the middle of the screen (Lenis-safe), then check it, retrying until it sticks. */
async function checkCentered(page, locator) {
  await expect(async () => {
    await locator.evaluate((el) => el.scrollIntoView({ block: 'center' }))
    await page.waitForTimeout(150)
    await locator.check({ force: true })
    await expect(locator).toBeChecked()
  }).toPass({ timeout: 10_000 })
}

/** Centre a control on screen before clicking, so smooth scrolling and the fixed nav can't get in the way. */
async function clickCentered(page, locator) {
  await locator.evaluate((el) => el.scrollIntoView({ block: 'center' }))
  await page.waitForTimeout(150)
  await locator.click()
}

const isMobileSize = (name) => name.endsWith('-mobile') || name.endsWith('-tablet')

test.describe('Garage Door & Gate Company home page', () => {
  test('loads cleanly with no errors', async ({ page }) => {
    const errors = []
    page.on('pageerror', (e) => errors.push(e.message))
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))

    await page.goto('./', { waitUntil: 'load' })
    await expect(page).toHaveTitle(/Garage Door & Gate Company/)
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Every cycle')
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

    for (const id of ['services', 'process', 'plans', 'why-us', 'inspection', 'coverage', 'faq', 'quote']) {
      await expect(page.locator(`#${id}`)).toBeAttached()
    }

    // Each masked heading line must have finished rising into place. Very fast scripted scrolling can
    // skip past one under smooth scroll, so give any stragglers one honest look before failing.
    let stuck = await stuckLines(page)
    if (stuck.length) {
      const headings = page.locator('h2:has(.mask-line__inner), h3:has(.mask-line__inner)')
      for (let i = 0; i < (await headings.count()); i++) {
        const h = headings.nth(i)
        const hidden = await h.evaluate(
          (el) => [...el.querySelectorAll('.mask-line__inner')].some((l) => Math.abs(new DOMMatrixReadOnly(getComputedStyle(l).transform).m42) > 2),
        )
        if (hidden) {
          await h.evaluate((el) => el.scrollIntoView({ block: 'center' }))
          await page.waitForTimeout(400)
        }
      }
      await page.waitForTimeout(1300)
      stuck = await stuckLines(page)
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
    // Every other plate has a poster and a source path.
    const posters = await page.locator('video').evaluateAll((vs) => vs.map((v) => v.getAttribute('poster')))
    expect(posters.every((p) => /\/media\/[a-z]+\.jpg$/.test(p))).toBeTruthy()
  })

  test('hero quote starter pre-fills the full form', async ({ page }) => {
    await page.goto('./', { waitUntil: 'load' })
    await page.locator('.starter select').nth(0).selectOption('Warehouse / distribution')
    await page.locator('.starter select').nth(1).selectOption('Planned maintenance')
    await page.getByRole('button', { name: /continue to request/i }).click()
    await expect(page.locator('#propertyType')).toHaveValue('Warehouse / distribution')
    await expect(page.locator('#quote').getByRole('radio', { name: 'Planned maintenance' })).toBeChecked()
    await expect(page.locator('#quote')).toBeInViewport({ ratio: 0.1 })
  })

  test('quote form validates, then shows success', async ({ page }) => {
    await page.goto('./#quote', { waitUntil: 'load' })
    const form = page.locator('form.form')
    await form.scrollIntoViewIfNeeded()
    const send = page.getByRole('button', { name: /send my request/i })
    await clickCentered(page, send)
    await expect(page.locator('.field__error')).toHaveCount(4)
    await expect(page.locator('#firstName')).toBeFocused()

    await page.locator('#firstName').fill('Alex')
    await page.locator('#lastName').fill('Morgan')
    await page.locator('#email').fill('alex@example.com')
    await page.locator('#phone').fill('604-555-0123')
    const quote = page.locator('#quote')
    await checkCentered(page, quote.getByRole('radio', { name: 'Emergency repair' }))
    await checkCentered(page, quote.getByRole('checkbox', { name: 'Parkade gate or grille' }))
    await expect(quote.locator('.chip--on')).toHaveCount(2)
    await page.locator('#doorCount').selectOption('2–5')
    await page.locator('#timeline').selectOption('This week')
    await page.locator('#message').fill('Parkade door reverses halfway down and the left cable looks loose.')
    await expect(page.locator('.field__error')).toHaveCount(0)

    await clickCentered(page, send)
    await expect(page.getByRole('status')).toContainText('Request received')
  })

  test('FAQ accordion opens and closes', async ({ page }) => {
    await page.goto('./#faq', { waitUntil: 'load' })
    const q = page.getByRole('button', { name: 'How often should a commercial door be serviced?' })
    await q.scrollIntoViewIfNeeded()
    await expect(q).toHaveAttribute('aria-expanded', 'false')
    await q.click()
    await expect(q).toHaveAttribute('aria-expanded', 'true')
    await expect(page.getByText(/Busy parkade and dock doors do better twice a year/)).toBeVisible()
    await q.click()
    await expect(q).toHaveAttribute('aria-expanded', 'false')
  })

  test('rising door ticks through all seven checks', async ({ page }) => {
    await page.goto('./', { waitUntil: 'load' })
    const section = page.locator('#inspection')
    await expect(section.locator('.check')).toHaveCount(7)
    const { top, height } = await section.evaluate((el) => ({ top: el.getBoundingClientRect().top + window.scrollY, height: el.offsetHeight }))
    const vh = await page.evaluate(() => window.innerHeight)
    // Partway through: some checks done, door partly open.
    await page.evaluate((y) => window.scrollTo(0, y), top + (height - vh) * 0.5)
    await expect(async () => {
      const done = await section.locator('.check.is-done').count()
      expect(done).toBeGreaterThan(0)
      expect(done).toBeLessThan(7)
    }).toPass({ timeout: 8000 })
    await page.screenshot({ path: `${SHOTS}/${test.info().project.name}-door.png` })
    // End of the pinned run: every check passed, door fully open.
    await page.evaluate((y) => window.scrollTo(0, y), top + height - vh)
    await expect(section.locator('.check.is-done')).toHaveCount(7, { timeout: 8000 })
    await expect(section.locator('.inspect__readout')).toContainText('100%')
  })

  test('cycle gauge recommends a plan', async ({ page }) => {
    await page.goto('./#plans', { waitUntil: 'load' })
    const slider = page.locator('#cycles')
    await slider.evaluate((el) => el.scrollIntoView({ block: 'center' }))
    await slider.fill('300')
    await expect(page.locator('.gauge__rec')).toContainText('Quarterly Fleet')
    await expect(page.locator('.plan--rec')).toContainText('Quarterly Fleet')
    await slider.fill('10')
    await expect(page.locator('.gauge__rec')).toContainText('Annual Check')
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
