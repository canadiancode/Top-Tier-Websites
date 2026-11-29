import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { Check, CloudRain, MapPin, Plus, Quote, Sun } from 'lucide-react'
import { BUSINESS, MEDIA } from '../config'
import { FAQS, PLANS, SEASON, STANDARDS, TESTIMONIALS } from '../content'
import { BgVideo, EASE, useQuote, useSmoothScroll } from '../lib'
import { Button, MaskHeading, Reveal } from './ui'

/* ---------- Plans ---------- */
export function Plans() {
  const { setPrefill } = useQuote()
  const { scrollTo } = useSmoothScroll()
  const choose = (plan) => (e) => {
    e.preventDefault()
    setPrefill((p) => ({ ...p, plan, _t: Date.now() }))
    scrollTo('#quote')
  }

  return (
    <section className="plans section" id="plans" aria-labelledby="plans-title">
      <div className="container">
        <div className="plans__head">
          <MaskHeading className="h2" id="plans-title" lines={['Priced by the surface,', 'not by the hour.']} />
          <Reveal delay={0.15}>
            <p className="plans__intro">
              Every option starts with the same fixed, written quote. Choose a single visit, a twice-yearly routine that
              keeps growth from settling in, or a program for a whole complex.
            </p>
          </Reveal>
        </div>

        <div className="plans__grid">
          {PLANS.map((p, i) => (
            <motion.article
              key={p.id}
              className={`plan ${p.featured ? 'plan--featured' : ''}`}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -10% 0px' }}
              transition={{ duration: 1, ease: EASE, delay: i * 0.1 }}
            >
              <div className="plan__core">
                <header className="plan__top">
                  <h3 className="plan__name">{p.name}</h3>
                  {p.badge && <span className="plan__badge">{p.badge}</span>}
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
                <Button
                  href="#quote"
                  onClick={choose(p.name)}
                  variant={p.featured ? 'primary' : 'dark'}
                  className="plan__cta"
                >
                  {p.cta}
                </Button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- Standards (video band) ---------- */
export function Standards() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-10%', '10%'])

  return (
    <section ref={ref} className="standards" aria-labelledby="standards-title">
      <motion.div className="standards__media" style={{ y }}>
        <BgVideo media={MEDIA.mist} className="standards__video" />
      </motion.div>
      <div className="standards__shade" aria-hidden="true" />
      <div className="container standards__inner">
        <MaskHeading
          className="h2 standards__title"
          id="standards-title"
          lines={['Clean is the easy part.', 'How we get there matters.']}
        />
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

/* ---------- West Coast growth calendar ---------- */
const GROWTH = ['Dormant', 'Slowing', 'Active', 'Peak growth']

export function Season() {
  // Prerendered as November; switches to the visitor's month once hydrated.
  const [month, setMonth] = useState(10)
  useEffect(() => {
    setMonth(new Date().getMonth())
  }, [])
  const m = SEASON[month]

  return (
    <section className="season section" id="season" aria-labelledby="season-title">
      <div className="container season__grid">
        <motion.div
          className="season__media"
          initial={{ clipPath: 'inset(10% 10% 10% 10% round 28px)' }}
          whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 28px)' }}
          viewport={{ once: true, margin: '0px 0px -15% 0px' }}
          transition={{ duration: 1.4, ease: EASE }}
        >
          <BgVideo media={MEDIA.moss} className="season__video" />
          <p className="season__caption">
            <strong>Moss needs two things: damp and above freezing.</strong> On the coast that describes most of the
            year, which is why timing matters as much as technique.
          </p>
        </motion.div>

        <div className="season__copy">
          <MaskHeading className="h2" id="season-title" lines={['Moss keeps a calendar.', 'So do we.']} />
          <Reveal delay={0.1}>
            <p className="season__intro">
              Roof moss is easiest to kill while it is actively growing. Decks and sealers want a dry week. Pick a month
              to see what is happening on your property and what we would book.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="season__months" role="group" aria-label="Choose a month">
              {SEASON.map((s, i) => (
                <button
                  key={s.m}
                  type="button"
                  className={`season__month ${i === month ? 'season__month--on' : ''}`}
                  aria-pressed={i === month}
                  aria-label={`${s.name}: ${GROWTH[s.growth].toLowerCase()}`}
                  onClick={() => setMonth(i)}
                >
                  <span className="season__bar" aria-hidden="true">
                    <span style={{ height: `${18 + s.growth * 27}%` }} data-level={s.growth} />
                  </span>
                  <span className="season__abbr" aria-hidden="true">
                    {s.m}
                  </span>
                </button>
              ))}
            </div>
          </Reveal>

          <div className="season__panel" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={m.m}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: EASE }}
              >
                <p className="season__status">
                  {m.growth >= 2 ? (
                    <CloudRain size={18} strokeWidth={1.75} aria-hidden="true" />
                  ) : (
                    <Sun size={18} strokeWidth={1.75} aria-hidden="true" />
                  )}
                  <strong>{m.name}</strong>
                  <span className={`season__level season__level--${m.growth}`}>{GROWTH[m.growth]}</span>
                </p>
                <p className="season__note">{m.note}</p>
                <p className="season__book">
                  <span>We’d book</span>
                  {m.book}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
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
              Crews and trucks leave our Richmond yard every morning for fourteen Lower Mainland communities, with water
              tanks on board for sites without a tap.
            </p>
          </Reveal>
        </div>

        <div className="coverage__grid">
          <ul className="coverage__cities">
            {PLACES.map(([c], i) => (
              <motion.li
                key={c}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: EASE, delay: i * 0.03 }}
              >
                <span className="coverage__dot" aria-hidden="true" />
                {c}
              </motion.li>
            ))}
          </ul>

          <Reveal className="coverage__map" delay={0.1}>
            <CoverageMap />
            <a className="coverage__office" href={BUSINESS.mapsUrl} target="_blank" rel="noreferrer">
              <span className="coverage__office-icon" aria-hidden="true">
                <MapPin size={18} strokeWidth={1.75} />
              </span>
              <span>
                <strong>Yard &amp; head office</strong>
                {BUSINESS.address.street}, {BUSINESS.address.city}, {BUSINESS.address.region}{' '}
                {BUSINESS.address.postal}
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
const MAP_H = 466
const BOUNDS = { west: -123.3, east: -122.5, north: 49.37, south: 48.99 }
const project = ([lat, lon]) => [
  ((lon - BOUNDS.west) / (BOUNDS.east - BOUNDS.west)) * MAP_W,
  ((BOUNDS.north - lat) / (BOUNDS.north - BOUNDS.south)) * MAP_H,
]
const OFFICE = [49.1925, -123.158]
const PLACES = [
  ['Vancouver', [49.2827, -123.1207], 'r'],
  ['Richmond', [49.1666, -123.1336], 'b'],
  ['Burnaby', [49.2488, -122.9805], 'r'],
  ['New Westminster', [49.2057, -122.911], 'l'],
  ['North Vancouver', [49.32, -123.0724], 'r'],
  ['West Vancouver', [49.3286, -123.1602], 'l'],
  ['Coquitlam', [49.2838, -122.7932], 'r'],
  ['Port Coquitlam', [49.2628, -122.7811], 'rb'],
  ['Port Moody', [49.2849, -122.8678], 't'],
  ['Surrey', [49.1913, -122.849], 'r'],
  ['White Rock', [49.0253, -122.8026], 'r'],
  ['Delta', [49.0847, -123.0587], 'r'],
  ['Langley', [49.1044, -122.66], 'l'],
  ['Maple Ridge', [49.2193, -122.5984], 'b'],
]
const LABEL = {
  r: { dx: 11, dy: 4, anchor: 'start' },
  l: { dx: -11, dy: 4, anchor: 'end' },
  t: { dx: 0, dy: -12, anchor: 'middle' },
  b: { dx: 0, dy: 21, anchor: 'middle' },
  rb: { dx: 10, dy: 17, anchor: 'start' },
}

function CoverageMap() {
  const [ox, oy] = project(OFFICE)
  return (
    <svg
      className="cmap"
      viewBox={`0 0 ${MAP_W} ${MAP_H}`}
      role="img"
      aria-label={`Service area map: ${PLACES.length} Lower Mainland communities around the Richmond yard`}
    >
      <defs>
        <pattern id="cmap-dots" width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="7" cy="7" r="1.6" className="cmap__dot" />
        </pattern>
        <pattern id="cmap-dots-lit" width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="7" cy="7" r="2.1" className="cmap__dot--lit" />
        </pattern>
        <radialGradient id="cmap-reach" cx={ox} cy={oy} r="430" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#fff" stopOpacity="1" />
          <stop offset="0.55" stopColor="#fff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <mask id="cmap-mask">
          <rect width={MAP_W} height={MAP_H} fill="url(#cmap-reach)" />
        </mask>
      </defs>
      <rect width={MAP_W} height={MAP_H} fill="url(#cmap-dots)" />
      <motion.rect
        width={MAP_W}
        height={MAP_H}
        fill="url(#cmap-dots-lit)"
        mask="url(#cmap-mask)"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.6, ease: EASE, delay: 0.2 }}
      />
      {PLACES.map(([name, ll], i) => {
        const [x, y] = project(ll)
        return (
          <motion.line
            key={`route-${name}`}
            x1={ox}
            y1={oy}
            x2={x}
            y2={y}
            className="cmap__route"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, ease: EASE, delay: 0.4 + i * 0.05 }}
          />
        )
      })}
      {PLACES.map(([name, ll, pos], i) => {
        const [x, y] = project(ll)
        const l = LABEL[pos]
        return (
          <motion.g
            key={name}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.7 + i * 0.05 }}
          >
            <circle cx={x} cy={y} r="5" className="cmap__city" />
            <text x={x + l.dx} y={y + l.dy} textAnchor={l.anchor} className="cmap__label">
              {name}
            </text>
          </motion.g>
        )
      })}
      <circle cx={ox} cy={oy} r="15" className="cmap__office-halo" />
      <circle cx={ox} cy={oy} r="7" className="cmap__office" />
    </svg>
  )
}

