import { useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion'
import { Camera, Mail, Ruler } from 'lucide-react'
import { CITIES, INTRO, PROCESS, SERVICES } from '../content'
import { MEDIA } from '../config'
import { BgVideo, EASE } from '../lib'
import { MaskHeading, Reveal } from './ui'

/* ---------- City marquee ---------- */
export function Marquee() {
  const row = [...CITIES, ...CITIES]
  return (
    <div className="marquee" aria-label="Service areas">
      <p className="marquee__label">Roofing and siding crews working in</p>
      <div className="marquee__track-wrap">
        <div className="marquee__track">
          {row.map((c, i) => (
            <span key={i} className="marquee__item" aria-hidden={i >= CITIES.length}>
              {c}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ---------- Intro statement with scroll-linked word fill ---------- */
function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.5, 1])
  return (
    <span className="fill-word">
      <motion.span style={{ opacity }}>{children}</motion.span>{' '}
    </span>
  )
}

export function Intro() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] })
  const words = INTRO.statement.split(' ')

  return (
    <section className="intro section" id="about" aria-labelledby="intro-title">
      <div className="container">
        <h2 id="intro-title" className="sr-only">
          About Roofing &amp; Siding Company
        </h2>
        <p ref={ref} className="intro__statement">
          {words.map((w, i) => (
            <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
              {w}
            </Word>
          ))}
        </p>

        <div className="intro__points">
          {INTRO.points.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.1} className="intro__point">
              <span className="intro__rule" aria-hidden="true" />
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- Services: pinned video stage, scrolling service list ---------- */
export function Services() {
  const ref = useRef(null)
  const [active, setActive] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.5', 'end 0.6'] })
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const i = Math.min(SERVICES.length - 1, Math.max(0, Math.floor(v * SERVICES.length)))
    setActive((prev) => (prev === i ? prev : i))
  })
  const bar = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])
  const current = SERVICES[active]

  return (
    <section className="services section" id="services" aria-labelledby="services-title">
      <div className="container">
        <div className="services__head">
          <MaskHeading className="h2" id="services-title" lines={['Roofs, walls,', 'and everything', 'that drains them.']} />
          <Reveal className="services__intro" delay={0.2}>
            <p>
              From one cracked vent boot to a full strata re-roof, the same crews inspect, quote and install, and the same
              office picks up the phone when you call about the warranty.
            </p>
          </Reveal>
        </div>

        <div ref={ref} className="services__body">
          <div className="services__stage">
            <div className="services__frame">
              <AnimatePresence initial={false}>
                <motion.div
                  key={current.id}
                  className="services__plate"
                  initial={{ clipPath: 'inset(0 0 100% 0)', scale: 1.08 }}
                  animate={{ clipPath: 'inset(0 0 0% 0)', scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1, ease: EASE }}
                >
                  <BgVideo media={current.media} className="services__video" eager />
                </motion.div>
              </AnimatePresence>
              <div className="services__readout">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={current.specLabel}
                    className="services__readout-label"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35 }}
                  >
                    {current.specLabel}
                  </motion.span>
                </AnimatePresence>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={current.spec}
                    className="services__readout-value"
                    initial={{ y: 24, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -24, opacity: 0 }}
                    transition={{ duration: 0.45, ease: EASE }}
                  >
                    {current.spec}
                  </motion.span>
                </AnimatePresence>
                <span className="services__progress" aria-hidden="true">
                  <motion.span style={{ width: bar }} />
                </span>
              </div>
            </div>
          </div>

          <ol className="services__list">
            {SERVICES.map((s, i) => (
              <li key={s.id} className={`service ${i === active ? 'service--active' : ''}`}>
                <h3 className="service__name">{s.name}</h3>
                <p className="service__spec-label">
                  <span className="service__spec">{s.spec}</span>
                  {s.specLabel}
                </p>
                <p className="service__body">{s.body}</p>
                <div className="service__mobile-media">
                  <BgVideo media={s.media} className="services__video" />
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

/* ---------- Process: first look to final sweep ---------- */
export function Process() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.75', 'end 0.55'] })
  const line = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section className="process section section--dark" id="process" aria-labelledby="process-title">
      <div className="container">
        <div className="process__head">
          <MaskHeading className="h2" id="process-title" lines={['From first look', 'to final sweep.']} />
          <Reveal delay={0.15}>
            <p className="process__intro">
              Five steps, whether it’s a bungalow in Burnaby or a 40-unit strata in Surrey. You always know what happens
              next, and who to call about it.
            </p>
          </Reveal>
        </div>

        <div ref={ref} className="process__track">
          <div className="process__line" aria-hidden="true">
            <motion.span style={{ scaleX: line }} />
          </div>
          <ol className="process__steps">
            {PROCESS.map((s, i) => (
              <motion.li
                key={s.title}
                className="step"
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '0px 0px -12% 0px' }}
                transition={{ duration: 0.9, ease: EASE, delay: i * 0.12 }}
              >
                <span className="step__node" aria-hidden="true" />
                <h3 className="step__title">{s.title}</h3>
                <p className="step__body">{s.body}</p>
              </motion.li>
            ))}
          </ol>
        </div>

        <div className="proof">
          <div className="proof__copy">
            <MaskHeading as="h3" className="proof__title" lines={['An inspection you', 'can actually read.']} />
            <Reveal delay={0.1}>
              <p>
                Every quote starts with a report like this one: measurements, roof age and pitch, what’s failing and why,
                and time-stamped photos. Share it with your council, your insurer, or the next roofer you ask for a price.
              </p>
            </Reveal>
          </div>
          <InspectionReport />
        </div>
      </div>
    </section>
  )
}

