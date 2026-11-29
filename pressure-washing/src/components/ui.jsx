import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Phone } from 'lucide-react'
import { EASE } from '../lib'
import { BUSINESS } from '../config'

/*
 * Brand mark: a wand firing a fan of water down onto the ground. Left of the fan's edge the strip is
 * clean (white); right of it, still dirty. One clean pass, in a rounded tile.
 */
export function Mark({ tone = 'dark', size = 34 }) {
  const onDark = tone === 'light'
  const id = onDark ? 'pwmark-d' : 'pwmark-l'
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden="true" className="mark">
      <clipPath id={id}>
        <rect x="2" y="2" width="44" height="44" rx="12" />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <rect width="48" height="48" fill={onDark ? '#16333B' : '#0E171B'} />
        <path d="M0 33H35.5V48H0Z" fill="#FFFFFF" />
        <path d="M35.5 33H48V48H35.5Z" fill={onDark ? '#5E6A4A' : '#55603F'} />
        <path d="M24 10.5 12.5 33H35.5Z" fill="#12B5D6" />
        <path d="M24 11.5 46 1" stroke="#FFFFFF" strokeWidth="3.6" strokeLinecap="round" />
      </g>
    </svg>
  )
}

export function Logo({ tone = 'dark' }) {
  return (
    <span className={`logo logo--${tone}`}>
      <Mark tone={tone} />
      <span className="logo__word">
        <span className="logo__strong">Pressure Washing</span>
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
 * An IntersectionObserver alone can miss an element that a fast, scripted or flung scroll jumps over
 * (seen in Firefox under Lenis), so a passive scroll check backs it up. Both detach once revealed.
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
