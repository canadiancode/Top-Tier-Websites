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

/** check() can land mid-scroll while Lenis is still easing; retry until the input reports checked. */
async function checkSettled(locator) {
  await expect(async () => {
    await locator.check({ timeout: 3000 })
    await expect(locator).toBeChecked({ timeout: 1000 })
  }).toPass({ timeout: 20_000 })
}

const isMobileSize = (name) => name.endsWith('-mobile') || name.endsWith('-tablet')

test.describe('Landscaping Company home page', () => {
  test('loads cleanly with no errors', async ({ page }) => {
    const errors = []
    page.on('pageerror', (e) => errors.push(e.message))
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))

    await page.goto('./', { waitUntil: 'load' })
    await expect(page).toHaveTitle(/Landscaping Company/)
    await expect(page.getByRole('heading', { level: 1 })).toContainText('every season')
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

    for (const id of ['services', 'process', 'plans', 'care', 'seasons', 'coverage', 'faq', 'quote']) {
      await expect(page.locator(`#${id}`)).toBeAttached()
    }

    // Each masked heading line must have finished rising into place. A fast scripted scroll can outrun
    // the IntersectionObserver under load, so any heading still hidden gets one direct visit first.
    const hidden = () =>
      page.evaluate(() =>
        [...document.querySelectorAll('.mask-line__inner')]
          .filter((el) => Math.abs(new DOMMatrixReadOnly(getComputedStyle(el).transform).m42) > 2)
          .map((el) => el.textContent),
      )
    for (const text of await hidden()) {
      await page.locator('.mask-line__inner', { hasText: text }).first().evaluate((el) => el.scrollIntoView({ block: 'center' }))
      await page.waitForTimeout(1400)
    }
    const stuck = await hidden()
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
    await page.locator('.starter select').nth(0).selectOption('Townhouse / strata complex')
    await page.locator('.starter select').nth(1).selectOption('Irrigation')
    await page.getByRole('button', { name: /continue to quote/i }).click()
    await expect(page.locator('#propertyType')).toHaveValue('Townhouse / strata complex')
    await expect(page.locator('#quote').getByRole('checkbox', { name: 'Irrigation' })).toBeChecked()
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
    await checkSettled(quote.getByRole('radio', { name: 'Year-round care plan' }))
    await checkSettled(quote.getByRole('checkbox', { name: 'Lawn care' }))
    await checkSettled(quote.getByRole('radio', { name: 'This season' }))
    await expect(quote.locator('.chip--on')).toHaveCount(3)
    await page.locator('#area').selectOption('5,000–20,000 sq ft')
    await page.locator('#message').fill('Forty townhouses with a sloped rear lawn that floods.')
    await expect(page.locator('.field__error')).toHaveCount(0)

    await page.getByRole('button', { name: /send my quote request/i }).click()
    await expect(page.getByRole('status')).toContainText('Request received')
  })

  test('FAQ accordion opens and closes', async ({ page }) => {
    await page.goto('./#faq', { waitUntil: 'load' })
    const q = page.getByRole('button', { name: 'How does pricing work?' })
    await q.scrollIntoViewIfNeeded()
    await expect(q).toHaveAttribute('aria-expanded', 'false')
    await q.click()
    await expect(q).toHaveAttribute('aria-expanded', 'true')
    await expect(page.getByText(/one fixed annual price, paid in 12 equal monthly payments/)).toBeVisible()
  })

  test('season picker opens on the current season and switches seasons', async ({ page }) => {
    await page.goto('./#seasons', { waitUntil: 'load' })
    const section = page.locator('#seasons')
    await section.scrollIntoViewIfNeeded()
    const month = new Date().getMonth()
    const current = month >= 2 && month <= 4 ? 'Spring' : month >= 5 && month <= 7 ? 'Summer' : month >= 8 && month <= 10 ? 'Fall' : 'Winter'
    const currentTab = section.getByRole('tab', { name: new RegExp(`^${current}`) })
    await expect(currentTab).toHaveAttribute('aria-selected', 'true')
    await expect(section.locator('.seasons__live')).toBeVisible()

    const other = current === 'Spring' ? 'Winter' : 'Spring'
    const tab = section.getByRole('tab', { name: new RegExp(`^${other}`) })
    await tab.click()
    await expect(tab).toHaveAttribute('aria-selected', 'true')
    await expect(currentTab).toHaveAttribute('aria-selected', 'false')
    await expect(section.locator('.dial__name')).toHaveText(other)
    await expect(section.getByRole('tabpanel')).toContainText(other === 'Spring' ? 'Irrigation start-up' : 'Dormant pruning')

    // Arrow keys move between tabs.
    await tab.press('ArrowRight')
    await expect(section.getByRole('tab', { selected: true })).toBeFocused()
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
