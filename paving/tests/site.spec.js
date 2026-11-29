import { test, expect } from '@playwright/test'
import fs from 'node:fs'

const SHOTS = 'test-results/screens'

/** Scroll the whole page in steps so every in-view animation fires, then return to the top. */
async function scrollThrough(page) {
  const height = await page.evaluate(() => document.documentElement.scrollHeight)
  const step = await page.evaluate(() => Math.round(window.innerHeight * 0.6))
  for (let y = 0; y <= height; y += step) {
    await page.evaluate((v) => window.scrollTo(0, v), y)
    await page.waitForTimeout(140)
  }
  await page.waitForTimeout(1200)
}

/** Lines of masked headings that have not risen into place. */
const stuckLines = (page) =>
  page.evaluate(() =>
    [...document.querySelectorAll('.mask-line__inner')]
      .filter((el) => Math.abs(new DOMMatrixReadOnly(getComputedStyle(el).transform).m42) > 2)
      .map((el) => el.textContent),
  )

const isMobileSize = (name) => name.endsWith('-mobile') || name.endsWith('-tablet')

test.describe('Asphalt & Paving Company home page', () => {
  test('loads cleanly with no errors', async ({ page }) => {
    const errors = []
    page.on('pageerror', (e) => errors.push(e.message))
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))

    await page.goto('./', { waitUntil: 'load' })
    await expect(page).toHaveTitle(/Asphalt & Paving Company/)
    await expect(page.getByRole('heading', { level: 1 })).toContainText('base up')
    await expect(page.getByRole('link', { name: /604-123-7669/ }).first()).toBeVisible()
    await page.waitForTimeout(2200)
    fs.mkdirSync(SHOTS, { recursive: true })
    await page.screenshot({ path: `${SHOTS}/${test.info().project.name}-fold.png` })
    expect(errors, errors.join('\n')).toEqual([])
  })

  test('every section renders, no horizontal overflow, all headings revealed', async ({ page }) => {
    await page.goto('./', { waitUntil: 'load' })
    await scrollThrough(page)

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    expect(overflow, 'page is wider than the viewport').toBeLessThanOrEqual(1)

    for (const id of ['services', 'process', 'pricing', 'section', 'coverage', 'faq', 'quote']) {
      await expect(page.locator(`#${id}`)).toBeAttached()
    }

    // Each masked heading line must have finished rising into place. A fast programmatic
    // scroll under heavy load can outrun an engine's IntersectionObserver, so any heading
    // still hidden is brought into view once (as a reader would see it) before failing.
    if ((await stuckLines(page)).length) {
      const headings = page.locator('.mask-line__inner')
      for (let i = 0; i < (await headings.count()); i++) {
        const h = headings.nth(i)
        const m42 = await h.evaluate((el) => Math.abs(new DOMMatrixReadOnly(getComputedStyle(el).transform).m42))
        if (m42 > 2) {
          await h.evaluate((el) => el.closest('h1, h2, h3').scrollIntoView({ block: 'center' }))
          await page.waitForTimeout(400)
        }
      }
      await page.waitForTimeout(1300)
    }
    const stuck = await stuckLines(page)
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
    // Every other plate has a poster from public/media.
    const posters = await page.locator('video').evaluateAll((vs) => vs.map((v) => v.getAttribute('poster')))
    expect(posters.length).toBeGreaterThan(6)
    for (const p of posters) expect(p).toMatch(/\/paving\/media\/[a-z]+\.jpg$/)
  })

  test('hero quote starter pre-fills the full form', async ({ page }) => {
    await page.goto('./', { waitUntil: 'load' })
    await page.locator('.starter select').nth(0).selectOption('Parking lot or strata road')
    await page.locator('.starter select').nth(1).selectOption('Burnaby')
    await page.getByRole('button', { name: /continue to quote/i }).click()
    await expect(page.locator('#projectType')).toHaveValue('Parking lot or strata road')
    await expect(page.locator('#city')).toHaveValue('Burnaby')
    await expect(page.locator('#quote')).toBeInViewport({ ratio: 0.1 })
  })

  test('quote form validates, then shows success', async ({ page }) => {
    await page.goto('./#quote', { waitUntil: 'load' })
    const form = page.locator('form.form')
    await form.scrollIntoViewIfNeeded()
    await page.getByRole('button', { name: /send my estimate request/i }).click()
    await expect(page.locator('.field__error')).toHaveCount(4)
    await expect(page.locator('#firstName')).toBeFocused()

    await page.locator('#firstName').fill('Alex')
    await page.locator('#lastName').fill('Morgan')
    await page.locator('#email').fill('alex@example.com')
    await page.locator('#phone').fill('604-555-0123')
    await page.locator('#propertyType').selectOption('Strata / townhouse complex')
    await page.locator('#area').selectOption('250–1,000 m²')
    const quote = page.locator('#quote')
    // Smooth scrolling can still be settling when the chip is clicked; retry until the state sticks.
    await expect(async () => quote.getByRole('checkbox', { name: 'Old asphalt' }).check({ timeout: 2000 })).toPass()
    await expect(async () => quote.getByRole('radio', { name: 'This season' }).check({ timeout: 2000 })).toPass()
    await expect(quote.locator('.chip--on')).toHaveCount(2)
    await page.locator('#message').fill('Visitor parking ponds by the mailboxes.')
    await expect(page.locator('.field__error')).toHaveCount(0)

    await page.getByRole('button', { name: /send my estimate request/i }).click()
    await expect(page.getByRole('status')).toContainText('Request received')
  })

  test('cross-section builds and switches between uses', async ({ page }) => {
    await page.goto('./', { waitUntil: 'load' })
    const section = page.locator('#section')
    await section.scrollIntoViewIfNeeded()
    // Scroll to the end of the section so every layer has been laid.
    await page.evaluate(() => {
      const t = document.querySelector('.xsec__track')
      const r = t.getBoundingClientRect()
      window.scrollTo(0, window.scrollY + r.bottom - window.innerHeight)
    })
    const total = page.locator('.xsec__total-value')
    await expect(total).toContainText('390')
    await page.waitForTimeout(1000)
    await page.screenshot({ path: `${SHOTS}/${test.info().project.name}-section-view.png` })
    await page.getByRole('button', { name: 'Truck & fire lanes' }).click()
    await expect(page.getByRole('button', { name: 'Truck & fire lanes' })).toHaveAttribute('aria-pressed', 'true')
    await expect(total).toContainText('550')
    await page.getByRole('button', { name: 'Driveway' }).click()
    await expect(total).toContainText('300')
    await expect(page.locator('.xsec__layer.is-placed')).toHaveCount(4)
    await page.waitForTimeout(1000)
    await page.locator('.xsec__stage').screenshot({ path: `${SHOTS}/${test.info().project.name}-section.png` })
  })

  test('FAQ accordion opens and closes', async ({ page }) => {
    await page.goto('./#faq', { waitUntil: 'load' })
    const q = page.getByRole('button', { name: 'How does pricing work?' })
    await q.scrollIntoViewIfNeeded()
    await expect(q).toHaveAttribute('aria-expanded', 'false')
    await q.click()
    await expect(q).toHaveAttribute('aria-expanded', 'true')
    await expect(page.getByText(/priced per square metre for each layer/)).toBeVisible()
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
      await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'FAQ' }).click()
      await expect(page.locator('#faq')).toBeInViewport({ ratio: 0.05 })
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
