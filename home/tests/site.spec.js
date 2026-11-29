import { test, expect } from '@playwright/test'
import fs from 'node:fs'

const SHOTS = 'test-results/screens'

/** Scroll the whole page with the wheel (Lenis owns scrolling), so every scroll-driven effect runs. */
async function scrollThrough(page) {
  const height = await page.evaluate(() => document.documentElement.scrollHeight)
  const step = await page.evaluate(() => Math.round(window.innerHeight * 0.7))
  for (let y = 0; y <= height; y += step) {
    // Mobile WebKit has no wheel events; touch scrolling isn't smoothed by Lenis, so scrollTo works there.
    await page.mouse.wheel(0, step).catch(() => page.evaluate((v) => window.scrollTo(0, v), y + step))
    await page.waitForTimeout(120)
  }
  await page.waitForTimeout(1500)
}

const isTouchSize = (name) => name.endsWith('-mobile') || name.endsWith('-tablet')

test.describe('Top Tier Websites home page', () => {
  test.beforeEach(async ({ page }) => {
    // The project form opens the visitor's mail app; tests check the success state without that.
    await page.addInitScript(() => {
      window.__TTW_NO_MAILTO = true
    })
  })

  test('loads cleanly with no errors', async ({ page }) => {
    const errors = []
    page.on('pageerror', (e) => errors.push(e.message))
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))

    await page.goto('./', { waitUntil: 'load' })
    await expect(page).toHaveTitle(/Top Tier Websites/)
    await expect(page.getByRole('heading', { level: 1 })).toContainText('the obvious call')
    await expect(page.locator('.hero').getByRole('link', { name: /start a project/i })).toBeVisible()
    await expect(page.getByRole('img', { name: 'Top Tier' }).first()).toBeVisible()
    await page.waitForTimeout(2200)
    fs.mkdirSync(SHOTS, { recursive: true })
    await page.screenshot({ path: `${SHOTS}/${test.info().project.name}-fold.png` })
    expect(errors, errors.join('\n')).toEqual([])
  })

  test('every section renders, nothing overflows, every heading is revealed', async ({ page }) => {
    await page.goto('./', { waitUntil: 'load' })
    await scrollThrough(page)

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    expect(overflow, 'page is wider than the viewport').toBeLessThanOrEqual(1)

    for (const id of ['top', 'services', 'work', 'process', 'studio', 'faq', 'contact']) {
      await expect(page.locator(`#${id}`)).toBeAttached()
    }

    const stuck = await page.evaluate(() =>
      [...document.querySelectorAll('.mask-line__inner')]
        .filter((el) => Math.abs(new DOMMatrixReadOnly(getComputedStyle(el).transform).m42) > 2)
        .map((el) => el.textContent),
    )
    expect(stuck, `headings still hidden: ${stuck.join(', ')}`).toEqual([])

    const hidden = await page.evaluate(() => [...document.querySelectorAll('.reveal')].filter((el) => !el.classList.contains('is-in')).length)
    expect(hidden, 'content blocks never revealed').toBe(0)

    // The founders appear as their block characters (animated, or the still where WebGL is missing).
    for (const c of await page.locator('.character').all()) await expect(c).toHaveAttribute('data-ready', /^(true|fallback)$/, { timeout: 12000 })

    await page.evaluate(() => window.scrollTo(0, 0))
    await page.waitForTimeout(600)
    await page.screenshot({ path: `${SHOTS}/${test.info().project.name}-full.png`, fullPage: true })
  })

  test('the hero 3D object renders, with a still fallback', async ({ page }) => {
    const errors = []
    page.on('pageerror', (e) => errors.push(e.message))
    await page.goto('./', { waitUntil: 'load' })
    const obj = page.locator('.hero__object')
    // The still render is wired as the fallback (shown until three.js is live, or instead of it).
    await expect(obj).toHaveAttribute('style', /hero-object\.png/)
    // three.js loads after hydration; engines without WebGL keep the still render.
    await expect(obj).toHaveAttribute('data-ready', /^(true|fallback)$/, { timeout: 15000 })
    const ready = await obj.getAttribute('data-ready')
    test.info().annotations.push({ type: 'hero-object', description: ready })
    if (ready === 'true') {
      const canvas = obj.locator('canvas')
      await expect(canvas).toHaveCount(1)
      const box = await canvas.boundingBox()
      expect(box.width).toBeGreaterThan(200)
      expect(box.height).toBeGreaterThan(200)
    }
    expect(errors, errors.join('\n')).toEqual([])
    // The concept sites are still linked from the Work section.
    await expect(page.locator('#work a[href="/snow/"]').first()).toBeAttached()
  })

  test('“Ask about search” pre-selects that need in the project form', async ({ page }) => {
    await page.goto('./', { waitUntil: 'load' })
    const ask = page.getByRole('link', { name: /ask about search/i })
    await ask.scrollIntoViewIfNeeded()
    await ask.click()
    await expect(page.locator('#contact')).toBeInViewport({ ratio: 0.1 })
    await expect(page.getByRole('checkbox', { name: 'SEO + AI search' })).toBeChecked()
  })

  test('project form validates, then shows the hand-off state', async ({ page }) => {
    await page.goto('./#contact', { waitUntil: 'load' })
    const form = page.locator('form.form')
    await form.scrollIntoViewIfNeeded()
    await page.getByRole('button', { name: /send my project brief/i }).click()
    await expect(page.locator('.field__error')).toHaveCount(3)
    await expect(page.locator('#name')).toBeFocused()

    await page.locator('#name').fill('Alex Morgan')
    await page.locator('#business').fill('Morgan Electric')
    await page.locator('#email').fill('alex@example')
    await page.locator('#email').blur()
    await expect(page.locator('#email-error')).toContainText('doesn’t look complete')
    await page.locator('#email').fill('alex@example.com')
    await page.locator('#phone').fill('604 555')
    await page.locator('#phone').blur()
    await expect(page.locator('#phone-error')).toBeVisible()
    await page.locator('#phone').fill('604-555-0123')
    await page.locator('#type').selectOption('Trades or home services')
    await page.getByRole('checkbox', { name: 'New website' }).check()
    await page.getByRole('checkbox', { name: 'AI automations' }).check()
    await expect(page.locator('.chip--on')).toHaveCount(2)
    await page.locator('#message').fill('Two vans, Burnaby and Coquitlam. Our site is from 2016.')
    await expect(page.locator('.field__error')).toHaveCount(0)

    await page.getByRole('button', { name: /send my project brief/i }).click()
    await expect(page.getByRole('status')).toContainText('Almost there')
    await expect(page.getByRole('status')).toContainText('hello@toptierwebsites.ca')
  })

  test('FAQ accordion opens and closes', async ({ page }) => {
    await page.goto('./#faq', { waitUntil: 'load' })
    const q = page.getByRole('button', { name: 'What is AI-search optimization?' })
    await q.scrollIntoViewIfNeeded()
    await expect(q).toHaveAttribute('aria-expanded', 'false')
    await q.click()
    await expect(q).toHaveAttribute('aria-expanded', 'true')
    await expect(page.getByText(/More people now ask ChatGPT, Perplexity/)).toBeVisible()
    await q.click()
    await expect(q).toHaveAttribute('aria-expanded', 'false')
  })

  test('menu opens, navigates and closes at this window size', async ({ page }) => {
    await page.goto('./', { waitUntil: 'load' })
    const toggle = page.getByRole('button', { name: 'Menu' })
    await expect(toggle).toBeVisible()
    await toggle.click()
    const menu = page.getByRole('dialog', { name: 'Site menu' })
    await expect(menu).toBeVisible()
    await page.waitForTimeout(900)
    if (isTouchSize(test.info().project.name)) await page.screenshot({ path: `${SHOTS}/${test.info().project.name}-menu.png` })
    await menu.getByRole('link', { name: 'Process' }).click()
    await expect(menu).toBeHidden()
    await expect(page.locator('#process')).toBeInViewport({ ratio: 0.05 })

    // Escape closes it too, and focus returns to the toggle.
    await page.getByRole('button', { name: 'Menu' }).click()
    await expect(page.getByRole('dialog', { name: 'Site menu' })).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(page.getByRole('dialog', { name: 'Site menu' })).toBeHidden()
    await expect(page.getByRole('button', { name: 'Menu' })).toBeFocused()
  })

  test('hero pixel blocks stay inside the green band and never cover the logo', async ({ browser }) => {
    // Short, wide windows make the band shorter than the pixel field; it must clip, not spill up.
    for (const viewport of [
      { width: 1600, height: 700 },
      { width: 1280, height: 600 },
    ]) {
      const page = await browser.newPage({ viewport })
      await page.goto('/')
      const r = await page.evaluate(() => {
        const logo = document.querySelector('.hero__logo').getBoundingClientRect()
        const band = document.querySelector('.hero__band').getBoundingClientRect()
        const field = document.querySelector('.hero__pixels--l').getBoundingClientRect()
        const y = logo.top + logo.height / 2
        const covered = [logo.left + 4, logo.left + logo.width / 2, logo.right - 4].some((x) =>
          document.elementsFromPoint(x, y).some((el) => el.closest('.hero__pixels')),
        )
        return { covered, fieldTop: field.top, bandTop: band.top }
      })
      expect(r.covered).toBe(false)
      expect(r.fieldTop).toBeGreaterThanOrEqual(r.bandTop - 0.5)
      await page.close()
    }
  })

  test('when autoplay is refused, concept previews fall back to still images (no play buttons)', async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } })
    await ctx.addInitScript(() => {
      HTMLMediaElement.prototype.play = () => Promise.reject(new DOMException('blocked', 'NotAllowedError'))
    })
    const page = await ctx.newPage()
    await page.goto('./#work', { waitUntil: 'load' })
    await page.locator('#work').scrollIntoViewIfNeeded()
    await page.waitForTimeout(600)
    const first = page.locator('#work .case').first()
    await first.scrollIntoViewIfNeeded()
    await expect(first.locator('video')).toHaveCount(0)
    await expect(first.locator('img.case__video')).toBeVisible()
    await ctx.close()
  })

  test('with reduced motion there are no <video> elements at all', async ({ browser }) => {
    const ctx = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 1280, height: 800 } })
    const page = await ctx.newPage()
    await page.goto('./', { waitUntil: 'load' })
    await page.waitForTimeout(500)
    await expect(page.locator('video')).toHaveCount(0)
    await expect(page.locator('img.case__video').first()).toBeAttached()
    await ctx.close()
  })

  test('with reduced motion every beat and block is shown, nothing waits on scroll', async ({ browser }) => {
    const ctx = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 1280, height: 800 } })
    const page = await ctx.newPage()
    await page.goto('./', { waitUntil: 'load' })
    await page.waitForTimeout(500)
    const beats = page.locator('.system__beat')
    await expect(beats).toHaveCount(3)
    for (const b of await beats.all()) await expect(b).toHaveCSS('opacity', '1')
    const height = await page.evaluate(() => document.querySelector('.system').getBoundingClientRect().height)
    expect(height, 'system section should not be a long scroll track').toBeLessThan(2600)
    await ctx.close()
  })
})
