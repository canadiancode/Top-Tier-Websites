import { motion } from 'framer-motion'
import { ArrowUpRight, Phone } from 'lucide-react'
import { EASE } from '../lib'
import { BUSINESS } from '../config'

/**
 * Brand mark: a breaker handle switched to ON. A graphite tile holds a pale breaker slot;
 * the violet handle (an arc-flash nod) sits in the upper (on) position above a faint seat line.
 */
export function Mark({ tone = 'dark', size = 34 }) {
  const onDark = tone === 'light'
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden="true" className="mark">
      <rect width="48" height="48" rx="12" fill={onDark ? '#2A2E35' : '#17191D'} />
      <rect x="15" y="7" width="18" height="34" rx="6" fill="#F3F1EC" />
      <rect x="19" y="11" width="10" height="14" rx="3" fill={onDark ? '#A78BFA' : '#6D28D9'} />
      <rect x="19" y="31" width="10" height="2.5" rx="1.25" fill="#17191D" opacity="0.28" />
    </svg>
  )
}

export function Logo({ tone = 'dark' }) {
  return (
    <span className={`logo logo--${tone}`}>
      <Mark tone={tone} />
      <span className="logo__word">
        <span className="logo__strong">Electrical</span>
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

/** Heading whose lines rise out of a mask. The heading itself is observed, so clipped lines still trigger. */
export function MaskHeading({ as = 'h2', lines, className = '', delay = 0, id }) {
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      id={id}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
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
  return (
    <M
      className={className}
      initial={{ opacity: 0, y, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </M>
  )
}
