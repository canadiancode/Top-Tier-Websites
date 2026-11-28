import { motion } from 'framer-motion'
import { ArrowUpRight, Phone } from 'lucide-react'
import { EASE } from '../lib'
import { BUSINESS } from '../config'

const HEX = 'M21.23 3.60Q24.00 2.00 26.77 3.60L40.28 11.40Q43.05 13.00 43.05 16.20L43.05 31.80Q43.05 35.00 40.28 36.60L26.77 44.40Q24.00 46.00 21.23 44.40L7.72 36.60Q4.95 35.00 4.95 31.80L4.95 16.20Q4.95 13.00 7.72 11.40Z'

/** Brand mark: a snow-crystal hexagon with one plow-blade sweep (snowpack, blade edge, cleared pavement). */
export function Mark({ tone = 'dark', size = 34 }) {
  const onDark = tone === 'light'
  const id = onDark ? 'mark-clip-d' : 'mark-clip-l'
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden="true" className="mark">
      <clipPath id={id}>
        <path d={HEX} />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <rect width="48" height="48" fill={onDark ? '#1B3556' : '#0A1A2E'} />
        <path d="M0 0H48V13.5L0 30.5Z" fill="#FFFFFF" />
        <path d="M0 30.5 48 13.5V19.5L0 36.5Z" fill={onDark ? '#3D86F5' : '#1F6FEB'} />
        {!onDark && <path d={HEX} fill="none" stroke="#0A1A2E" strokeWidth="5" />}
      </g>
    </svg>
  )
}

export function Logo({ tone = 'dark' }) {
  return (
    <span className={`logo logo--${tone}`}>
      <Mark tone={tone} />
      <span className="logo__word">
        <span className="logo__strong">Snow Removal</span>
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
