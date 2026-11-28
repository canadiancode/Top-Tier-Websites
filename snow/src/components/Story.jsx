import { useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion'
import { CITIES, INTRO, PROCESS, SERVICES } from '../content'
import { MEDIA } from '../config'
import { BgVideo, EASE } from '../lib'
import { MaskHeading, Reveal } from './ui'
import { Camera, MapPin, Navigation } from 'lucide-react'

/* ---------- City marquee ---------- */
export function Marquee() {
  const row = [...CITIES, ...CITIES]
  return (
    <div className="marquee" aria-label="Service areas">
      <p className="marquee__label">Serving strata &amp; commercial properties in</p>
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
          About Snow Removal Company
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

/* ---------- Services: pinned media, scrolling dispatch rules ---------- */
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
            id="services-title" lines={['Five services.', 'Clear triggers.', 'No phone tag.']}
          />
          <Reveal className="services__intro" delay={0.2}>
            <p>
              You shouldn’t have to call us when it snows. Every service below is dispatched automatically the moment the
              forecast or the ground reaches its threshold.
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
                <span className="services__readout-label">Dispatch trigger</span>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={SERVICES[active].trigger}
                    className="services__readout-value"
                    initial={{ y: 24, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -24, opacity: 0 }}
                    transition={{ duration: 0.45, ease: EASE }}
                  >
                    {SERVICES[active].trigger}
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
                    <span className="sr-only">Triggered at </span>
                    {s.trigger}
                  </span>
                </h3>
                <p className="service__trigger-label">{s.triggerLabel}</p>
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

/* ---------- Process: a storm night, step by step ---------- */
export function Process() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.75', 'end 0.55'] })
  const line = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section className="process section section--dark" id="process" aria-labelledby="process-title">
      <div className="container">
        <div className="process__head">
          <MaskHeading className="h2" id="process-title" lines={['How a storm night', 'runs at your property.']} />
          <Reveal delay={0.15}>
            <p className="process__intro">
              From the first forecast alert to the visit report in your inbox, every step happens without anyone on your
              team lifting a finger.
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
            <MaskHeading as="h3" className="proof__title" lines={['Proof you can hand', 'to your council.']} />
            <Reveal delay={0.1}>
              <p>
                Every visit produces a time-stamped record: when the crew arrived and left, the GPS route they took, what
                was applied, and photos of the finished site. It’s ready the moment an owner, council, or insurer asks.
              </p>
            </Reveal>
          </div>
          <VisitReport />
        </div>
      </div>
    </section>
  )
}

/* SAMPLE visit report: illustrative data, not a real client record. */
function VisitReport() {
  const rows = [
    ['Trigger', '3.4\u00a0cm overnight, −2\u00a0°C'],
    ['Arrived', '4:12 a.m.'],
    ['Completed', '5:06 a.m.'],
    ['Applied', 'Full clear · eco melt · road salt'],
  ]
  return (
    <motion.figure
      className="report"
      initial={{ opacity: 0, y: 48, rotate: -1.2 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 1.1, ease: EASE }}
      aria-label="Sample visit report"
    >
      <header className="report__head">
        <div>
          <strong>Visit report</strong>
          <span>Strata site · Richmond, BC</span>
        </div>
        <span className="report__tag">Sample</span>
      </header>

      <div className="report__map" aria-hidden="true">
        <svg viewBox="0 0 320 150" preserveAspectRatio="none">
          <path className="report__grid" d="M0 50H320M0 100H320M80 0V150M160 0V150M240 0V150" />
          <rect x="132" y="38" width="122" height="78" rx="6" className="report__lot" />
          <motion.path
            className="report__route"
            d="M18 128 C 60 126, 70 92, 112 90 S 140 46, 150 46 L 236 46 L 236 108 L 150 108 L 150 70 L 220 70"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2.4, ease: [0.65, 0, 0.35, 1], delay: 0.4 }}
          />
          <circle cx="18" cy="128" r="5" className="report__start" />
          <circle cx="220" cy="70" r="6" className="report__end" />
        </svg>
        <span className="report__map-label">
          <Navigation size={13} strokeWidth={2} /> GPS route · 2.1 km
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
        {[MEDIA.shovel.poster, MEDIA.lot.poster].map((src, i) => (
          <div key={src} className="report__photo">
            <img src={src} alt="" loading="lazy" />
            <span>
              <Camera size={12} strokeWidth={2} /> {['4:15 a.m.', '5:04 a.m.'][i]}
            </span>
          </div>
        ))}
      </div>
      <footer className="report__foot">
        <MapPin size={13} strokeWidth={2} aria-hidden="true" /> Emailed to the on-site contact at 5:09 a.m.
      </footer>
    </motion.figure>
  )
}
