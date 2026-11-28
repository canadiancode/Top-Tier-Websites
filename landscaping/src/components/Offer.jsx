import { useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { Check, MapPin, Plus, Quote } from 'lucide-react'
import { BUSINESS, MEDIA } from '../config'
import { useCurrentSeason } from '../season'
import { CITIES, FAQS, PLANS, SEASONS, STANDARDS, TESTIMONIALS } from '../content'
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
          <MaskHeading className="h2" id="plans-title" lines={['Priced for the year,', 'not the visit.']} />
          <Reveal delay={0.15}>
            <p className="plans__intro">
              Ongoing care is one fixed annual price. Projects are quoted line by line before work begins. Either way,
              the number you approve is the number you pay.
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
                  {p.featured && <span className="plan__badge">Most popular with stratas</span>}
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

/* ---------- Standards ---------- */
export function Standards() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-10%', '10%'])

  return (
    <section ref={ref} className="standards" id="care" aria-labelledby="standards-title">
      <motion.div className="standards__media" style={{ y }}>
        <BgVideo media={MEDIA.trimming} className="standards__video" />
      </motion.div>
      <div className="standards__shade" aria-hidden="true" />
      <div className="container standards__inner">
        <MaskHeading
          className="h2 standards__title"
          id="standards-title" lines={['The small habits', 'that keep sites sharp.']}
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

/* ---------- The landscape year (signature): the page follows the real season ---------- */
const MONTHS = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D']
const RING = { c: 200, r: 150 }
const polar = (deg, r = RING.r) => {
  const a = ((deg - 90) * Math.PI) / 180
  return [RING.c + r * Math.cos(a), RING.c + r * Math.sin(a)]
}
const QUARTER = (() => {
  const [x1, y1] = polar(0)
  const [x2, y2] = polar(90)
  return `M${x1} ${y1}A${RING.r} ${RING.r} 0 0 1 ${x2} ${y2}`
})()

export function Seasons() {
  const { season: current, fraction } = useCurrentSeason()
  const [picked, setPicked] = useState(null)
  const activeId = picked || current
  const index = SEASONS.findIndex((s) => s.id === activeId)
  const active = SEASONS[index]
  const tabs = useRef([])

  // Rotate the arc the short way round, so winter to spring doesn't spin backwards through the year.
  const [angle, setAngle] = useState(active.startMonth * 30)
  const target = active.startMonth * 30
  if (((angle % 360) + 360) % 360 !== target) {
    const delta = ((target - angle + 540) % 360) - 180
    setAngle(angle + delta)
  }

  const onKey = (e) => {
    if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(e.key)) return
    e.preventDefault()
    let next = index
    if (e.key === 'ArrowRight') next = (index + 1) % SEASONS.length
    if (e.key === 'ArrowLeft') next = (index - 1 + SEASONS.length) % SEASONS.length
    if (e.key === 'Home') next = 0
    if (e.key === 'End') next = SEASONS.length - 1
    setPicked(SEASONS[next].id)
    tabs.current[next]?.focus()
  }

  const [tx, ty] = polar(fraction * 360)
  const [lx, ly] = polar(fraction * 360, RING.r - 30)

  return (
    <section
      className="seasons section"
      id="seasons"
      aria-labelledby="seasons-title"
      style={{ backgroundColor: active.tint }}
    >
      <div className="container">
        <div className="seasons__head">
          <MaskHeading className="h2" id="seasons-title" lines={['The landscape year,', 'one season at a time.']} />
          <Reveal delay={0.15}>
            <p className="seasons__intro">
              The work changes with the weather, so the plan does too. This opens on the season outside your window right
              now. Pick another to see what a care plan covers then.
            </p>
          </Reveal>
        </div>

        <div className="seasons__grid">
          <Reveal className="seasons__dial-col">
            <div className="dial">
              <svg viewBox="0 0 400 400" className="dial__svg" aria-hidden="true">
                <circle cx={RING.c} cy={RING.c} r={RING.r} className="dial__track" />
                {MONTHS.map((m, i) => {
                  const [x1, y1] = polar(i * 30, RING.r - 8)
                  const [x2, y2] = polar(i * 30, RING.r + 8)
                  const [mx, my] = polar(i * 30 + 15, RING.r + 26)
                  const on = i >= active.startMonth && i < active.startMonth + 3
                  const onWrap = active.startMonth === 11 && (i === 0 || i === 1)
                  return (
                    <g key={i}>
                      <line x1={x1} y1={y1} x2={x2} y2={y2} className="dial__tick" />
                      <text x={mx} y={my + 5} textAnchor="middle" className={`dial__month ${on || onWrap ? 'dial__month--on' : ''}`}>
                        {m}
                      </text>
                    </g>
                  )
                })}
                <g className="dial__arc" style={{ transform: `rotate(${angle}deg)` }}>
                  <path d={QUARTER} />
                </g>
                <line x1={lx} y1={ly} x2={tx} y2={ty} className="dial__today-line" />
                <circle cx={tx} cy={ty} r="7" className="dial__today" />
              </svg>
              <div className="dial__center">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={active.id}
                    initial={{ opacity: 0, y: 14, filter: 'blur(4px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -14, filter: 'blur(4px)' }}
                    transition={{ duration: 0.5, ease: EASE }}
                  >
                    <span className="dial__name">{active.name}</span>
                    <span className="dial__months">{active.months}</span>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
            <p className="dial__legend">
              <span className="dial__legend-dot" aria-hidden="true" /> Today on the calendar
            </p>

            <div className="seasons__tabs" role="tablist" aria-label="Seasons">
              {SEASONS.map((s, i) => (
                <button
                  key={s.id}
                  ref={(el) => (tabs.current[i] = el)}
                  role="tab"
                  id={`season-tab-${s.id}`}
                  aria-selected={s.id === activeId}
                  aria-controls="season-panel"
                  tabIndex={s.id === activeId ? 0 : -1}
                  className={`season-tab ${s.id === activeId ? 'season-tab--on' : ''}`}
                  onClick={() => setPicked(s.id)}
                  onKeyDown={onKey}
                >
                  {s.name}
                  {s.id === current && <span className="season-tab__now">Now</span>}
                </button>
              ))}
            </div>
          </Reveal>

          <div className="seasons__panel" role="tabpanel" id="season-panel" aria-labelledby={`season-tab-${active.id}`}>
            <div className="seasons__plate">
              <AnimatePresence initial={false}>
                <motion.div
                  key={active.id}
                  className="seasons__plate-inner"
                  initial={{ clipPath: 'inset(0 0 0 100%)' }}
                  animate={{ clipPath: 'inset(0 0 0 0%)' }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.9, ease: EASE }}
                >
                  <BgVideo media={active.media} className="seasons__video" />
                </motion.div>
              </AnimatePresence>
              {active.id === current && <span className="seasons__live">In season now</span>}
            </div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active.id}
                className="seasons__copy"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: EASE }}
              >
                <h3 className="seasons__headline">{active.headline}</h3>
                <p className="seasons__body">{active.body}</p>
                <ul className="seasons__tasks">
                  {active.tasks.map((t) => (
                    <li key={t}>
                      <span className="plan__check" aria-hidden="true">
                        <Check size={14} strokeWidth={2.25} />
                      </span>
                      {t}
                    </li>
                  ))}
                </ul>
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
          <MaskHeading className="h2" id="coverage-title" lines={['Crews across the', 'Lower Mainland.']} />
          <Reveal delay={0.15}>
            <p className="coverage__intro">
              Weekly routes from the North Shore to White Rock, scheduled out of our yard in Richmond.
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
                <strong>Office &amp; equipment yard</strong>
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
const BOUNDS = { west: -123.3, east: -122.6, north: 49.37, south: 49.0 }
const MAP_W = 640
// Same pixels per degree as the width, corrected for latitude, so distances read true.
const PX_PER_DEG_LON = MAP_W / (BOUNDS.east - BOUNDS.west)
const PX_PER_DEG_LAT = PX_PER_DEG_LON / Math.cos((49.2 * Math.PI) / 180)
const MAP_H = Math.round((BOUNDS.north - BOUNDS.south) * PX_PER_DEG_LAT)
const project = ([lat, lon]) => [(lon - BOUNDS.west) * PX_PER_DEG_LON, (BOUNDS.north - lat) * PX_PER_DEG_LAT]
const PX_PER_KM = PX_PER_DEG_LAT / 111.32
const OFFICE = [49.1925, -123.158]
const PLACES = [
  ['Vancouver', [49.2827, -123.1207], 'r'],
  ['Richmond', [49.1666, -123.1336], 'b'],
  ['Burnaby', [49.2488, -122.9805], 'r'],
  ['New Westminster', [49.2057, -122.911], 'r'],
  ['North Vancouver', [49.32, -123.0724], 'r'],
  ['West Vancouver', [49.3286, -123.1602], 'l'],
  ['Coquitlam', [49.2838, -122.7932], 'r'],
  ['Port Coquitlam', [49.2628, -122.7811], 'rb'],
  ['Port Moody', [49.2849, -122.8678], 't'],
  ['Surrey', [49.1913, -122.849], 'r'],
  ['White Rock', [49.0253, -122.8026], 't'],
  ['Delta', [49.0847, -123.0587], 'r'],
  ['Langley', [49.1044, -122.66], 'l'],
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
        Rings: 10, 20, 30 km from our yard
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
        <MaskHeading className="h2" id="voices-title" lines={['What clients notice', 'after a season.']} />
        <Reveal delay={0.15}>
          <p className="voices__intro">
            Homeowners, councils, and managers tend to say the same thing: they stopped having to think about the grounds.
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
      <p className="container voices__hint">Sample reviews written for this demo. Drag the row to read more.</p>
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
          <MaskHeading className="h2" id="faq-title" lines={['Questions,', 'answered.']} />
          <Reveal delay={0.15}>
            <p className="faq__intro">
              Something we haven’t covered? Call <a href={BUSINESS.phoneHref}>{BUSINESS.phoneDisplay}</a> and you’ll reach
              someone who schedules the crews.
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
