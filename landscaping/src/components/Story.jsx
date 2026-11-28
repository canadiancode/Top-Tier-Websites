import { useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion'
import { CITIES, INTRO, PROCESS, SERVICES } from '../content'
import { MEDIA } from '../config'
import { BgVideo, EASE } from '../lib'
import { MaskHeading, Reveal } from './ui'
import { Camera, Check, Mail, MapPinned } from 'lucide-react'

/* ---------- City marquee ---------- */
export function Marquee() {
  const row = [...CITIES, ...CITIES]
  return (
    <div className="marquee" aria-label="Service areas">
      <p className="marquee__label">Caring for homes, stratas &amp; commercial sites in</p>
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
          About Landscaping Company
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

/* ---------- Services: pinned media, scrolling service list ---------- */
export function Services() {
  const ref = useRef(null)
  const [active, setActive] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.5', 'end 0.6'] })
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const i = Math.min(SERVICES.length - 1, Math.max(0, Math.floor(v * SERVICES.length)))
    setActive((prev) => (prev === i ? prev : i))
  })
  const bar = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  return (
    <section className="services section" id="services" aria-labelledby="services-title">
      <div className="container">
        <div className="services__head">
          <MaskHeading
            className="h2"
            id="services-title" lines={['Six services.', 'One crew.', 'Every week.']}
          />
          <Reveal className="services__intro" delay={0.2}>
            <p>
              Most sites need a little of everything, timed to the season. Each service below can run on its own or as
              part of a year-round care plan with one crew and one price.
            </p>
          </Reveal>
        </div>

        <div ref={ref} className="services__body">
          <div className="services__stage">
            <div className="services__frame">
              <AnimatePresence initial={false}>
                <motion.div
                  key={SERVICES[active].id}
                  className="services__plate"
                  initial={{ clipPath: 'inset(100% 0 0 0)', scale: 1.08 }}
                  animate={{ clipPath: 'inset(0% 0 0 0)', scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1, ease: EASE }}
                >
                  <BgVideo media={SERVICES[active].media} className="services__video" eager />
                </motion.div>
              </AnimatePresence>
              <div className="services__readout">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={SERVICES[active].id}
                    className="services__readout-swap"
                    initial={{ y: 24, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -24, opacity: 0 }}
                    transition={{ duration: 0.45, ease: EASE }}
                  >
                    <span className="services__readout-label">{SERVICES[active].metricLabel}</span>
                    <span className="services__readout-value">{SERVICES[active].metric}</span>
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
                <h3 className="service__name">
                  {s.name}
                  <span className="service__trigger">
                    <span className="sr-only">{s.metricLabel}: </span>
                    {s.metric}
                  </span>
                </h3>
                <p className="service__trigger-label">{s.tagline}</p>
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


/* ---------- Process: from site walk to season review ---------- */
export function Process() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.75', 'end 0.55'] })
  const line = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section className="process section section--dark" id="process" aria-labelledby="process-title">
      <div className="container">
        <div className="process__head">
          <MaskHeading className="h2" id="process-title" lines={['How a season of care', 'runs at your property.']} />
          <Reveal delay={0.15}>
            <p className="process__intro">
              From the first walk around the site to the review at the end of the year, you always know what was done,
              what’s next, and what it costs.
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
            <MaskHeading as="h3" className="proof__title" lines={['Notes your council', 'can actually use.']} />
            <Reveal delay={0.1}>
              <p>
                Every visit ends with a short record: when the crew was on site, which areas were worked, what changed in
                the irrigation, and photos of the finished beds. Forward it to owners, keep it for the AGM, or file it
                for the insurer.
              </p>
            </Reveal>
          </div>
          <VisitNotes />
        </div>
      </div>
    </section>
  )
}

/* SAMPLE visit notes: illustrative data, not a real client record. */
const ZONES = [
  { id: 'a', d: 'M16 18H128V74H16Z', label: 'Front lawn', done: true },
  { id: 'b', d: 'M140 18H304V52H140Z', label: 'Entry beds', done: true },
  { id: 'c', d: 'M140 64H232V132H140Z', label: 'Courtyard', done: true },
  { id: 'd', d: 'M244 64H304V132H244Z', label: 'Hedge line', done: false },
  { id: 'e', d: 'M16 86H128V132H16Z', label: 'Rear lawn', done: true },
]

function VisitNotes() {
  const rows = [
    ['On site', '8:10 – 10:25 a.m.'],
    ['Completed', 'Leaf round 3 · edge & blow'],
    ['Irrigation', 'Zones 1–6 blown out'],
    ['Next visit', 'Thu, Dec 11 · dormant pruning'],
  ]
  return (
    <motion.figure
      className="report"
      initial={{ opacity: 0, y: 48, rotate: -1.2 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 1.1, ease: EASE }}
      aria-label="Sample visit notes"
    >
      <header className="report__head">
        <div>
          <strong>Visit notes</strong>
          <span>Townhouse strata · Burnaby, BC</span>
        </div>
        <span className="report__tag">Sample</span>
      </header>

      <div className="report__map" aria-hidden="true">
        <svg viewBox="0 0 320 150" preserveAspectRatio="none">
          {ZONES.map((z, i) => (
            <motion.path
              key={z.id}
              d={z.d}
              className={`report__zone ${z.done ? 'report__zone--done' : ''}`}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: EASE, delay: 0.4 + i * 0.18 }}
            />
          ))}
        </svg>
        <span className="report__map-label">
          <MapPinned size={13} strokeWidth={2} /> 4 of 5 areas done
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

      <div className="report__photos">
        {[MEDIA.frost.poster, MEDIA.trimming.poster].map((src, i) => (
          <div key={src} className="report__photo">
            <img src={src} alt="" loading="lazy" width="640" height="360" />
            <span>
              <Camera size={12} strokeWidth={2} /> {['8:42 a.m.', '10:19 a.m.'][i]}
            </span>
          </div>
        ))}
      </div>
      <p className="report__note">
        <Check size={14} strokeWidth={2.25} aria-hidden="true" /> Hedge line left for the Dec 11 pruning visit.
      </p>
      <footer className="report__foot">
        <Mail size={13} strokeWidth={2} aria-hidden="true" /> Emailed to the strata manager at 10:41 a.m.
      </footer>
    </motion.figure>
  )
}
