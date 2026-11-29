import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, animate, motion, useInView, useScroll, useTransform } from 'framer-motion'
import { Check, MapPin, Plus, Quote } from 'lucide-react'
import { BUSINESS, MEDIA } from '../config'
import { CITIES, FAQS, LIGHT, PLANS, STANDARDS, TESTIMONIALS } from '../content'
import { BgVideo, EASE, useQuote, useSmoothScroll } from '../lib'
import { Button, MaskHeading, Reveal } from './ui'

/* ---------- Pricing ---------- */
export function Plans() {
  const { setPrefill } = useQuote()
  const { scrollTo } = useSmoothScroll()
  const choose = (plan) => (e) => {
    e.preventDefault()
    setPrefill((p) => ({ ...p, plan, _t: Date.now() }))
    scrollTo('#quote')
  }

  return (
    <section className="plans section" id="pricing" aria-labelledby="plans-title">
      <div className="container">
        <div className="plans__head">
          <MaskHeading className="h2" id="plans-title" lines={['One price, in writing,', 'before the first screw.']} />
          <Reveal delay={0.15}>
            <p className="plans__intro">
              Estimates are free. Bigger jobs are priced by the square foot and fixed; small repairs get a set price from
              a few photos. Either way, the finish level is on the page.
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
              transition={{ duration: 1, ease: EASE, delay: i * 0.12 }}
            >
              <div className="plan__core">
                <header className="plan__top">
                  <h3 className="plan__name">{p.name}</h3>
                  {p.featured && <span className="plan__badge">Most requested</span>}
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
                  variant={p.featured ? 'light' : 'primary'}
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

/* ---------- Why us (video band) ---------- */
export function Standards() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-10%', '10%'])

  return (
    <section ref={ref} className="standards" aria-labelledby="standards-title">
      <motion.div className="standards__media" style={{ y }}>
        <BgVideo media={MEDIA.crew} className="standards__video" />
      </motion.div>
      <div className="standards__shade" aria-hidden="true" />
      <div className="container standards__inner">
        <MaskHeading className="h2 standards__title" id="standards-title" lines={['Why painters like', 'following us.']} />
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

/* ---------- Raking light: Level 4 vs Level 5 under a grazing light ---------- */
export function Light() {
  return (
    <section className="light section section--chalk" id="light" aria-labelledby="light-title">
      <div className="container light__grid">
        <div className="light__copy">
          <MaskHeading className="h2" id="light-title" lines={LIGHT_LINES} />
          <Reveal delay={0.1}>
            <p className="light__body">{LIGHT.body}</p>
          </Reveal>
          <Reveal delay={0.15}>
            <h3 className="light__subhead">Level 5 is worth it when you have</h3>
          </Reveal>
          <ul className="light__needs">
            {LIGHT.needs.map((p, i) => (
              <Reveal as="li" key={p} delay={0.18 + i * 0.06}>
                <span className="plan__check" aria-hidden="true">
                  <Check size={14} strokeWidth={2.25} />
                </span>
                {p}
              </Reveal>
            ))}
          </ul>
          <Reveal delay={0.4}>
            <p className="light__note">{LIGHT.note}</p>
          </Reveal>
        </div>
        <LightDemo />
      </div>
    </section>
  )
}

const LIGHT_LINES = ['Hold a light', 'to it.']

/** The interactive wall. Its own component, so the per-frame angle updates never re-render the copy beside it. */
function LightDemo() {
  const [angle, setAngle] = useState(60)
  const [level, setLevel] = useState('Level 4')
  const [touched, setTouched] = useState(false)
  const panelRef = useRef(null)
  const inView = useInView(panelRef, { once: true, margin: '0px 0px -25% 0px' })

  // The first time the panel is seen, the light swings down to a raking angle on its own.
  useEffect(() => {
    if (!inView || touched) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setAngle(14)
      return
    }
    const controls = animate(60, 14, { duration: 2.4, ease: EASE, delay: 0.4, onUpdate: (v) => setAngle(Math.round(v)) })
    return () => controls.stop()
  }, [inView, touched])

  const rake = Math.min(1, Math.max(0, (90 - angle) / 85))
  const show = level === 'Level 4' ? Math.pow(rake, 1.4) : Math.pow(rake, 1.4) * 0.07
  const verdict =
    rake < 0.45
      ? 'Light is nearly straight on. Both finishes look smooth.'
      : level === 'Level 4'
        ? 'Raking light: the Level 4 joints and screw spots start to cast shadows.'
        : 'Raking light: the Level 5 skim leaves nothing to cast a shadow.'

  return (
    <motion.div
      ref={panelRef}
      className="light__demo"
      initial={{ clipPath: 'inset(10% 10% 10% 10% round 28px)' }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 28px)' }}
      viewport={{ once: true, margin: '0px 0px -15% 0px' }}
      transition={{ duration: 1.4, ease: EASE }}
    >
      <div
        className="wall"
        style={{ '--rake': rake.toFixed(3), '--show': show.toFixed(3) }}
        role="img"
        aria-label={`Wall at ${level} under light at ${angle} degrees. ${verdict}`}
      >
        <span className="wall__glow" aria-hidden="true" />
        {[25, 50, 75].map((x) => (
          <span key={x} className="wall__joint" style={{ left: `${x}%` }} aria-hidden="true" />
        ))}
        <span className="wall__joint wall__joint--h" aria-hidden="true" />
        <span className="wall__screws" aria-hidden="true" />
        <span className="wall__tag">
          <strong className="tabular">{angle}°</strong> light to the wall
        </span>
      </div>

      <div className="light__controls">
        <label className="light__range">
          <span className="field__label">Light angle</span>
          <input
            type="range"
            min="5"
            max="90"
            step="1"
            value={angle}
            onChange={(e) => {
              setTouched(true)
              setAngle(Number(e.target.value))
            }}
            aria-valuetext={`${angle} degrees`}
          />
          <span className="light__range-ends" aria-hidden="true">
            <span>Raking</span>
            <span>Straight on</span>
          </span>
        </label>
        <fieldset className="light__levels">
          <legend className="sr-only">Finish level</legend>
          {['Level 4', 'Level 5'].map((l) => (
            <label key={l} className={`seg ${level === l ? 'seg--on' : ''}`}>
              <input
                type="radio"
                name="light-level"
                value={l}
                checked={level === l}
                onChange={() => {
                  setTouched(true)
                  setLevel(l)
                }}
              />
              {l}
            </label>
          ))}
        </fieldset>
      </div>
      <p className="light__verdict" aria-live="polite">
        {verdict}
      </p>
    </motion.div>
  )
}

/* ---------- Coverage ---------- */
export function Coverage() {
  return (
    <section className="coverage section" id="coverage" aria-labelledby="coverage-title">
      <div className="container">
        <div className="coverage__head">
          <MaskHeading className="h2" id="coverage-title" lines={['Crews across', 'Metro Vancouver.']} />
          <Reveal delay={0.15}>
            <p className="coverage__intro">
              Year-round, indoors, rain or shine. Our yard is in Richmond, and most of the Lower Mainland is within an
              hour’s drive of it.
            </p>
          </Reveal>
        </div>

        <div className="coverage__grid">
          <ul className="coverage__cities">
            {CITIES.map((c, i) => (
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
                <strong>Office &amp; yard</strong>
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
const BOUNDS = { west: -123.3, east: -122.55, north: 49.37, south: 49.0 }
const KM_PER_DEG_LON = 111.32 * Math.cos((49.2 * Math.PI) / 180)
const MAP_W = 640
const MAP_H = Math.round(((BOUNDS.north - BOUNDS.south) * 111.32 * MAP_W) / ((BOUNDS.east - BOUNDS.west) * KM_PER_DEG_LON))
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
  ['New Westminster', [49.2057, -122.911], 'r'],
  ['North Vancouver', [49.32, -123.0724], 'r'],
  ['West Vancouver', [49.3286, -123.1602], 'l'],
  ['Coquitlam', [49.2838, -122.7932], 'r'],
  ['Port Coquitlam', [49.2628, -122.7811], 'rb'],
  ['Port Moody', [49.2849, -122.8678], 't'],
  ['Surrey', [49.1913, -122.849], 'r'],
  ['Delta', [49.0847, -123.0587], 'r'],
  ['Langley', [49.1044, -122.66], 'l'],
  ['White Rock', [49.0253, -122.8026], 'r'],
]
const LABEL = {
  r: { dx: 10, dy: 4, anchor: 'start' },
  l: { dx: -10, dy: 4, anchor: 'end' },
  t: { dx: 0, dy: -12, anchor: 'middle' },
  rb: { dx: 10, dy: 16, anchor: 'start' },
}

function CoverageMap() {
  const [ox, oy] = project(OFFICE)
  return (
    <svg
      className="cmap"
      viewBox={`0 0 ${MAP_W} ${MAP_H}`}
      role="img"
      aria-label="Service area map: 13 Lower Mainland cities around the Richmond office"
    >
      <defs>
        <pattern id="cmap-grid" width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M32 0H0V32" fill="none" className="cmap__grid" />
        </pattern>
      </defs>
      <rect width={MAP_W} height={MAP_H} fill="url(#cmap-grid)" />
      {[10, 20, 30].map((km, i) => (
        <motion.circle
          key={km}
          cx={ox}
          cy={oy}
          r={km * PX_PER_KM}
          className="cmap__ring"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease: EASE, delay: 0.2 + i * 0.2 }}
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
            <circle cx={x} cy={y} r="5" className="cmap__city" />
            <text x={x + l.dx} y={y + l.dy} textAnchor={l.anchor} className="cmap__label">
              {name}
            </text>
          </motion.g>
        )
      })}
      <text x={MAP_W - 18} y="28" textAnchor="end" className="cmap__km">
        Rings: 10, 20, 30 km from the office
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
    <section className="voices section section--chalk" aria-labelledby="voices-title">
      <div className="container voices__head">
        <MaskHeading className="h2" id="voices-title" lines={['Judged by the', 'first coat of paint.']} />
        <Reveal delay={0.15}>
          <p className="voices__intro">
            Homeowners, strata managers and builders see our work for about a day before it disappears under primer. These are the people who looked closely.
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
        Drag sideways for more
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
          <MaskHeading className="h2" id="faq-title" lines={['Asked on every', 'walkthrough.']} />
          <Reveal delay={0.15}>
            <p className="faq__intro">
              Something we haven’t covered? Call <a href={BUSINESS.phoneHref}>{BUSINESS.phoneDisplay}</a> and you’ll reach
              the estimator, not a call centre.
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