/* ---------- Testimonials (SAMPLE content, see content.js) ---------- */
export function Testimonials() {
  const trackRef = useRef(null)
  return (
    <section className="voices section section--tone" aria-labelledby="voices-title">
      <div className="container voices__head">
        <MaskHeading className="h2" id="voices-title" lines={['Judged on the', 'morning after.']} />
        <Reveal delay={0.15}>
          <p className="voices__intro">
            Homeowners, strata managers and store operators notice the same things: what came clean, what wasn’t
            damaged, and whether anyone had to chase us.
          </p>
        </Reveal>
      </div>
      <div className="voices__viewport" ref={trackRef}>
        <motion.ul
          className="voices__track"
          drag="x"
          dragConstraints={trackRef}
          dragElastic={0.08}
          aria-label="Client testimonials"
        >
          {TESTIMONIALS.map((t, i) => (
            <motion.li
              key={t.name}
              className="voice"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: EASE, delay: i * 0.08 }}
            >
              <Quote className="voice__mark" size={28} strokeWidth={1.25} aria-hidden="true" />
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
            </motion.li>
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
          <MaskHeading className="h2" id="faq-title" lines={['Before you', 'book a wash.']} />
          <Reveal delay={0.15}>
            <p className="faq__intro">
              Something else on your mind? Call <a href={BUSINESS.phoneHref}>{BUSINESS.phoneDisplay}</a> and you’ll reach
              the person who schedules the crews.
            </p>
          </Reveal>
        </div>
        <div className="faq__list">
          {FAQS.map((f, i) => {
            const isOpen = open === i
            return (
              <Reveal key={f.q} delay={i * 0.05} className={`faq__item ${isOpen ? 'faq__item--open' : ''}`}>
                <h3>
                  <button
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    id={`faq-q-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                  >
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
