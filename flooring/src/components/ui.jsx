import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Phone } from 'lucide-react'
import { EASE } from '../lib'
import { BUSINESS } from '../config'

/**
 * Brand mark: three rows of planks with staggered end joints, the way a floor is laid.
 * One plank in the middle row carries the accent. Same geometry as public/logo-mark.svg.
 */
export function Mark({ tone = 'dark', size = 34 }) {
  const onDark = tone === 'light'
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden="true" className="mark">
      <rect width="48" height="48" rx="12" fill={onDark ? '#2E261F' : '#1D1814'} />
      <g fill="#E6CFAC">
        <rect x="9" y="12" width="19" height="6.5" rx="1.6" />
        <rect x="30" y="12" width="9" height="6.5" rx="1.6" />
        <rect x="9" y="29.5" width="25" height="6.5" rx="1.6" />
        <rect x="36" y="29.5" width="3" height="6.5" rx="1.2" />
      </g>
      <rect x="9" y="20.75" width="8" height="6.5" rx="1.6" fill="#E6CFAC" />
      <rect x="19" y="20.75" width="20" height="6.5" rx="1.6" fill={onDark ? '#A9ABF2' : '#8F92EC'} />
    </svg>
  )
}

export function Logo({ tone = 'dark' }) {
  return (
    <span className={`logo logo--${tone}`}>
      <Mark tone={tone} />
      <span className="logo__word">
        <span className="logo__strong">Flooring</span>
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
 * IntersectionObserver only reports the latest state, so a fast fling (or Lenis catching up)
 * can skip an element entirely; a passive scroll check backs it up. Both detach once revealed.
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
    window.addEventListener('resize', check, { passive: true })
    return () => {
      io.disconnect()
      window.removeEventListener('scroll', check)
      window.removeEventListener('resize', check)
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
