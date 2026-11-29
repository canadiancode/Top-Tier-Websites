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

/** Text of every masked heading line that hasn't risen into place yet. */
const stuckHeadings = (page) =>
  page.evaluate(() =>
    [...document.querySelectorAll('.mask-line__inner')]
      .filter((el) => Math.abs(new DOMMatrixReadOnly(getComputedStyle(el).transform).m42) > 2)
      .map((el) => el.textContent),
  )

const isMobileSize = (name) => name.endsWith('-mobile') || name.endsWith('-tablet')

test.describe('Flooring Company home page', () => {
  test('loads cleanly with no errors', async ({ page }) => {
    const errors = []
    page.on('pageerror', (e) => errors.push(e.message))
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))

    await page.goto('./', { waitUntil: 'load' })
    await expect(page).toHaveTitle(/Flooring Company/)
    await expect(page.getByRole('heading', { level: 1 })).toContainText('flat, dry base')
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

    for (const id of ['services', 'process', 'pricing', 'planner', 'coverage', 'faq', 'quote']) {
      await expect(page.locator(`#${id}`)).toBeAttached()
    }

    // A fast scripted scroll under smooth scrolling can outrun a reveal (seen in Firefox).
    // Give any heading that's still hidden one honest pass into view before failing.
    for (const text of await stuckHeadings(page)) {
      await page.locator('.mask-line__inner', { hasText: text }).first().evaluate((el) => {
        const top = el.closest('h1, h2, h3').getBoundingClientRect().top + window.scrollY
        window.scrollTo(0, top - window.innerHeight * 0.5)
      })
      await page.waitForTimeout(1300)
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
    await page.locator('.starter select').nth(0).selectOption('Engineered hardwood')
    await page.locator('.starter select').nth(1).selectOption('Burnaby')
    await page.getByRole('button', { name: /continue to quote/i }).click()
    await expect(page.locator('#floorType')).toHaveValue('Engineered hardwood')
    await expect(page.locator('#city')).toHaveValue('Burnaby')
    await expect(page.locator('#quote')).toBeInViewport({ ratio: 0.1 })
  })

  test('pricing card pre-selects the job type', async ({ page }) => {
    await page.goto('./#pricing', { waitUntil: 'load' })
    const cta = page.getByRole('link', { name: /quote install only/i })
    await cta.scrollIntoViewIfNeeded()
    await cta.click()
    await expect(page.locator('#quote').getByRole('radio', { name: 'Install only' })).toBeChecked()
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
    await page.locator('#area').fill('lots')
    await page.locator('#area').blur()
    await expect(page.locator('.field__error')).toHaveCount(1)
    await page.locator('#area').fill('650')
    const quote = page.locator('#quote')
    // Lenis can still be settling the scroll when the click lands, so retry the check until it sticks.
    await expect(() => quote.getByRole('radio', { name: 'Supply & install' }).check({ timeout: 3_000 })).toPass()
    await expect(() => quote.getByRole('checkbox', { name: 'Stairs' }).check({ timeout: 3_000 })).toPass()
    await expect(quote.locator('.chip--on')).toHaveCount(2)
    await page.locator('#timeline').selectOption('Within 1–3 months')
    await page.locator('#message').fill('Carpet out, engineered oak in, plus 13 stairs.')
    await expect(page.locator('.field__error')).toHaveCount(0)

    await page.getByRole('button', { name: /book my free measure/i }).click()
    await expect(page.getByRole('status')).toContainText('we’ve got it')
  })

  test('FAQ accordion opens and closes', async ({ page }) => {
    await page.goto('./#faq', { waitUntil: 'load' })
    const q = page.getByRole('button', { name: 'Can you install over my existing floor?' })
    await q.scrollIntoViewIfNeeded()
    await expect(q).toHaveAttribute('aria-expanded', 'false')
    await q.click()
    await expect(q).toHaveAttribute('aria-expanded', 'true')
    await expect(page.getByText(/Carpet and anything loose or uneven comes out first/)).toBeVisible()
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

  test('room planner lays the floor row by row as the page scrolls', async ({ page }) => {
    await page.goto('./', { waitUntil: 'load' })
    const plan = page.locator('svg.roomplan')
    const scrollTrack = (frac) =>
      page.evaluate((f) => {
        const el = document.querySelector('.planner__track')
        const top = el.getBoundingClientRect().top + window.scrollY
        window.scrollTo(0, top + (el.offsetHeight - window.innerHeight) * f)
      }, frac)

    await scrollTrack(0.02)
    await expect(page.locator('.pstage--on')).toContainText('Subfloor checked')
    await expect(plan).toHaveAttribute('data-laid', '0')

    await scrollTrack(0.55)
    await expect(page.locator('.pstage--on')).toContainText('Rows laid', { timeout: 15_000 })
    const mid = Number(await plan.getAttribute('data-laid'))
    const rows = Number(await plan.getAttribute('data-rows'))
    expect(mid).toBeGreaterThan(0)
    expect(mid).toBeLessThan(rows)

    // Switching species and format re-lays the room and changes the order maths.
    await expect(() => page.locator('#planner').getByRole('radio', { name: 'Walnut' }).check({ timeout: 3_000 })).toPass()
    await expect(plan).toHaveAttribute('data-species', 'walnut')
    await expect(() =>
      page.locator('#planner').getByRole('radio', { name: 'Herringbone' }).check({ timeout: 3_000 }),
    ).toPass()
    await expect(plan).toHaveAttribute('data-format', 'herringbone')
    await expect(page.locator('.preadout')).toContainText('+15%')

    await scrollTrack(0.99)
    await expect(page.locator('.pstage--on')).toContainText('Trimmed', { timeout: 15_000 })
    await expect(plan).toHaveAttribute('data-laid', await plan.getAttribute('data-rows'))
    await page.waitForTimeout(700)
    await page.screenshot({ path: `${SHOTS}/${test.info().project.name}-planner.png` })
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
