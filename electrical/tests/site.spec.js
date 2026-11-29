import { test, expect } from '@playwright/test'
import fs from 'node:fs'

const SHOTS = 'test-results/screens'

/** Scroll the whole page in steps so every in-view animation fires, then return to the top. */
async function scrollThrough(page) {
  const height = await page.evaluate(() => document.documentElement.scrollHeight)
  const step = await page.evaluate(() => Math.round(window.innerHeight * 0.6))
  for (let y = 0; y <= height; y += step) {
    await page.evaluate((v) => window.scrollTo(0, v), y)
    await page.waitForTimeout(160)
  }
  await page.waitForTimeout(1200)
}

const isMobileSize = (name) => name.endsWith('-mobile') || name.endsWith('-tablet')

test.describe('Electrical Company home page', () => {
  test('loads cleanly with no errors', async ({ page }) => {
    const errors = []
    page.on('pageerror', (e) => errors.push(e.message))
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))

    await page.goto('./', { waitUntil: 'load' })
    await expect(page).toHaveTitle(/Electrical Company/)
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Passed')
    await expect(page.getByRole('link', { name: /604-123-7669/ }).first()).toBeVisible()
    await page.waitForTimeout(2200)
    fs.mkdirSync(SHOTS, { recursive: true })
    await page.screenshot({ path: `${SHOTS}/${test.info().project.name}-fold.png` })
    expect(errors, errors.join('\n')).toEqual([])
  })

  test('every section renders, no horizontal overflow, all headings revealed', async ({ page }) => {
    await page.goto('./', { waitUntil: 'load' })
    await scrollThrough(page)

    // Compare against the configured viewport: mobile emulation widens innerWidth to fit overflowing content.
    const width = page.viewportSize().width
    const overflow = await page.evaluate((w) => document.documentElement.scrollWidth - w, width)
    expect(overflow, 'page is wider than the viewport').toBeLessThanOrEqual(1)

    for (const id of ['services', 'process', 'pricing', 'strata', 'coverage', 'faq', 'quote']) {
      await expect(page.locator(`#${id}`)).toBeAttached()
    }

    // Each masked heading line must have finished rising into place.
    const findStuck = () =>
      page.evaluate(() =>
        [...document.querySelectorAll('.mask-line__inner')]
          .filter((el) => {
            const m = new DOMMatrixReadOnly(getComputedStyle(el).transform)
            return Math.abs(m.m42) > 2
          })
          .map((el) => el.textContent),
      )
    // A heavily loaded engine can skip an observer tick during the fast scripted pass,
    // so give any heading still down one real visit before judging it.
    for (const text of await findStuck()) {
      await page.locator('.mask-line__inner', { hasText: text }).first().evaluate((el) => el.scrollIntoView({ block: 'center' }))
      await page.waitForTimeout(1400)
    }
    const stuck = await findStuck()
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
    await page.locator('.starter select').nth(0).selectOption('Strata building (common property)')
    await page.locator('.starter select').nth(1).selectOption('EV charger')
    await page.getByRole('button', { name: /continue to quote/i }).click()
    await expect(page.locator('#propertyType')).toHaveValue('Strata building (common property)')
    await expect(page.locator('#projectType')).toHaveValue('EV charger')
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
    const quote = page.locator('#quote')
    // Centre each chip before checking it so the fixed nav and smooth scroll never sit over the target.
    const pick = async (role, name) => {
      const el = quote.getByRole(role, { name })
      await el.evaluate((n) => n.scrollIntoView({ block: 'center' }))
      await page.waitForTimeout(250)
      await el.check()
    }
    await pick('radio', 'Fixed-price project')
    await pick('radio', 'Within a month')
    await pick('checkbox', 'Surge protection')
    await expect(quote.locator('.chip--on')).toHaveCount(3)
    await page.locator('#panel').selectOption('100 A')
    await page.locator('#message').fill('1950s house, want a charger and a heat pump.')
    await expect(page.locator('.field__error')).toHaveCount(0)

    await page.getByRole('button', { name: /send my quote request/i }).click()
    await expect(page.getByRole('status')).toContainText('Request received')
  })

  test('energize sequence advances from load calculation to energized', async ({ page }) => {
    await page.goto('./', { waitUntil: 'load' })
    const now = page.locator('.energize__now')
    const steps = page.locator('.estep')
    await steps.first().scrollIntoViewIfNeeded()
    await page.waitForTimeout(600)
    const last = steps.last()
    // Scroll the last stage to the activation line, then check the panel reached the final stage.
    await last.evaluate((el) => window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.4))
    await expect(now).toHaveText('Energized')
    await expect(page.locator('.permit')).toContainText('Closed')
    await expect(page.locator('.energize__rail li.is-done')).toHaveCount(5)
  })

  test('FAQ accordion opens and closes', async ({ page }) => {
    await page.goto('./#faq', { waitUntil: 'load' })
    const q = page.getByRole('button', { name: 'Who books the inspections?' })
    await q.scrollIntoViewIfNeeded()
    await expect(q).toHaveAttribute('aria-expanded', 'false')
    await q.click()
    await expect(q).toHaveAttribute('aria-expanded', 'true')
    await expect(page.getByText(/rough-in inspection before walls are closed/)).toBeVisible()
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
