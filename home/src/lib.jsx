import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { useMotionValueEvent, useScroll } from 'framer-motion'
import Lenis from 'lenis'

export const EASE = [0.16, 1, 0.3, 1]

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* ---------- Smooth scroll ---------- */
const ScrollCtx = createContext({ scrollTo: () => {}, lenis: null })

export function SmoothScroll({ children }) {
  const lenisRef = useRef(null)

  useEffect(() => {
    if (prefersReducedMotion()) return
    const lenis = new Lenis({ duration: 1.1, easing: (t) => 1 - Math.pow(1 - t, 4) })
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
      lenisRef.current = null
    }
  }, [])

  const scrollTo = useCallback((target) => {
    const el = typeof target === 'string' ? document.querySelector(target) : target
    if (!el) return
    if (lenisRef.current) lenisRef.current.scrollTo(el, { offset: 0 })
    else el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' })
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

  return <ScrollCtx.Provider value={{ scrollTo, lenisRef }}>{children}</ScrollCtx.Provider>
}

export const useSmoothScroll = () => useContext(ScrollCtx)

/**
 * Writes an element's scroll progress (0 → 1) into its `--p` CSS variable every frame.
 * Pixel fields and scrubbed text read `--p` in CSS, so one variable drives hundreds of cells
 * without React re-rendering. With reduced motion, `--p` is pinned to 1 (the finished state).
 */
export function useScrollVar(ref, offset = ['start end', 'end start'], { min = 0 } = {}) {
  const { scrollYProgress } = useScroll({ target: ref, offset })
  const reduced = useRef(false)
  useEffect(() => {
    reduced.current = prefersReducedMotion()
    const el = ref.current
    if (!el) return
    el.style.setProperty('--p', reduced.current ? '1' : Math.max(min, scrollYProgress.get()).toFixed(4))
  }, [ref, scrollYProgress, min])
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    if (reduced.current) return
    ref.current?.style.setProperty('--p', Math.max(min, v).toFixed(4))
  })
  return scrollYProgress
}

/** True once the element has been on screen (for one-shot entrances). */
export function useSeen(ref, margin = '0px 0px -12% 0px') {
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true)
          io.disconnect()
        }
      },
      { rootMargin: margin },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [ref, margin])
  return seen
}

/* ---------- Lazy, viewport-aware video ---------- */
/**
 * Loads its source only near the viewport and plays only while visible. When motion is reduced,
 * or the browser refuses autoplay (iOS Low Power Mode), it renders the poster as a plain image
 * instead: a paused <video poster> would get the browser's play-button overlay on top.
 */
export function LazyVideo({ src, poster, className = '', label }) {
  const ref = useRef(null)
  const [load, setLoad] = useState(false)
  const [still, setStill] = useState(false)

  useEffect(() => {
    if (prefersReducedMotion()) setStill(true)
  }, [])

  useEffect(() => {
    const el = ref.current
    if (!el || still) return
    const play = () =>
      el.play?.()?.catch((err) => {
        if (err?.name === 'NotAllowedError') setStill(true)
      })
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLoad(true)
          play()
        } else el.pause?.()
      },
      { rootMargin: '200px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [still])

  useEffect(() => {
    const el = ref.current
    if (!load || still || !el) return
    el.load?.()
    el.play?.()?.catch((err) => {
      if (err?.name === 'NotAllowedError') setStill(true)
    })
  }, [load, still])

  if (still) return <img className={className} src={poster} alt={label || ''} aria-hidden={label ? undefined : true} decoding="async" />

  return (
    <video ref={ref} className={className} poster={poster} muted loop playsInline autoPlay preload="none" aria-label={label} aria-hidden={label ? undefined : true}>
      {load && <source src={src} type="video/mp4" />}
    </video>
  )
}
