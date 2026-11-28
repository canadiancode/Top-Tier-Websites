import { useState } from 'react'
import { FAQS, REVIEWS } from '../content'
import { PixelIcon } from './Pixel'
import { MaskHeading, Reveal } from './Reveal'

export function Reviews() {
  // Hidden until real, attributable reviews are added to content.js.
  if (!REVIEWS.length) return null
  return (
    <section className="reviews" aria-labelledby="reviews-title">
      <div className="container">
        <MaskHeading id="reviews-title" className="h2" lines={['In their words.']} />
        <ul className="reviews__list">
          {REVIEWS.map((r) => (
            <Reveal as="li" className="review cut cut--tr" key={r.name + r.business}>
              <blockquote>
                <p>“{r.quote}”</p>
              </blockquote>
              <p className="review__by">
                {r.name}, {r.url ? <a href={r.url}>{r.business}</a> : r.business}
              </p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section className="faq" id="faq" aria-labelledby="faq-title" data-tone="paper">
      <div className="container faq__grid">
        <div className="faq__head">
          <MaskHeading id="faq-title" className="h2" lines={['Straight', 'answers.']} />
        </div>
        <div className="faq__list">
          {FAQS.map((f, i) => {
            const isOpen = open === i
            return (
              <div className={`qa ${isOpen ? 'qa--open' : ''}`} key={f.q}>
                <h3 className="qa__q">
                  <button type="button" aria-expanded={isOpen} aria-controls={`qa-${i}`} id={`qa-btn-${i}`} onClick={() => setOpen(isOpen ? -1 : i)}>
                    <span>{f.q}</span>
                    <PixelIcon name="plus" size={14} />
                  </button>
                </h3>
                <div className="qa__a" id={`qa-${i}`} role="region" aria-labelledby={`qa-btn-${i}`}>
                  <div className="qa__inner">
                    <p>{f.a}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
