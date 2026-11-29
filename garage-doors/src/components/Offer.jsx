import { useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { Check, MapPin, Plus, Quote } from 'lucide-react'
import { BUSINESS, MEDIA } from '../config'
import { FAQS, PLANS, SPRING_RATINGS, STANDARDS, TESTIMONIALS } from '../content'
import { BgVideo, EASE, useQuote, useSmoothScroll } from '../lib'
import { Button, MaskHeading, Reveal } from './ui'

/* ---------- Cycle gauge: how long springs last at a given traffic level ---------- */
const planFor = (cycles) => (cycles < 25 ? 'annual' : cycles <= 100 ? 'twice' : 'quarterly')
const fmtYears = (y) => {
  if (y >= 20) return '20+ years'
  if (y >= 2) return `${y.toFixed(0)} years`
  if (y >= 1) return `${y.toFixed(1)} years`
  const m = Math.max(1, Math.round(y * 12))
  return `${m} month${m === 1 ? '' : 's'}`
}

function CycleGauge({ cycles, setCycles }) {
  const years = (rating) => rating / cycles / 365
  const plan = PLANS.find((p) => p.id === planFor(cycles))
  return (
    <Reveal className="gauge">
      <div className="gauge__input">
        <label htmlFor="cycles" className="gauge__label">
          How hard does your door work?
        </label>
        <p className="gauge__value tabular" aria-hidden="true">
          {cycles}
          <span> cycles a day</span>
        </p>
        <input
          id="cycles"
          type="range"
          min="5"
          max="500"
          step="5"
          value={cycles}
          onChange={(e) => setCycles(Number(e.target.value))}
          aria-valuetext={`${cycles} cycles a day`}
          style={{ '--fill': `${((cycles - 5) / 495) * 100}%` }}
        />
        <p className="gauge__hint">
          One cycle is one open and one close. A busy parkade can hit 300; a back-lane gate might see 10.
        </p>
      </div>
      <div className="gauge__out">
        <p className="gauge__out-title">Expected spring life at that pace</p>
        <ul className="gauge__rows">
          {SPRING_RATINGS.map((r) => {
            const y = years(r)
            return (
              <li key={r}>
                <span className="gauge__rating tabular">{r.toLocaleString('en-CA')}-cycle spring</span>
                <span className="gauge__bar" aria-hidden="true">
                  <span style={{ transform: `scaleX(${Math.min(1, y / 20)})` }} />
                </span>
                <strong className={`gauge__years tabular ${y < 1 ? 'gauge__years--short' : ''}`}>{fmtYears(y)}</strong>
              </li>
            )
          })}
        </ul>
        <p className="gauge__rec" aria-live="polite">
          Suggested plan: <strong>{plan.name}</strong>
        </p>
      </div>
    </Reveal>
  )
}

/* ---------- Plans ---------- */
export function Plans() {
  const { setPrefill } = useQuote()
  const { scrollTo } = useSmoothScroll()
  const [cycles, setCycles] = useState(60)
  const rec = planFor(cycles)
  const choose = (plan) => (e) => {
    e.preventDefault()
    setPrefill((p) => ({ ...p, plan, need: 'Planned maintenance', _t: Date.now() }))
    scrollTo('#quote')
  }

  return (
    <section className="plans section" id="plans" aria-labelledby="plans-title">
      <div className="container">
        <div className="plans__head">
          <MaskHeading className="h2" id="plans-title" lines={['Service matched', 'to the traffic.']} />
          <Reveal delay={0.15}>
            <p className="plans__intro">
              Springs wear out by cycles, not by calendar, so a plan should follow how hard each door works. All plans use
              a fixed per-door rate, quoted after we survey your openings. Repairs are always quoted before the work.
            </p>
          </Reveal>
        </div>

        <CycleGauge cycles={cycles} setCycles={setCycles} />

        <div className="plans__grid">
          {PLANS.map((p, i) => (
            <motion.article
              key={p.id}
              className={`plan ${p.featured ? 'plan--featured' : ''} ${rec === p.id ? 'plan--rec' : ''}`}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -10% 0px' }}
              transition={{ duration: 1, ease: EASE, delay: i * 0.1 }}
            >
              <header className="plan__top">
                <h3 className="plan__name">{p.name}</h3>
                <span className="plan__fit">{p.fit}</span>
              </header>
              <p className="plan__tagline">{p.tagline}</p>
              <p className="plan__summary">{p.summary}</p>
              <ul className="plan__features">
                {p.features.map((f) => (
                  <li key={f}>
                    <span className="plan__check" aria-hidden="true">
                      <Check size={13} strokeWidth={2.5} />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              <Button href="#quote" onClick={choose(p.name)} variant={p.featured ? 'light' : 'primary'} className="plan__cta">
                {p.cta}
              </Button>
            </motion.article>
          ))}
        </div>
        <p className="plans__note">
          Emergency repairs don’t need a plan. Call any time, and we quote before we start.
        </p>
      </div>
    </section>
  )
}

/* ---------- Standards: video band ---------- */
export function Standards() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-10%', '10%'])

  return (
    <section ref={ref} className="standards" id="why-us" aria-labelledby="standards-title">
      <motion.div className="standards__media" style={{ y }}>
        <BgVideo media={MEDIA.garage} className="standards__video" />
      </motion.div>
      <div className="standards__shade" aria-hidden="true" />
      <div className="container standards__inner">
        <MaskHeading className="h2 standards__title" id="standards-title" lines={['Why managers keep', 'us on the schedule.']} />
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
          <MaskHeading className="h2" id="coverage-title" lines={['Service trucks across', 'the Lower Mainland.']} />
          <Reveal delay={0.15}>
            <p className="coverage__intro">
              Our trucks are dispatched from Richmond, every day of the year, and stocked for the repairs we see most.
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
                transition={{ duration: 0.7, ease: EASE, delay: i * 0.035 }}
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
                <strong>Shop &amp; dispatch</strong>
                {BUSINESS.address.street}, {BUSINESS.address.city}, {BUSINESS.address.region} {BUSINESS.address.postal}
              </span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ---------- Service-area map: cities plotted from real coordinates (equirectangular, true scale at 49.2° N) ---------- */
const BOUNDS = { west: -123.3, east: -122.5, north: 49.37, south: 49.04 }
const MAP_W = 640
const KM_PER_DEG_LON = 111.32 * Math.cos((49.2 * Math.PI) / 180)
const MAP_H = Math.round((MAP_W * ((BOUNDS.north - BOUNDS.south) * 111.32)) / ((BOUNDS.east - BOUNDS.west) * KM_PER_DEG_LON))
const project = ([lat, lon]) => [
  ((lon - BOUNDS.west) / (BOUNDS.east - BOUNDS.west)) * MAP_W,
  ((BOUNDS.north - lat) / (BOUNDS.north - BOUNDS.south)) * MAP_H,
]
const PX_PER_KM = MAP_W / ((BOUNDS.east - BOUNDS.west) * KM_PER_DEG_LON)
const OFFICE = [49.1925, -123.158]
const PLACES = [
  ['Vancouver', [49.2827, -123.1207], 'r'],
  ['Richmond', [49.1666, -123.1336], 'r'],
  ['Burnaby', [49.2488, -122.9805], 'r'],
  ['New Westminster', [49.2057, -122.911], 'l'],
  ['North Vancouver', [49.32, -123.0724], 'r'],
  ['West Vancouver', [49.3286, -123.1602], 'l'],
  ['Coquitlam', [49.2838, -122.7932], 'r'],
  ['Port Coquitlam', [49.2628, -122.7811], 'rb'],
  ['Port Moody', [49.2849, -122.8678], 't'],
  ['Surrey', [49.1913, -122.849], 'r'],
  ['Delta', [49.0847, -123.0587], 'r'],
  ['Langley', [49.1044, -122.66], 'r'],
  ['Maple Ridge', [49.2193, -122.5984], 'l'],
]
const LABEL = {
  r: { dx: 10, dy: 4, anchor: 'start' },
  l: { dx: -10, dy: 4, anchor: 'end' },
  t: { dx: 0, dy: -12, anchor: 'middle' },
  b: { dx: 0, dy: 20, anchor: 'middle' },
  rb: { dx: 10, dy: 16, anchor: 'start' },
}

function CoverageMap() {
  const [ox, oy] = project(OFFICE)
  return (
    <svg
      className="cmap"
      viewBox={`0 0 ${MAP_W} ${MAP_H}`}
      role="img"
      aria-label={`Service area map: ${PLACES.length} Lower Mainland cities around the Richmond shop`}
    >
      <defs>
        <pattern id="cmap-grid" width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M32 0H0V32" fill="none" className="cmap__grid" />
        </pattern>
      </defs>
      <rect width={MAP_W} height={MAP_H} fill="url(#cmap-grid)" />
      {[10, 20, 30, 40].map((km, i) => (
        <motion.circle
          key={km}
          cx={ox}
          cy={oy}
          r={km * PX_PER_KM}
          className="cmap__ring"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease: EASE, delay: 0.2 + i * 0.18 }}
        />
      ))}
      {PLACES.map(([name, ll, pos], i) => {
        const [x, y] = project(ll)
        const l = LABEL[pos]
        return (
          <motion.g
            key={name}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.6 + i * 0.05 }}
          >
            <rect x={x - 4.5} y={y - 4.5} width="9" height="9" rx="2" className="cmap__city" />
            <text x={x + l.dx} y={y + l.dy} textAnchor={l.anchor} className="cmap__label">
              {name}
            </text>
          </motion.g>
        )
      })}
      <text x={MAP_W - 18} y="28" textAnchor="end" className="cmap__km">
        Rings: 10 to 40 km from the shop
      </text>
      <circle cx={ox} cy={oy} r="16" className="cmap__office-halo" />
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
        <MaskHeading className="h2" id="voices-title" lines={['Heard from the', 'people who call us.']} />
        <Reveal delay={0.15}>
          <p className="voices__intro">
            Property managers and operations leads don’t judge a door contractor by the quote. They judge by the night
            something breaks.
          </p>
        </Reveal>
      </div>
      <div className="voices__viewport" ref={trackRef}>
        <motion.ul className="voices__track" drag="x" dragConstraints={trackRef} dragElastic={0.08} aria-label="Client testimonials">
          {TESTIMONIALS.map((t, i) => (
            <motion.li
              key={t.name}
              className="voice"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: EASE, delay: i * 0.08 }}
            >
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
            </motion.li>
          ))}
        </motion.ul>
      </div>
      <p className="container voices__hint" aria-hidden="true">
        Drag to read more · Sample reviews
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
          <MaskHeading className="h2" id="faq-title" lines={['Straight', 'answers.']} />
          <Reveal delay={0.15}>
            <p className="faq__intro">
              Something else on your mind? Call <a href={BUSINESS.phoneHref}>{BUSINESS.phoneDisplay}</a> and you’ll reach
              someone who knows doors, not a call centre.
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
