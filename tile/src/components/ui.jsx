import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Phone } from 'lucide-react'
import { EASE } from '../lib'
import { BUSINESS } from '../config'

/*
 * Mark geometry (48 × 48): the trade in section. Two tiles with a grout joint sit on a combed
 * setting bed, over a glaze-coloured membrane and a solid substrate.
 */
export const MARK = {
  tiles: [
    [9, 10.5, 14, 8],
    [25, 10.5, 14, 8],
  ],
  ridges: Array.from({ length: 6 }, (_, i) => [+(9 + i * 5.36).toFixed(2), 20.6, 3.2, 3.6]),
  membrane: [9, 26, 30, 2.6],
  substrate: [9, 30.4, 30, 7.6],
}

export const MARK_COLORS = {
  dark: { tile: '#151C1A', face: '#FFFFFF', bed: '#C9C0B1', membrane: '#0F7A70', substrate: '#5B6763' },
  light: { tile: '#24302D', face: '#FFFFFF', bed: '#C9C0B1', membrane: '#5CC4B5', substrate: '#6E7B77' },
}

/** Brand mark: a tile assembly in cross-section (tile, setting bed, membrane, substrate). */
export function Mark({ tone = 'dark', size = 34 }) {
  const c = MARK_COLORS[tone === 'light' ? 'light' : 'dark']
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden="true" className="mark">
      <rect width="48" height="48" rx="11" fill={c.tile} />
      {MARK.tiles.map(([x, y, w, h]) => (
        <rect key={x} x={x} y={y} width={w} height={h} rx="1.2" fill={c.face} />
      ))}
      {MARK.ridges.map(([x, y, w, h]) => (
        <rect key={x} x={x} y={y} width={w} height={h} rx="0.6" fill={c.bed} />
      ))}
      <rect x={MARK.membrane[0]} y={MARK.membrane[1]} width={MARK.membrane[2]} height={MARK.membrane[3]} rx="0.8" fill={c.membrane} />
      <rect x={MARK.substrate[0]} y={MARK.substrate[1]} width={MARK.substrate[2]} height={MARK.substrate[3]} rx="1.2" fill={c.substrate} />
    </svg>
  )
}

export function Logo({ tone = 'dark' }) {
  return (
    <span className={`logo logo--${tone}`}>
      <Mark tone={tone} />
      <span className="logo__word">
        <span className="logo__strong">Tile &amp; Stone</span>
        <span className="logo__light"> Company</span>
      </span>
    </span>
  )
}

export function Button({ href, onClick, children, variant = 'primary', icon = 'arrow', type, className = '', ...rest }) {
  const Icon = icon === 'phone' ? Phone : ArrowUpRight
  const content = (
    <>
      <span className="btn__label">{children}</span>
      <span className="btn__icon" aria-hidden="true">
        <Icon size={16} strokeWidth={1.75} />
      </span>
    </>
  )
  const cls = `btn btn--${variant} ${className}`
  if (href)
    return (
      <a href={href} className={cls} onClick={onClick} {...rest}>
        {content}
      </a>
    )
  return (
    <button type={type || 'button'} className={cls} onClick={onClick} {...rest}>
      {content}
    </button>
  )
}

export function CallLink({ className = '' }) {
  return (
    <a href={BUSINESS.phoneHref} className={`call-link ${className}`}>
      <Phone size={15} strokeWidth={1.75} aria-hidden="true" />
      {BUSINESS.phoneDisplay}
    </a>
  )
}

/**
 * True once the element has entered the viewport or has already been scrolled past.
 * IntersectionObserver only reports the latest state, so a fast scripted or flung scroll under Lenis
 * can jump straight over an element. A passive scroll check backs it up, and both detach once revealed.
 */
export function useRevealed(ref, edge = 0.92) {
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (shown || !el) return
    const check = () => {
      if (el.getBoundingClientRect().top < window.innerHeight * edge) setShown(true)
    }
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setShown(true), {
      rootMargin: `0px 0px -${Math.round((1 - edge) * 100)}% 0px`,
    })
    io.observe(el)
    check()
    window.addEventListener('scroll', check, { passive: true })
    return () => {
      io.disconnect()
      window.removeEventListener('scroll', check)
    }
  }, [ref, edge, shown])
  return shown
}

/** Heading whose lines rise out of a mask. The heading itself is observed, so clipped lines still trigger. */
export function MaskHeading({ as = 'h2', lines, className = '', delay = 0, id }) {
  const Tag = motion[as]
  const ref = useRef(null)
  const shown = useRevealed(ref, 0.9)
  return (
    <Tag
      ref={ref}
      className={className}
      id={id}
      initial="hidden"
      animate={shown ? 'show' : 'hidden'}
      variants={{ show: { transition: { staggerChildren: 0.09, delayChildren: delay } } }}
    >
      {lines.map((line, i) => (
        <span className="mask-line" key={i}>
          <motion.span
            className="mask-line__inner"
            variants={{
              hidden: { y: '105%' },
              show: { y: '0%', transition: { duration: 1.05, ease: EASE } },
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}

/** Soft fade-up for supporting content. */
export function Reveal({ children, delay = 0, y = 28, className = '', as = 'div' }) {
  const M = motion[as]
  const ref = useRef(null)
  const shown = useRevealed(ref, 0.94)
  return (
    <M
      ref={ref}
      className={className}
      initial="hidden"
      animate={shown ? 'show' : 'hidden'}
      variants={{
        hidden: { opacity: 0, y, filter: 'blur(6px)' },
        show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.9, ease: EASE, delay } },
      }}
    >
      {children}
    </M>
  )
}
