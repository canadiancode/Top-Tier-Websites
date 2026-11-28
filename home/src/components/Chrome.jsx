import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { STUDIO, bookingHref } from '../config'
import { EASE, useSmoothScroll } from '../lib'
import { Logo, PixelIcon } from './Pixel'

export const NAV = [
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Process', href: '#process' },
  { label: 'Studio', href: '#studio' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Start a project', href: '#contact' },
]

/** Fixed top-right tabs plus the full-screen menu. */
export default function Chrome() {
  const [open, setOpen] = useState(false)
  const [past, setPast] = useState(false)
  const [under, setUnder] = useState({ cta: 'orange', menu: 'green' })
  const bar = useRef(null)
  const { lenisRef } = useSmoothScroll()
  const menuBtn = useRef(null)

  useEffect(() => {
    const hero = document.getElementById('top')
    if (!hero) return
    const io = new IntersectionObserver(([e]) => setPast(!e.isIntersecting), { rootMargin: '-120px 0px 0px 0px' })
    io.observe(hero)
    return () => io.disconnect()
  }, [])

  // Read the colour actually painted under each tab (skyline cells included) so a tab never
  // vanishes into a same-coloured field.
  useEffect(() => {
    const PALETTE = { paper: [243, 238, 228], fog: [228, 222, 209], green: [11, 79, 58], orange: [255, 91, 26], black: [16, 17, 14] }
    const nearest = (rgb) => {
      let best = 'paper'
      let d = Infinity
      for (const [name, c] of Object.entries(PALETTE)) {
        const dd = (c[0] - rgb[0]) ** 2 + (c[1] - rgb[1]) ** 2 + (c[2] - rgb[2]) ** 2
        if (dd < d) [d, best] = [dd, name]
      }
      return best === 'fog' ? 'paper' : best
    }
    const colourAt = (x, y) => {
      for (const hit of document.elementsFromPoint(x, y)) {
        if (bar.current.contains(hit)) continue
        const cs = getComputedStyle(hit)
        const m = cs.backgroundColor.match(/[\d.]+/g)
        if (!m || (m.length > 3 && +m[3] < 0.5) || +cs.opacity < 0.5) continue
        return nearest(m.map(Number))
      }
      return 'paper'
    }
    // Every colour painted anywhere under a tab (pixel skylines make the ground uneven).
    const coloursUnder = (el) => {
      const r = el.getBoundingClientRect()
      const out = new Set()
      for (const fx of [0.04, 0.3, 0.6, 0.96]) for (const fy of [0.15, 0.85]) out.add(colourAt(r.left + r.width * fx, r.top + r.height * fy))
      return out
    }
    const pick = (prefs, under) => prefs.find((t) => !under.has(t)) || prefs[0]
    let raf = 0
    const read = () => {
      raf = 0
      const [cta, menu] = bar.current ? bar.current.children : []
      if (!cta || !menu) return
      const ctaTone = pick(['orange', 'black', 'green'], coloursUnder(cta))
      const menuTone = pick(['green', 'black', 'orange'].filter((t) => t !== ctaTone), coloursUnder(menu))
      const next = { cta: ctaTone, menu: menuTone }
      setUnder((prev) => (prev.cta === next.cta && prev.menu === next.menu ? prev : next))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(read)
    }
    read()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  useEffect(() => {
    const lenis = lenisRef?.current
    if (open) {
      lenis?.stop()
      document.documentElement.classList.add('menu-open')
    } else {
      lenis?.start()
      document.documentElement.classList.remove('menu-open')
    }
    const onKey = (e) => {
      if (e.key === 'Escape' && open) {
        setOpen(false)
        menuBtn.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, lenisRef])

  return (
    <>
      <a className="skip-link" href="#contact">
        Skip to the project form
      </a>
      <div ref={bar} className={`chrome ${past ? 'chrome--past' : ''} ${open ? 'chrome--open' : ''}`} data-under={`${under.cta} ${under.menu}`}>
        <a href="#contact" className={`tab tab--sm chrome__cta tab--${under.cta}`} tabIndex={open ? -1 : undefined}>
          <span className="tab__label">Start a project</span>
          <span className="tab__icon">
            <PixelIcon name="arrow" size={12} />
          </span>
        </a>
        <button
          ref={menuBtn}
          type="button"
          className={`tab tab--sm chrome__menu ${open ? 'tab--black' : `tab--${under.menu}`}`}
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="tab__label">{open ? 'Close' : 'Menu'}</span>
          <span className={`burger ${open ? 'burger--x' : ''}`} aria-hidden="true">
            <i />
            <i />
          </span>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="site-menu"
            className="menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.65, ease: EASE }}
          >
            <div className="menu__top">
              <a href="#top" onClick={() => setOpen(false)} aria-label="Top Tier Websites, back to top">
                <Logo />
              </a>
            </div>
            <nav className="menu__grid" aria-label="Menu">
              {NAV.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  className={`menu__tab ${l.href === '#contact' ? 'menu__tab--cta' : ''}`}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, ease: EASE, delay: 0.12 + i * 0.05 }}
                  autoFocus={i === 0}
                >
                  <span>{l.label}</span>
                  <PixelIcon name="arrow" size={18} />
                </motion.a>
              ))}
            </nav>
            <motion.div className="menu__foot" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45, duration: 0.6 }}>
              <div>
                <p className="label">Email</p>
                <a href={`mailto:${STUDIO.email}`}>{STUDIO.email}</a>
              </div>
              <div>
                <p className="label">Phone</p>
                <a href={STUDIO.phoneHref}>{STUDIO.phoneDisplay}</a>
              </div>
              <div>
                <p className="label">Talk first</p>
                <a href={bookingHref()} onClick={() => setOpen(false)}>
                  Book a call
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
