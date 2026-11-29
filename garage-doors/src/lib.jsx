import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'

export const EASE = [0.16, 1, 0.3, 1]

/* ---------- Smooth scroll ---------- */
const ScrollCtx = createContext({ scrollTo: () => {} })

export function SmoothScroll({ children }) {
  const lenisRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 4) })
    lenisRef.current = lenis
    let id
    const raf = (time) => {
      lenis.raf(time)
      id = requestAnimationFrame(raf)
    }
    id = requestAnimationFrame(raf)
    return () => {
      cancelAnimationFrame(id)
      lenis.destroy()
    }
  }, [])

  const scrollTo = useCallback((target) => {
    const el = typeof target === 'string' ? document.querySelector(target) : target
    if (!el) return
    if (lenisRef.current) lenisRef.current.scrollTo(el, { offset: -24 })
    else el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  // Route every in-page anchor through the smooth scroller.
  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]')
      if (!a) return
      const hash = a.getAttribute('href')
      if (hash.length < 2) return
      const el = document.querySelector(hash)
      if (!el) return
      e.preventDefault()
      scrollTo(el)
      history.replaceState(null, '', hash)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [scrollTo])

  return <ScrollCtx.Provider value={{ scrollTo }}>{children}</ScrollCtx.Provider>
}

export const useSmoothScroll = () => useContext(ScrollCtx)

/* ---------- Reveal trigger ----------
   IntersectionObserver plus a passive scroll check. Fast scripted or smooth scrolling can jump an element
   straight past the observer's threshold (seen in Firefox under Lenis), so the scroll check is the backstop.
   Both stop as soon as the element has been revealed once. */
export function useRevealOnce(ref, bottomInset = 0.1) {
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || shown) return
    let raf = 0
    const check = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight || document.documentElement.clientHeight
      // Anything at or above the reveal line (including elements already scrolled past) counts as seen.
      if (r.top < vh * (1 - bottomInset)) setShown(true)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check)
    }
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setShown(true), {
      rootMargin: `0px 0px -${Math.round(bottomInset * 100)}% 0px`,
    })
    io.observe(el)
    window.addEventListener('scroll', onScroll, { passive: true })
    check()
    return () => {
      io.disconnect()
      window.removeEventListener('scroll', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [ref, bottomInset, shown])
  return shown
}

/* ---------- Quote prefill ---------- */
const QuoteCtx = createContext(null)

export function QuoteProvider({ children }) {
  const [prefill, setPrefill] = useState({})
  return <QuoteCtx.Provider value={{ prefill, setPrefill }}>{children}</QuoteCtx.Provider>
}

export const useQuote = () => useContext(QuoteCtx)

/* ---------- Lazy, viewport-aware background video ----------
 * Plays muted and inline once it scrolls near. When the visitor prefers reduced motion, or the browser
 * refuses autoplay (iOS Low Power Mode, data saver), the poster is shown as a plain image instead of a
 * paused <video>, so phones never draw a native play button over the artwork. */
export function BgVideo({ media, className = '', eager = false, label }) {
  const ref = useRef(null)
  const [load, setLoad] = useState(eager)
  const [still, setStill] = useState(false)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setStill(true)
  }, [])

  useEffect(() => {
    const el = ref.current
    if (!el || still) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLoad(true)
          el.play?.()?.catch((err) => {
            if (err?.name === 'NotAllowedError') setStill(true)
          })
        } else {
          el.pause?.()
        }
      },
      { rootMargin: '300px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [still])

  if (still) {
    return (
      <img
        className={className}
        src={media.poster}
        alt={label || ''}
        aria-hidden={label ? undefined : true}
        decoding="async"
      />
    )
  }

  return (
    <video
      ref={ref}
      className={className}
      poster={media.poster}
      muted
      loop
      playsInline
      autoPlay
      preload={eager ? 'auto' : 'none'}
      aria-hidden={label ? undefined : true}
      aria-label={label}
    >
      {load && <source src={media.src} type="video/mp4" />}
    </video>
  )
}
