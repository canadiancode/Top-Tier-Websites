import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useMotionValueEvent, useScroll, useTransform } from 'framer-motion'
import { Check, MapPin, Plus, Quote } from 'lucide-react'
import { BUSINESS, MEDIA } from '../config'
import { FAQS, LAYERS, PLANS, SECTIONS, STANDARDS, TESTIMONIALS } from '../content'
import { BgVideo, EASE, useQuote, useSmoothScroll } from '../lib'
import { Button, MaskHeading, Reveal } from './ui'

/* ---------- Pricing approach ---------- */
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
          <MaskHeading className="h2" id="plans-title" lines={['Three ways to price it.', 'All of them in writing.']} />
          <Reveal delay={0.15}>
            <p className="plans__intro">
              Every option starts with the same free site visit and the same written cross-section. What changes is how
              the work is measured and billed.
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
                  {p.featured && <span className="plan__badge">For stratas</span>}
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
        <BgVideo media={MEDIA.aerial} className="standards__video" />
      </motion.div>
      <div className="standards__shade" aria-hidden="true" />
      <div className="container standards__inner">
        <MaskHeading className="h2 standards__title" id="standards-title" lines={['Why owners and councils', 'call us back.']} />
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

/* ---------- The section beneath (signature) ----------
   Pick a use; scroll to lay the section from the native soil up. On wide screens
   the stage is pinned and each stretch of scroll places one layer. On narrow
   screens and under reduced motion the layers simply build once in view. */
const RULER_MARKS = [100, 200, 300, 400, 500, 600]

function useSectionMode() {
  const [mode, setMode] = useState('static')
  useEffect(() => {
    const wide = window.matchMedia('(min-width: 961px)')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setMode(wide.matches && !reduced.matches ? 'pinned' : 'static')
    update()
    wide.addEventListener('change', update)
    reduced.addEventListener('change', update)
    return () => {
      wide.removeEventListener('change', update)
      reduced.removeEventListener('change', update)
    }
  }, [])
  return mode
}

