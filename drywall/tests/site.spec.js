import { test, expect } from '@playwright/test'
import fs from 'node:fs'

const SHOTS = 'test-results/screens'

/** Scroll the whole page in steps so every in-view animation fires, then return to the top. */
async function scrollThrough(page) {
  const height = await page.evaluate(() => document.documentElement.scrollHeight)
  const step = await page.evaluate(() => Math.round(window.innerHeight * 0.6))
  for (let y = 0; y <= height; y += step) {
    await page.evaluate((v) => window.scrollTo(0, v), y)
    // Wait for two rendered frames so in-view observers see every step, even on a loaded machine.
    await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))))
    await page.waitForTimeout(90)
  }
  await page.waitForTimeout(1200)
}

const isMobileSize = (name) => name.endsWith('-mobile') || name.endsWith('-tablet')

test.describe('Drywall & Mudding Company home page', () => {
  test('loads cleanly with no errors', async ({ page }) => {
    const errors = []
    page.on('pageerror', (e) => errors.push(e.message))
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))

    await page.goto('./', { waitUntil: 'load' })
    await expect(page).toHaveTitle(/Drywall &(amp;)? Mudding Company/)
    await expect(page.getByRole('heading', { level: 1 })).toContainText('nothing to find')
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

    for (const id of ['services', 'process', 'pricing', 'light', 'coverage', 'faq', 'quote']) {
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
    await page.locator('.starter select').nth(0).selectOption('Popcorn ceiling removal')
    await page.locator('.starter select').nth(1).selectOption('Burnaby')
    await page.getByRole('button', { name: /continue to quote/i }).click()
    await expect(page.locator('#projectType')).toHaveValue('Popcorn ceiling removal')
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
    // Let the error messages finish leaving, so the chips below stop moving before we click them.
    await expect(page.locator('.field__error')).toHaveCount(0)
    await page.waitForTimeout(300)
    const quote = page.locator('#quote')
    await quote.getByRole('radio', { name: 'Fixed project quote' }).check()
    await quote.getByRole('radio', { name: 'Level 5' }).check()
    const skim = quote.getByRole('checkbox', { name: 'Skim coat' })
    await skim.scrollIntoViewIfNeeded()
    await page.waitForTimeout(400)
    await skim.check()
    await expect(quote.locator('.chip--on')).toHaveCount(3)
    await page.locator('#message').fill('Two bedrooms and a hallway, 9 ft ceilings, satin paint.')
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
    await expect(page.getByText(/Projects are quoted per square foot and fixed in writing/)).toBeVisible()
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

  test('pricing card pre-fills the plan in the form', async ({ page }) => {
    await page.goto('./#pricing', { waitUntil: 'load' })
    const cta = page.getByRole('link', { name: /book a repair/i })
    await cta.scrollIntoViewIfNeeded()
    await cta.click()
    await expect(page.locator('#quote').getByRole('radio', { name: 'Repair visit' })).toBeChecked()
  })

  test('services stage builds the joint level by level', async ({ page }) => {
    test.skip(isMobileSize(test.info().project.name), 'the pinned stage is desktop-only')
    await page.goto('./', { waitUntil: 'load' })
    const value = page.locator('.services__readout-value')
    await page.locator('#services').scrollIntoViewIfNeeded()
    await expect(value).toHaveText('L0')
    const last = page.locator('.service').last()
    await last.evaluate((el) => window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.35))
    await expect(value).toHaveText('Match')
    await expect(page.locator('.joint__legend li.is-on')).toHaveCount(5)
  })

  test('raking-light demo responds to angle and finish level', async ({ page }) => {
    await page.goto('./#light', { waitUntil: 'load' })
    const demo = page.locator('.light__demo')
    await demo.scrollIntoViewIfNeeded()
    const verdict = page.locator('.light__verdict')
    // On first view the light swings down to 14° by itself; once it lands, the app is hydrated and idle.
    await expect(page.locator('.wall__tag')).toContainText('14°')
    await expect(verdict).toContainText('Level 4 joints')
    await expect(async () => {
      await demo.getByRole('radio', { name: 'Level 5' }).check()
      await expect(verdict).toContainText('nothing to cast a shadow', { timeout: 2_000 })
    }).toPass({ timeout: 15_000 })
    // Keyboard input fires real input events (React ignores programmatic value changes on range inputs).
    const range = demo.locator('input[type="range"]')
    await range.focus()
    await range.press('End')
    await expect(page.locator('.wall__tag')).toContainText('90°')
    await expect(verdict).toContainText('straight on')
    await range.press('Home')
    await expect(async () => {
      await demo.getByRole('radio', { name: 'Level 4' }).check()
      await expect(verdict).toContainText('Level 4 joints', { timeout: 2_000 })
    }).toPass({ timeout: 15_000 })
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
