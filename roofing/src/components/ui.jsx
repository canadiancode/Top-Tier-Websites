import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Phone } from 'lucide-react'
import { EASE } from '../lib'
import { BUSINESS } from '../config'

/* Mark geometry (48 × 48): a slate tile with a gable roof, the copper underlayment layer beneath it, and three courses of lap siding. */
export const MARK = {
  roof: 'M24 7.5 43 25.5H36.4L24 13.8 11.6 25.5H5Z',
  layer: 'M24 17.2 35.6 28.2H30.2L24 22.4 17.8 28.2H12.4Z',
  siding: ['M14 32.5H34', 'M14 36.75H34', 'M14 41H34'],
}

/** Brand mark: gable roof over a copper underlayment course and lap siding (the trade's layers, in one glyph). */
export function Mark({ tone = 'dark', size = 34 }) {
  const onDark = tone === 'light'
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden="true" className="mark">
      <rect width="48" height="48" rx="11" fill={onDark ? '#262D35' : '#171C22'} />
      <path d={MARK.roof} fill="#FFFFFF" />
      <path d={MARK.layer} fill={onDark ? '#EF9F6B' : '#D9773F'} />
      <g stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="2.25" strokeLinecap="round">
        {MARK.siding.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
    </svg>
  )
}

export function Logo({ tone = 'dark' }) {
  return (
    <span className={`logo logo--${tone}`}>
      <Mark tone={tone} />
      <span className="logo__word">
        <span className="logo__strong">Roofing &amp; Siding</span>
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
 * True once the element has entered the viewport, or has already been scrolled past.
 * IntersectionObserver alone can miss an element during a fast fling (it only reports the latest state),
 * so a passive scroll check backs it up; both detach as soon as the element is revealed.
 */
function useRevealed(ref, edge = 0.92) {
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (shown || !el) return
    const check = () => el.getBoundingClientRect().top < window.innerHeight * edge && setShown(true)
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
  const shown = useRevealed(ref, 0.92)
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