/* SAMPLE inspection report: illustrative data, not a real client record. */
const FINDINGS = [
  { n: 1, x: 150, y: 44, text: 'Cracked vent boot, north slope' },
  { n: 2, x: 222, y: 52, text: 'Moss lifting shingle tabs' },
  { n: 3, x: 104, y: 98, text: 'Gap in chimney step flashing' },
]

function InspectionReport() {
  const rows = [
    ['Roof area', '24.6 squares'],
    ['Pitch', '6/12 main · 3/12 porch'],
    ['Current roof', '3-tab asphalt, 2 layers'],
    ['Estimated age', '22 years'],
  ]
  return (
    <motion.figure
      className="report"
      initial={{ opacity: 0, y: 48, rotate: -1.2 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 1.1, ease: EASE }}
      aria-label="Sample roof inspection report"
    >
      <header className="report__head">
        <div>
          <strong>Roof inspection report</strong>
          <span>Detached house · Burnaby, BC</span>
        </div>
        <span className="report__tag">Sample</span>
      </header>

      <div className="report__plan" aria-hidden="true">
        <svg viewBox="0 0 320 150">
          <path className="report__grid" d="M0 50H320M0 100H320M80 0V150M160 0V150M240 0V150" />
          {/* Hip roof plan: four planes meeting a ridge, plus a low porch roof */}
          <path className="report__plane report__plane--n" d="M60 22H260L210 75H110Z" />
          <path className="report__plane report__plane--s" d="M60 128H260L210 75H110Z" />
          <path className="report__plane report__plane--w" d="M60 22V128L110 75Z" />
          <path className="report__plane report__plane--e" d="M260 22V128L210 75Z" />
          <path className="report__porch" d="M84 128H156V144H84Z" />
          <path className="report__ridge" d="M110 75H210M60 22 110 75 60 128M260 22 210 75 260 128" />
          {FINDINGS.map((f, i) => (
            <motion.g
              key={f.n}
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: EASE, delay: 0.6 + i * 0.18 }}
              style={{ transformOrigin: `${f.x}px ${f.y}px` }}
            >
              <circle cx={f.x} cy={f.y} r="10" className="report__pin" />
              <text x={f.x} y={f.y + 4} textAnchor="middle" className="report__pin-n">
                {f.n}
              </text>
            </motion.g>
          ))}
        </svg>
        <span className="report__plan-label">
          <Ruler size={13} strokeWidth={2} /> Measured plan · 2,460 sq ft
        </span>
      </div>

      <dl className="report__rows">
        {rows.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>

      <ol className="report__findings">
        {FINDINGS.map((f) => (
          <li key={f.n}>
            <span className="report__findings-n" aria-hidden="true">
              {f.n}
            </span>
            {f.text}
          </li>
        ))}
      </ol>

      <div className="report__photos">
        {[MEDIA.repair.poster, MEDIA.deck.poster].map((src, i) => (
          <div key={src} className="report__photo">
            <img src={src} alt="" loading="lazy" />
            <span>
              <Camera size={12} strokeWidth={2} /> {['Finding 2 · 10:41 a.m.', 'Attic deck · 10:58 a.m.'][i]}
            </span>
          </div>
        ))}
      </div>
      <footer className="report__foot">
        <Mail size={13} strokeWidth={2} aria-hidden="true" /> Sent with the itemized quote, two days after the visit.
      </footer>
    </motion.figure>
  )
}
