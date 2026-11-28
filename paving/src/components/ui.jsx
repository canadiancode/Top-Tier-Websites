import { motion } from 'framer-motion'
import { ArrowUpRight, Phone } from 'lucide-react'
import { EASE } from '../lib'
import { BUSINESS } from '../config'

/**
 * Brand mark: a rounded tile of fresh asphalt with a yellow lane dash, cut away
 * along the bottom to show the binder, crushed base and native soil beneath it.
 */
export function Mark({ tone = 'dark', size = 34 }) {
  const onDark = tone === 'light'
  const id = onDark ? 'mark-clip-d' : 'mark-clip-l'
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden="true" className="mark">
      <clipPath id={id}>
        <rect width="48" height="48" rx="11" />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <rect width="48" height="48" fill="#17181B" />
        <rect x="6" y="14" width="13" height="4" rx="1" fill="#F4B400" />
        <rect x="25" y="14" width="13" height="4" rx="1" fill="#F4B400" />
        <rect x="44" y="14" width="13" height="4" rx="1" fill="#F4B400" />
        <rect y="27" width="48" height="5" fill="#45464B" />
        <rect y="32" width="48" height="8" fill="#A39E94" />
        <rect y="40" width="48" height="8" fill="#6E5A49" />
        {onDark && <rect x="0.5" y="0.5" width="47" height="47" rx="10.5" fill="none" stroke="#FFFFFF" strokeOpacity="0.16" />}
      </g>
    </svg>
  )
}

export function Logo({ tone = 'dark' }) {
  return (
    <span className={`logo logo--${tone}`}>
      <Mark tone={tone} />
      <span className="logo__word">
        <span className="logo__strong">Asphalt &amp; Paving</span>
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
