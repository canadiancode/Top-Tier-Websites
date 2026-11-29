import { useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion'
import { Camera, FileCheck2, Ruler } from 'lucide-react'
import { CITIES, INTRO, PROCESS, SERVICES } from '../content'
import { MEDIA } from '../config'
import { BgVideo, EASE } from '../lib'
import { MaskHeading, Reveal } from './ui'

/* ---------- City marquee ---------- */
export function Marquee() {
  const row = [...CITIES, ...CITIES]
  return (
    <div className="marquee" aria-label="Service areas">
      <p className="marquee__label">Digging, draining &amp; grading lots in</p>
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
          About Excavation Company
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

/* ---------- Services: pinned media, scrolling service list with typical depth ---------- */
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
          <MaskHeading className="h2" id="services-title" lines={['Five kinds of dig.', 'One crew for all', 'of them.']} />
          <Reveal className="services__intro" delay={0.2}>
            <p>
              From a strip of topsoil to a three-metre basement, every service below is quoted from a site visit, cut to
              grade, and finished with backfill and clean-up included.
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
                  initial={{ clipPath: 'inset(0 0 100% 0)', scale: 1.08 }}
                  animate={{ clipPath: 'inset(0 0 0% 0)', scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1, ease: EASE }}
                >
                  <BgVideo media={SERVICES[active].media} className="services__video" eager />
                </motion.div>
              </AnimatePresence>
              <div className="services__readout">
                <span className="services__readout-label">Typical depth</span>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={SERVICES[active].depth}
                    className="services__readout-value"
                    initial={{ y: 24, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -24, opacity: 0 }}
                    transition={{ duration: 0.45, ease: EASE }}
                  >
                    {SERVICES[active].depth}
                  </motion.span>
                </AnimatePresence>
                <span className="services__progress" aria-hidden="true">
                  <motion.span style={{ height: bar }} />
                </span>
              </div>
            </div>
          </div>

          <ol className="services__list">
            {SERVICES.map((s, i) => (
              <li key={s.id} className={`service ${i === active ? 'service--active' : ''}`}>
                <h3 className="service__name">{s.name}</h3>
                <p className="service__meta">
                  <span className="service__depth">
                    <span className="sr-only">Typical depth: </span>
                    {s.depth}
                  </span>
                  <span className="service__depth-label">{s.depthLabel}</span>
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

/* ---------- Process: from first call to final grade ---------- */
export function Process() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.75', 'end 0.55'] })
  const line = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section className="process section section--dark" id="process" aria-labelledby="process-title">
      <div className="container">
        <div className="process__head">
          <MaskHeading className="h2" id="process-title" lines={['From first call', 'to final grade.']} />
          <Reveal delay={0.15}>
            <p className="process__intro">
              Five steps, the same on every job. The paperwork happens before the machines arrive, so dig days are about
              digging.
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
            <MaskHeading as="h3" className="proof__title" lines={['A dig report, not', 'just an invoice.']} />
            <Reveal delay={0.1}>
              <p>
                At handover you get a record of the job: the locate ticket, what was marked, how deep we went, how much
                soil left and where it went, and how the backfill was placed. It’s the file your engineer, inspector or
                buyer will ask for.
              </p>
            </Reveal>
          </div>
          <DigReport />
        </div>
      </div>
    </section>
  )
}

/* SAMPLE dig report: illustrative data, not a real client record. */
function DigReport() {
  const rows = [
    ['Locate ticket', 'Filed 3 business days ahead'],
    ['Lines marked', 'Gas · water · comms'],
    ['Soil exported', '212 m³ · 19 loads'],
    ['Backfill', '300 mm lifts, compacted'],
  ]
  return (
    <motion.figure
      className="report"
      initial={{ opacity: 0, y: 48, rotate: -1.2 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 1.1, ease: EASE }}
      aria-label="Sample dig report"
    >
      <header className="report__head">
        <div>
          <strong>Dig report</strong>
          <span>Laneway house · Burnaby, BC</span>
        </div>
        <span className="report__tag">Sample</span>
      </header>

      <div className="report__section" aria-hidden="true">
        <svg viewBox="0 0 320 150" preserveAspectRatio="none">
          <rect x="0" y="0" width="320" height="150" className="report__soil" />
          <rect x="0" y="34" width="320" height="10" className="report__topsoil" />
          <rect x="0" y="96" width="320" height="54" className="report__till" />
          <rect x="0" y="0" width="320" height="34" className="report__sky" />
          <path d="M84 50 L84 124 L236 124 L236 34 L72 34 L72 50Z" className="report__hole" />
          <motion.path
            className="report__cut"
            d="M60 34 L72 34 L72 50 L84 50 L84 124 L236 124 L236 34 L260 34"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2.2, ease: [0.65, 0, 0.35, 1], delay: 0.4 }}
          />
          <path className="report__grade" d="M0 34 H320" />
          <path className="report__gas" d="M0 58 H52" />
          <circle cx="56" cy="58" r="4" className="report__gas-pipe" />
          <path className="report__dim" d="M286 34 V124 M280 34 H292 M280 124 H292" />
        </svg>
        <span className="report__depth">
          <Ruler size={13} strokeWidth={2} /> Max depth 2.85&nbsp;m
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
        {[MEDIA.basement.poster, MEDIA.clearing.poster].map((src, i) => (
          <div key={src} className="report__photo">
            <img src={src} alt="" loading="lazy" />
            <span>
              <Camera size={12} strokeWidth={2} /> {['Day 2 · 9:40 a.m.', 'Handover · 3:15 p.m.'][i]}
            </span>
          </div>
        ))}
      </div>
      <footer className="report__foot">
        <FileCheck2 size={13} strokeWidth={2} aria-hidden="true" /> 19 load tickets attached · sent to the owner and engineer
      </footer>
    </motion.figure>
  )
}
