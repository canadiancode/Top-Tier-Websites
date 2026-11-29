import { useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Phone } from 'lucide-react'
import { EASE, useRevealOnce } from '../lib'
import { BUSINESS } from '../config'

/**
 * Brand mark: a door opening with three sectional panels, raised one panel high,
 * and a signal-red safety-eye beam across the threshold.
 */
export function Mark({ tone = 'dark', size = 34 }) {
  const onDark = tone === 'light'
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden="true" className="mark">
      <rect x="2" y="2" width="44" height="44" rx="11" fill={onDark ? '#262C32' : '#14181C'} />
      <rect x="10" y="9" width="28" height="5.5" rx="1.4" fill="#FFFFFF" />
      <rect x="10" y="16.5" width="28" height="5.5" rx="1.4" fill="#FFFFFF" />
      <rect x="10" y="24" width="28" height="5.5" rx="1.4" fill="#FFFFFF" opacity="0.62" />
      <rect x="8" y="36" width="32" height="3" rx="1.5" fill={onDark ? '#FF4F5E' : '#E0142F'} />
    </svg>
  )
}

export function Logo({ tone = 'dark' }) {
  return (
    <span className={`logo logo--${tone}`}>
      <Mark tone={tone} />
      <span className="logo__word">
        <span className="logo__strong">Garage Door &amp; Gate</span>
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

/** Heading whose lines rise out of a mask, like panels coming up out of the floor channel. */
export function MaskHeading({ as = 'h2', lines, className = '', delay = 0, id }) {
  const Tag = motion[as]
  const ref = useRef(null)
  const shown = useRevealOnce(ref, 0.1)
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
  const shown = useRevealOnce(ref, 0.08)
  return (
    <M
      ref={ref}
      className={className}
      initial={{ opacity: 0, y, filter: 'blur(6px)' }}
      animate={shown ? { opacity: 1, y: 0, filter: 'blur(0px)' } : { opacity: 0, y, filter: 'blur(6px)' }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </M>
  )
}
