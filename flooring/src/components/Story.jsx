import { useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion'
import { Camera, Droplets, Ruler } from 'lucide-react'
import { CITIES, INTRO, PROCESS, SERVICES } from '../content'
import { MEDIA } from '../config'
import { BgVideo, EASE } from '../lib'
import { MaskHeading, Reveal } from './ui'

/* ---------- City marquee ---------- */
export function Marquee() {
  const row = [...CITIES, ...CITIES]
  return (
    <div className="marquee" aria-label="Service areas">
      <p className="marquee__label">Measuring and installing floors in</p>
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
          About Flooring Company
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

/* ---------- Services: pinned media, scrolling list with the spec each one is held to ---------- */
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
          <MaskHeading className="h2" id="services-title" lines={['Five services.', 'One standard', 'underfoot.']} />
          <Reveal className="services__intro" delay={0.2}>
            <p>
              Every floor we supply or install is held to a number, not a promise. Here’s what each job includes and the
              spec we check before calling it done.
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
                  initial={{ clipPath: 'inset(0 100% 0 0)', scale: 1.06 }}
                  animate={{ clipPath: 'inset(0 0% 0 0)', scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1, ease: EASE }}
                >
                  <BgVideo media={current.media} className="services__video" eager />
                </motion.div>
              </AnimatePresence>
              <div className="services__readout">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={current.id}
                    className="services__readout-label"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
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
                <h3 className="service__name">
                  {s.name}
                  <span className="service__spec">
                    <span className="sr-only">Spec: </span>
                    {s.spec}
                  </span>
                </h3>
                <p className="service__spec-label">{s.specLabel}</p>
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

/* ---------- Process: from samples to walkthrough ---------- */
export function Process() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.75', 'end 0.55'] })
  const line = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section className="process section section--dark" id="process" aria-labelledby="process-title">
      <div className="container">
        <div className="process__head">
          <MaskHeading className="h2" id="process-title" lines={['From sample board', 'to final walkthrough.']} />
          <Reveal delay={0.15}>
            <p className="process__intro">
              Five steps, the same on a one-room condo as on a whole house. Most of the work that makes a floor last
              happens before install day.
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
                <span className="step__node" aria-hidden="true">
                  {i + 1}
                </span>
                <h3 className="step__title">{s.title}</h3>
                <p className="step__body">{s.body}</p>
              </motion.li>
            ))}
          </ol>
        </div>

        <div className="proof">
          <div className="proof__copy">
            <MaskHeading as="h3" className="proof__title" lines={['The readings,', 'in writing.']} />
            <Reveal delay={0.1}>
              <p>
                Every install ends with a short report: the moisture readings we took, where we levelled, how long the
                boards acclimated and at what humidity, the underlay we used, and photos of the finished rooms. Keep it
                with your warranty papers, or hand it to your strata.
              </p>
            </Reveal>
          </div>
          <InstallReport />
        </div>
      </div>
    </section>
  )
}

/* SAMPLE install report: illustrative data, not a real client record. */
function InstallReport() {
  const rows = [
    ['Area installed', '642 sq ft'],
    ['Subfloor', 'Concrete, 78% RH'],
    ['Flatness', '2 low spots levelled'],
    ['Acclimation', '72 h at 21 °C / 41% RH'],
    ['Underlay', 'Acoustic, strata-approved'],
  ]
  return (
    <motion.figure
      className="report"
      initial={{ opacity: 0, y: 48, rotate: -1.2 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 1.1, ease: EASE }}
      aria-label="Sample install report"
    >
      <header className="report__head">
        <div>
          <strong>Install report</strong>
          <span>Condo · Burnaby, BC · Engineered oak</span>
        </div>
        <span className="report__tag">Sample</span>
      </header>

      <div className="report__plan" aria-hidden="true">
        <svg viewBox="0 0 320 150" preserveAspectRatio="xMidYMid meet">
          <defs>
            <pattern id="report-planks" width="40" height="10" patternUnits="userSpaceOnUse">
              <rect width="40" height="10" className="report__plank" />
              <path d="M0 9.5H40M26 0V10" className="report__joint" />
            </pattern>
          </defs>
          <path d="M14 14H196V62H306V136H14Z" className="report__room" fill="url(#report-planks)" />
          <path d="M196 14V62M14 80H120V136" className="report__wall" />
          <motion.circle
            cx="78"
            cy="44"
            r="11"
            className="report__spot"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.6 }}
          />
          <motion.circle
            cx="238"
            cy="104"
            r="9"
            className="report__spot"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.8 }}
          />
        </svg>
        <span className="report__plan-label">
          <Ruler size={13} strokeWidth={2} /> 2 rooms · hall · levelled spots marked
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
        {[MEDIA.measure.poster, MEDIA.hardwood.poster].map((src, i) => (
          <div key={src} className="report__photo">
            <img src={src} alt="" loading="lazy" />
            <span>
              <Camera size={12} strokeWidth={2} /> {['Day 1 · measure', 'Day 3 · finished'][i]}
            </span>
          </div>
        ))}
      </div>
      <footer className="report__foot">
        <Droplets size={13} strokeWidth={2} aria-hidden="true" /> In-situ RH probe and pin meter readings attached
      </footer>
    </motion.figure>
  )
}