export function CrossSection() {
  const [sectionId, setSectionId] = useState('parking')
  const section = SECTIONS.find((s) => s.id === sectionId)
  const topDown = [...section.layers, ['subgrade', null]]
  const steps = topDown.length // layers placed bottom-up, subgrade first

  const mode = useSectionMode()
  const trackRef = useRef(null)
  const stageRef = useRef(null)
  const inView = useInView(stageRef, { once: true, margin: '0px 0px -20% 0px' })
  // Prerendered HTML shows the full section; the client then builds it with scroll.
  const [placed, setPlaced] = useState(99)
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start start', 'end end'] })

  const fromProgress = (v) => 1 + Math.min(4, Math.ceil(Math.max(0, Math.min(1, v / 0.82)) * 4))

  useEffect(() => {
    if (mode === 'pinned') setPlaced(fromProgress(scrollYProgress.get()))
  }, [mode, scrollYProgress])

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    if (mode !== 'pinned') return
    const n = fromProgress(v)
    setPlaced((p) => (p === n ? p : n))
  })

  // Narrow screens: lay the layers one after another once the stage is in view.
  useEffect(() => {
    if (mode !== 'static') return
    if (!inView) {
      setPlaced(0)
      return
    }
    let n = 0
    const id = setInterval(() => {
      n += 1
      setPlaced(n)
      if (n >= 5) clearInterval(id)
    }, 260)
    return () => clearInterval(id)
  }, [mode, inView])

  // index from the bottom: subgrade 0, then upward
  const isPlaced = (topIndex) => steps - 1 - topIndex < placed
  const total = topDown.reduce((sum, [, mm], i) => (mm && isPlaced(i) ? sum + mm : sum), 0)
  const currentTop = topDown.findIndex((_, i) => isPlaced(i))

  return (
    <section className="xsec section" id="section" aria-labelledby="xsec-title">
      <div className="container">
        <div className="xsec__head">
          <MaskHeading className="h2" id="xsec-title" lines={['What’s under', 'your asphalt.']} />
          <Reveal delay={0.15}>
            <p className="xsec__intro">
              A surface is only as good as what holds it up. Choose how the pavement will be used, then scroll to lay
              the section from the native soil up. These are typical depths; yours are set by the soil and the loads on
              your site.
            </p>
          </Reveal>
        </div>
      </div>

      <div ref={trackRef} className={`xsec__track xsec__track--${mode}`}>
        <div className="xsec__pin">
          <div className="container xsec__grid">
            <div className="xsec__controls">
              <div className="xsec__tabs" role="group" aria-label="Choose a use">
                {SECTIONS.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    className={`xsec__tab ${s.id === sectionId ? 'is-on' : ''}`}
                    aria-pressed={s.id === sectionId}
                    onClick={() => setSectionId(s.id)}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
              <p className="xsec__use">{section.use}</p>

              <div className="xsec__total">
                <span className="xsec__total-label">Section depth above native soil</span>
                <span className="xsec__total-value" aria-live="polite">
                  {total}
                  <small> mm</small>
                </span>
              </div>

              <ol className="xsec__legend">
                {topDown.map(([key, mm], i) => (
                  <li
                    key={key}
                    className={`xsec__item ${isPlaced(i) ? 'is-placed' : ''} ${i === currentTop ? 'is-current' : ''}`}
                  >
                    <span className={`xsec__swatch layer--${key}`} aria-hidden="true" />
                    <div>
                      <p className="xsec__item-head">
                        <strong>{LAYERS[key].name}</strong>
                        <span>{mm ? `${mm} mm` : 'Proof-rolled'}</span>
                      </p>
                      <p className="xsec__item-material">{LAYERS[key].material}</p>
                      <p className="xsec__item-role">{LAYERS[key].role}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div ref={stageRef} className="xsec__stage" role="img" aria-label={`Cross-section for ${section.label}: ${section.layers.map(([k, mm]) => `${LAYERS[k].name} ${mm} mm`).join(', ')}, on native subgrade.`}>
              <div className="xsec__ruler" aria-hidden="true">
                {RULER_MARKS.map((m) => (
                  <span key={m} style={{ bottom: `calc(var(--mm) * ${m})` }}>
                    {m}
                  </span>
                ))}
              </div>
              <div className="xsec__stack" aria-hidden="true">
                <span className="xsec__level" style={{ bottom: `calc(var(--mm) * ${total} + var(--subgrade))` }}>
                  <span>{total} mm</span>
                </span>
                {topDown.map(([key, mm], i) => {
                  const on = isPlaced(i)
                  return (
                    <div
                      key={key}
                      className={`xsec__layer layer--${key} ${on ? 'is-placed' : ''}`}
                      style={{ height: on ? (mm ? `calc(var(--mm) * ${mm})` : 'var(--subgrade)') : 0 }}
                    >
                      {key === 'surface' && section.paint && <span className="xsec__paint" />}
                      <span className="xsec__layer-name">{LAYERS[key].name}</span>
                      <span className="xsec__layer-depth">{mm ? `${mm} mm` : 'Native soil'}</span>
                    </div>
                  )
                })}
              </div>
            </div>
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
              From the North Shore to White Rock, with our yard and estimating office in Richmond.
            </p>
          </Reveal>
        </div>

        <div className="coverage__grid">
          <ul className="coverage__cities">
            {PLACES.map(([name], i) => (
              <motion.li
                key={name}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: EASE, delay: i * 0.035 }}
              >
                <span className="coverage__dot" aria-hidden="true" />
                {name}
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
                <strong>Yard &amp; estimating office</strong>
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
const MAP_H = 448
const BOUNDS = { west: -123.29, east: -122.52, north: 49.37, south: 49.0 }
const project = ([lat, lon]) => [
  ((lon - BOUNDS.west) / (BOUNDS.east - BOUNDS.west)) * MAP_W,
  ((BOUNDS.north - lat) / (BOUNDS.north - BOUNDS.south)) * MAP_H,
]
const PX_PER_KM = MAP_W / ((BOUNDS.east - BOUNDS.west) * 111.32 * Math.cos((49.2 * Math.PI) / 180))
const OFFICE = [49.1925, -123.158]
const PLACES = [
  ['Vancouver', [49.2827, -123.1207], 'r'],
  ['Burnaby', [49.2488, -122.9805], 'r'],
  ['Richmond', [49.1666, -123.1336], 'b'],
  ['New Westminster', [49.2057, -122.911], 'l'],
  ['North Vancouver', [49.32, -123.0724], 'r'],
  ['West Vancouver', [49.3286, -123.1602], 'l'],
  ['Coquitlam', [49.2838, -122.7932], 't'],
  ['Port Coquitlam', [49.2628, -122.7811], 'rb'],
  ['Port Moody', [49.2849, -122.8678], 'l'],
  ['Surrey', [49.1913, -122.849], 'r'],
  ['Delta', [49.0847, -123.0587], 'r'],
  ['Langley', [49.1044, -122.66], 'l'],
  ['White Rock', [49.0253, -122.8026], 'r'],
  ['Maple Ridge', [49.2194, -122.5984], 'b'],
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
      aria-label={`Service area map: ${PLACES.length} Lower Mainland cities around the Richmond yard`}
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
        Rings: 10, 20, 30 km from the yard
      </text>
      <circle cx={ox} cy={oy} r="16" className="cmap__office-halo" />
      <rect x={ox - 7} y={oy - 7} width="14" height="14" rx="3" className="cmap__office" />
    </svg>
  )
}

/* ---------- Testimonials (SAMPLE content, see content.js) ---------- */
export function Testimonials() {
  const trackRef = useRef(null)
  return (
    <section className="voices section section--stone" aria-labelledby="voices-title">
      <div className="container voices__head">
        <MaskHeading className="h2" id="voices-title" lines={['Still flat', 'winters later.']} />
        <Reveal delay={0.15}>
          <p className="voices__intro">
            Homeowners, councils and site managers on what it was like to have us on their property.
          </p>
        </Reveal>
      </div>
      <div className="voices__viewport" ref={trackRef}>
        <motion.ul
          className="voices__track"
          drag="x"
          dragConstraints={trackRef}
          dragElastic={0.08}
          aria-label="Client testimonials (samples)"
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
      <p className="container voices__hint">Sample reviews shown for layout. Drag to read more.</p>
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
              Something else on your mind? Call <a href={BUSINESS.phoneHref}>{BUSINESS.phoneDisplay}</a> and you’ll reach
              the estimator who would walk your site.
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
