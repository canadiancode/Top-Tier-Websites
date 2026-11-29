import { useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion'
import { Camera, Ruler, Send } from 'lucide-react'
import { CITIES, INTRO, PROCESS, SERVICES } from '../content'
import { MEDIA } from '../config'
import { BgVideo, EASE } from '../lib'
import { MaskHeading, Reveal } from './ui'

/* ---------- City marquee ---------- */
export function Marquee() {
  const row = [...CITIES, ...CITIES]
  return (
    <div className="marquee" aria-label="Service areas">
      <p className="marquee__label">Paving driveways, lots &amp; strata roads in</p>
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
          About Asphalt &amp; Paving Company
        </h2>
        <p ref={ref} className="intro__statement">
          {words.map((w, i) => (
            <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
              {w}
            </Word>
          ))}
        </p>

        <div className="intro__body">
          <motion.div
            className="intro__media"
            initial={{ clipPath: 'inset(10% 10% 10% 10% round 28px)' }}
            whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 28px)' }}
            viewport={{ once: true, margin: '0px 0px -15% 0px' }}
            transition={{ duration: 1.4, ease: EASE }}
          >
            <BgVideo media={MEDIA.rake} className="intro__video" />
            <span className="intro__media-tag">
              <Ruler size={14} strokeWidth={2} aria-hidden="true" /> Hot mix raked to grade at the edges
            </span>
          </motion.div>
          <div className="intro__points">
            {INTRO.points.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.1} className="intro__point">
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- Services: pinned plate, scrolling service list ---------- */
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
          <MaskHeading className="h2" id="services-title" lines={['Everything from', 'the dirt to', 'the paint.']} />
          <Reveal className="services__intro" delay={0.2}>
            <p>
              One crew handles the whole section, so nobody blames the layer below. Each service comes with the number
              that matters most, written into your quote.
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
                <span className="services__readout-label">On the spec sheet</span>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={SERVICES[active].spec}
                    className="services__readout-value"
                    initial={{ y: 24, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -24, opacity: 0 }}
                    transition={{ duration: 0.45, ease: EASE }}
                  >
                    {SERVICES[active].spec}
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
                  <span className="service__spec">{s.spec}</span>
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

/* ---------- Process: one job, start to finish ---------- */
export function Process() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.75', 'end 0.55'] })
  const line = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section className="process section section--dark" id="process" aria-labelledby="process-title">
      <div className="container">
        <div className="process__head">
          <MaskHeading className="h2" id="process-title" lines={['From first walk-around', 'to fresh lines.']} />
          <Reveal delay={0.15}>
            <p className="process__intro">
              Five steps, the same on a single driveway as on a forty-stall lot. The order matters: nothing gets paved
              until the ground under it has passed.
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
            <MaskHeading as="h3" className="proof__title" lines={['A record of what', 'went in the ground.']} />
            <Reveal delay={0.1}>
              <p>
                Once asphalt is down, nobody can see the base again. So we write it down: the section as built, the mix
                temperature at the screed, where water drains, and photos of each layer before it was covered.
              </p>
            </Reveal>
          </div>
          <PavingReport />
        </div>
      </div>
    </section>
  )
}

/* SAMPLE paving report: illustrative data, not a real client record. */
function PavingReport() {
  const rows = [
    ['Section as built', '100 mm base · 50 mm surface'],
    ['Base proof-roll', 'Passed · 2 soft spots replaced'],
    ['Mix at the screed', '148 °C'],
    ['Area paved', '86 m²'],
  ]
  return (
    <motion.figure
      className="report"
      initial={{ opacity: 0, y: 48, rotate: -1.2 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 1.1, ease: EASE }}
      aria-label="Sample paving report"
    >
      <header className="report__head">
        <div>
          <strong>Paving report</strong>
          <span>Driveway replacement · Coquitlam, BC</span>
        </div>
        <span className="report__tag">Sample</span>
      </header>

      <div className="report__plan" aria-hidden="true">
        <svg viewBox="0 0 320 150">
          <rect x="96" y="8" width="128" height="34" rx="3" className="report__house" />
          <text x="160" y="29" textAnchor="middle" className="report__plan-text">
            Garage
          </text>
          <path d="M104 42 H216 L232 120 H88 Z" className="report__drive" />
          <rect x="0" y="126" width="320" height="24" className="report__street" />
          <rect x="88" y="119" width="144" height="5" rx="2" className="report__drain" />
          {[124, 160, 196].map((x, i) => (
            <motion.path
              key={x}
              d={`M${x} 58 L${x + (x - 160) * 0.12} 104`}
              className="report__flow"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease: [0.65, 0, 0.35, 1], delay: 0.5 + i * 0.15 }}
            />
          ))}
          {[124, 160, 196].map((x) => (
            <path
              key={`h${x}`}
              d={`M${x + (x - 160) * 0.12 - 5} 99 L${x + (x - 160) * 0.12} 107 L${x + (x - 160) * 0.12 + 5} 99`}
              className="report__flow-head"
            />
          ))}
        </svg>
        <span className="report__plan-label">2% fall to trench drain</span>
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
        {[
          [MEDIA.base.poster, 'Base, 10:20 a.m.'],
          [MEDIA.paving.poster, 'Surface, 2:05 p.m.'],
        ].map(([src, label]) => (
          <div key={src} className="report__photo">
            <img src={src} alt="" loading="lazy" />
            <span>
              <Camera size={12} strokeWidth={2} /> {label}
            </span>
          </div>
        ))}
      </div>
      <footer className="report__foot">
        <Send size={13} strokeWidth={2} aria-hidden="true" /> Emailed with cure-care notes at 4:40 p.m.
      </footer>
    </motion.figure>
  )
}
