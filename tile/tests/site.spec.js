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

/** check() can land while Lenis is still easing the scroll; retry until the input reports checked. */
async function checkSettled(locator) {
  await expect(async () => {
    await locator.check({ timeout: 3000 })
    await expect(locator).toBeChecked({ timeout: 1000 })
  }).toPass({ timeout: 20_000 })
}

const isMobileSize = (name) => name.endsWith('-mobile') || name.endsWith('-tablet')

test.describe('Tile & Stone Company home page', () => {
  test('loads cleanly with no errors', async ({ page }) => {
    const errors = []
    page.on('pageerror', (e) => errors.push(e.message))
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))

    await page.goto('./', { waitUntil: 'load' })
    await expect(page).toHaveTitle(/Tile & Stone Company/)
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

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    expect(overflow, 'page is wider than the viewport').toBeLessThanOrEqual(1)

    for (const id of ['services', 'process', 'pricing', 'layers', 'coverage', 'faq', 'quote']) {
      await expect(page.locator(`#${id}`)).toBeAttached()
    }

    // Each masked heading line must have finished rising into place.
    const stuck = await page.evaluate(() =>
      [...document.querySelectorAll('.mask-line__inner')]
        .filter((el) => {
          const m = new DOMMatrixReadOnly(getComputedStyle(el).transform)
          return Math.abs(m.m42) > 2
        })
        .map((el) => el.textContent),
    )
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
    await page.locator('.starter select').nth(0).selectOption('Kitchen backsplash')
    await page.locator('.starter select').nth(1).selectOption('Burnaby')
    await page.getByRole('button', { name: /continue to quote/i }).click()
    await expect(page.locator('#projectType')).toHaveValue('Kitchen backsplash')
    await expect(page.locator('#city')).toHaveValue('Burnaby')
    await expect(page.locator('#quote')).toBeInViewport({ ratio: 0.1 })
  })

  test('quote form validates, then shows success', async ({ page }) => {
    await page.goto('./#quote', { waitUntil: 'load' })
    const form = page.locator('form.form')
    await form.scrollIntoViewIfNeeded()
    await page.getByRole('button', { name: /book my free measure/i }).click()
    await expect(page.locator('.field__error')).toHaveCount(4)
    await expect(page.locator('#firstName')).toBeFocused()

    await page.locator('#firstName').fill('Alex')
    await page.locator('#lastName').fill('Morgan')
    await page.locator('#email').fill('alex@example.com')
    await page.locator('#phone').fill('604-555-0123')
    const quote = page.locator('#quote')
    await checkSettled(quote.getByRole('radio', { name: 'Supply & install' }))
    await checkSettled(quote.getByRole('checkbox', { name: 'In-floor heating' }))
    await expect(quote.locator('.chip--on')).toHaveCount(2)
    await page.locator('#message').fill('Ensuite shower, about 40 sq ft, marble-look porcelain.')
    await expect(page.locator('.field__error')).toHaveCount(0)

    await page.getByRole('button', { name: /book my free measure/i }).click()
    await expect(page.getByRole('status')).toContainText('Request received')
  })

  test('layers build up as you scroll and the readout follows', async ({ page }) => {
    await page.goto('./', { waitUntil: 'load' })
    const readout = page.locator('.layers__readout-value')
    await page.locator('#layer-substrate').scrollIntoViewIfNeeded()
    await expect(readout).toBeAttached()
    await expect(async () => {
      await page.locator('#layer-tile').evaluate((el) => el.scrollIntoView({ block: 'center' }))
      await expect(readout).toHaveText('≤ 1/32″', { timeout: 2000 })
    }).toPass({ timeout: 20_000 })
    await expect(page.locator('.layer--active .layer__name')).toHaveText('Tile')
  })

  test('FAQ accordion opens and closes', async ({ page }) => {
    await page.goto('./#faq', { waitUntil: 'load' })
    const q = page.getByRole('button', { name: 'Do you supply the tile, or do I?' })
    await q.scrollIntoViewIfNeeded()
    await expect(q).toHaveAttribute('aria-expanded', 'false')
    await q.click()
    await expect(q).toHaveAttribute('aria-expanded', 'true')
    await expect(page.getByText(/Choose install only and bring tile from any showroom/)).toBeVisible()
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
