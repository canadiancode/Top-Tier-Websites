import { useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { Check, MapPin, Plus, Quote } from 'lucide-react'
import { BUSINESS, MEDIA } from '../config'
import { CITIES, FAQS, PLANS, STANDARDS, TESTIMONIALS } from '../content'
import { BgVideo, EASE, useQuote, useSmoothScroll } from '../lib'
import { Button, MaskHeading, Reveal, useRevealed } from './ui'

/** Fade-up driven by the shared reveal hook (IntersectionObserver plus a scroll fallback). */
function Rise({ as = 'div', className, delay = 0, y = 40, x = 0, children, ...rest }) {
  const M = motion[as]
  const ref = useRef(null)
  const shown = useRevealed(ref, 0.94)
  return (
    <M
      ref={ref}
      className={className}
      initial={{ opacity: 0, y, x }}
      animate={shown ? { opacity: 1, y: 0, x: 0 } : { opacity: 0, y, x }}
      transition={{ duration: 0.9, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </M>
  )
}

/* ---------- Pricing approach ---------- */
export function Plans() {
  const { setPrefill } = useQuote()
  const { scrollTo } = useSmoothScroll()
  const choose = (supply) => (e) => {
    e.preventDefault()
    setPrefill((p) => ({ ...p, supply, _t: Date.now() }))
    scrollTo('#quote')
  }

  return (
    <section className="plans section" id="pricing" aria-labelledby="plans-title">
      <div className="container">
        <div className="plans__head">
          <MaskHeading className="h2" id="plans-title" lines={['Two ways to buy.', 'One fixed price.']} />
          <Reveal delay={0.15}>
            <p className="plans__intro">
              Every quote is itemized: demolition, prep, membrane, setting, grout and sealing on their own lines. Choose who
              supplies the tile; the standard of work doesn’t change.
            </p>
          </Reveal>
        </div>

        <div className="plans__grid">
          {PLANS.map((p, i) => (
            <Rise key={p.id} as="article" className={`plan ${p.featured ? 'plan--featured' : ''}`} delay={i * 0.12} y={60}>
              <div className="plan__core">
                <header className="plan__top">
                  <h3 className="plan__name">{p.name}</h3>
                  {p.featured && <span className="plan__badge">Fewest moving parts</span>}
                </header>
                <p className="plan__tagline">{p.tagline}</p>
                <p className="plan__summary">{p.summary}</p>
                <ul className="plan__features">
                  {p.features.map((f) => (
                    <li key={f}>
                      <span className="plan__check" aria-hidden="true">
                        <Check size={14} strokeWidth={2.25} />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Button href="#quote" onClick={choose(p.name)} variant={p.featured ? 'light' : 'primary'} className="plan__cta">
                  {p.cta}
                </Button>
              </div>
            </Rise>
          ))}
        </div>

        <Reveal className="plans__lines" delay={0.1}>
          <p className="plans__lines-title">What a quote lists</p>
          <ul>
            {['Demolition & disposal', 'Floor & wall prep', 'Membrane & flood test', 'Setting materials', 'Tile labour', 'Grout, silicone & sealer'].map(
              (l) => (
                <li key={l}>{l}</li>
              ),
            )}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------- Why us (video band) ---------- */
export function Standards() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-10%', '10%'])

  return (
    <section ref={ref} className="standards" aria-labelledby="standards-title">
      <motion.div className="standards__media" style={{ y }}>
        <BgVideo media={MEDIA.setting} className="standards__video" />
      </motion.div>
      <div className="standards__shade" aria-hidden="true" />
      <div className="container standards__inner">
        <MaskHeading className="h2 standards__title" id="standards-title" lines={['Why designers and', 'homeowners call us back.']} />
        <dl className="standards__list">
          {STANDARDS.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08} className="standard">
              <dt>{s.title}</dt>
              <dd>{s.body}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  )
}

/* ---------- Coverage ---------- */
export function Coverage() {
  return (
    <section className="coverage section" id="coverage" aria-labelledby="coverage-title">
      <div className="container">
        <div className="coverage__head">
          <MaskHeading className="h2" id="coverage-title" lines={['From the North Shore', 'to White Rock.']} />
          <Reveal delay={0.15}>
            <p className="coverage__intro">
              Crews run out of Richmond to homes, condos and commercial spaces across Metro Vancouver, year-round. Exterior
              stone and balcony work is booked April to October.
            </p>
          </Reveal>
        </div>

        <div className="coverage__grid">
          <ul className="coverage__cities">
            {CITIES.map((c, i) => (
              <Rise key={c} as="li" y={0} x={-16} delay={i * 0.035}>
                <span className="coverage__dot" aria-hidden="true" />
                {c}
              </Rise>
            ))}
          </ul>

          <Reveal className="coverage__map" delay={0.1}>
            <CoverageMap />
            <a className="coverage__office" href={BUSINESS.mapsUrl} target="_blank" rel="noreferrer">
              <span className="coverage__office-icon" aria-hidden="true">
                <MapPin size={18} strokeWidth={1.75} />
              </span>
              <span>
                <strong>Office &amp; sample room</strong>
                {BUSINESS.address.street}, {BUSINESS.address.city}, {BUSINESS.address.region} {BUSINESS.address.postal}
              </span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ---------- Service-area map: cities plotted from real coordinates ---------- */
const MAP_W = 640
const MAP_H = 500
const BOUNDS = { west: -123.3, east: -122.6, north: 49.37, south: 49.0 }
const project = ([lat, lon]) => [
  ((lon - BOUNDS.west) / (BOUNDS.east - BOUNDS.west)) * MAP_W,
  ((BOUNDS.north - lat) / (BOUNDS.north - BOUNDS.south)) * MAP_H,
]
const PX_PER_KM = MAP_W / ((BOUNDS.east - BOUNDS.west) * 111.32 * Math.cos((49.2 * Math.PI) / 180))
const OFFICE = [49.1925, -123.158]
const PLACES = [
  ['Vancouver', [49.2827, -123.1207], 'r'],
  ['Richmond', [49.1666, -123.1336], 'rb'],
  ['Burnaby', [49.2488, -122.9805], 'r'],
  ['New Westminster', [49.2057, -122.911], 'l'],
  ['North Vancouver', [49.32, -123.0724], 'r'],
  ['West Vancouver', [49.3286, -123.1602], 'l'],
  ['Coquitlam', [49.2838, -122.7932], 'r'],
  ['Port Coquitlam', [49.2628, -122.7811], 'rb'],
  ['Port Moody', [49.2849, -122.8678], 't'],
  ['Surrey', [49.1913, -122.849], 'r'],
  ['Delta', [49.0847, -123.0587], 'r'],
  ['White Rock', [49.0253, -122.8029], 'r'],
  ['Langley', [49.1044, -122.66], 'l'],
]
const LABEL = {
  r: { dx: 11, dy: 4, anchor: 'start' },
  l: { dx: -11, dy: 4, anchor: 'end' },
  t: { dx: 0, dy: -12, anchor: 'middle' },
  rb: { dx: 11, dy: 17, anchor: 'start' },
}

function CoverageMap() {
  const ref = useRef(null)
  const shown = useRevealed(ref, 0.94)
  const [ox, oy] = project(OFFICE)
  return (
    <svg
      ref={ref}
      className="cmap"
      viewBox={`0 0 ${MAP_W} ${MAP_H}`}
      role="img"
      aria-label="Service area map: 13 Lower Mainland cities around the Richmond office"
    >
      <defs>
        <pattern id="cmap-tile" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M40 0H0V40" fill="none" className="cmap__grid" />
          <path d="M20 0V40M0 20H40" fill="none" className="cmap__grid cmap__grid--fine" />
        </pattern>
      </defs>
      <rect width={MAP_W} height={MAP_H} fill="url(#cmap-tile)" />
      {[10, 20, 30].map((km, i) => (
        <motion.circle
          key={km}
          cx={ox}
          cy={oy}
          r={km * PX_PER_KM}
          className="cmap__ring"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={shown ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.85 }}
          transition={{ duration: 1.4, ease: EASE, delay: 0.2 + i * 0.2 }}
        />
      ))}
      {PLACES.map(([name, ll, pos], i) => {
        const [x, y] = project(ll)
        const l = LABEL[pos]
        return (
          <motion.g
            key={name}
            initial={{ opacity: 0, y: 8 }}
            animate={shown ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.6 + i * 0.05 }}
          >
            <rect x={x - 5} y={y - 5} width="10" height="10" rx="2" transform={`rotate(45 ${x} ${y})`} className="cmap__city" />
            <text x={x + l.dx} y={y + l.dy} textAnchor={l.anchor} className="cmap__label">
              {name}
            </text>
          </motion.g>
        )
      })}
      <text x={MAP_W - 18} y="30" textAnchor="end" className="cmap__km">
        Rings: 10, 20, 30 km from the office
      </text>
      <circle cx={ox} cy={oy} r="17" className="cmap__office-halo" />
      <rect x={ox - 8} y={oy - 8} width="16" height="16" rx="3" className="cmap__office" />
    </svg>
  )
}

/* ---------- Testimonials (SAMPLE content, see content.js) ---------- */
export function Testimonials() {
  const trackRef = useRef(null)
  return (
    <section className="voices section section--tone" aria-labelledby="voices-title">
      <div className="container voices__head">
        <MaskHeading className="h2" id="voices-title" lines={['Judged on the', 'grout lines.']} />
        <Reveal delay={0.15}>
          <p className="voices__intro">
            Tile is inspected up close, in raking morning light, for years. These are the details people notice.
          </p>
        </Reveal>
      </div>
      <div className="voices__viewport" ref={trackRef}>
        <motion.ul className="voices__track" drag="x" dragConstraints={trackRef} dragElastic={0.08} aria-label="Client testimonials">
          {TESTIMONIALS.map((t, i) => (
            <Rise key={t.name} as="li" className="voice" delay={i * 0.08}>
              <Quote className="voice__mark" size={26} strokeWidth={1.25} aria-hidden="true" />
              <blockquote>{t.quote}</blockquote>
              <footer>
                <span className="voice__avatar" aria-hidden="true">
                  {t.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </span>
                <span>
                  <strong>{t.name}</strong>
                  <span>{t.role}</span>
                </span>
              </footer>
            </Rise>
          ))}
        </motion.ul>
      </div>
      <p className="container voices__hint" aria-hidden="true">
        Drag to read more
      </p>
    </section>
  )
}

/* ---------- FAQ ---------- */
export function FAQ() {
  const [open, setOpen] = useState(0)
  return (
    <section className="faq section" id="faq" aria-labelledby="faq-title">
      <div className="container faq__grid">
        <div className="faq__aside">
          <MaskHeading className="h2" id="faq-title" lines={['Good questions,', 'straight answers.']} />
          <Reveal delay={0.15}>
            <p className="faq__intro">
              Something else on your mind? Call <a href={BUSINESS.phoneHref}>{BUSINESS.phoneDisplay}</a> and you’ll reach the
              person who would measure your job.
            </p>
          </Reveal>
        </div>
        <div className="faq__list">
          {FAQS.map((f, i) => {
            const isOpen = open === i
            return (
              <Reveal key={f.q} delay={i * 0.05} className={`faq__item ${isOpen ? 'faq__item--open' : ''}`}>
                <h3>
                  <button aria-expanded={isOpen} aria-controls={`faq-${i}`} id={`faq-q-${i}`} onClick={() => setOpen(isOpen ? -1 : i)}>
                    {f.q}
                    <span className="faq__icon" aria-hidden="true">
                      <Plus size={18} strokeWidth={1.75} />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-${i}`}
                      role="region"
                      aria-labelledby={`faq-q-${i}`}
                      className="faq__answer"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.55, ease: EASE }}
                    >
                      <p>{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
