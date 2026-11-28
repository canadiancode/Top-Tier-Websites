import { useRef } from 'react'
import { useSeen } from '../lib'

/**
 * Fade-up for supporting content. Visible by default in the prerendered HTML; the hidden
 * starting state only applies once JS has loaded (html.js), so no-JS readers see everything.
 */
export function Reveal({ as: Tag = 'div', className = '', delay = 0, children, ...rest }) {
  const ref = useRef(null)
  const seen = useSeen(ref)
  return (
    <Tag ref={ref} className={`reveal ${seen ? 'is-in' : ''} ${className}`} style={{ '--d': `${delay}s` }} {...rest}>
      {children}
    </Tag>
  )
}

/** Heading whose lines rise out of a mask when it enters the viewport. */
export function MaskHeading({ as: Tag = 'h2', lines, className = '', id, delay = 0 }) {
  const ref = useRef(null)
  const seen = useSeen(ref, '0px 0px -8% 0px')
  return (
    <Tag ref={ref} id={id} className={`mask-heading ${seen ? 'is-in' : ''} ${className}`}>
      {lines.map((line, i) => (
        <span className="mask-line" key={i}>
          <span className="mask-line__inner" style={{ '--d': `${delay + i * 0.08}s` }}>
            {line}
          </span>
          {i < lines.length - 1 ? ' ' : null}
        </span>
      ))}
    </Tag>
  )
}
