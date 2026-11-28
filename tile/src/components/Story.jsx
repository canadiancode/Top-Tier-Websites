import { useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion'
import { Camera, Droplets, FileCheck2 } from 'lucide-react'
import { CITIES, INTRO, PROCESS, SERVICES } from '../content'
import { MEDIA } from '../config'
import { BgVideo, EASE } from '../lib'
import { MaskHeading, Reveal, useRevealed } from './ui'

/* ---------- City marquee ---------- */
export function Marquee() {
  const row = [...CITIES, ...CITIES]
  return (
    <div className="marquee" aria-label="Service areas">
      <p className="marquee__label">Setting tile and stone in homes and buildings across</p>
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
  const opacity = useTransform(progress, range, [0.32, 1])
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
          About Tile &amp; Stone Company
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
              <span className="intro__joint" aria-hidden="true">
                <span />
                <span />
              </span>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- Services: pinned media, scrolling list with the standard each one is held to ---------- */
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
          <MaskHeading className="h2" id="services-title" lines={['Every room that', 'takes tile, held to', 'a number.']} />
          <Reveal className="services__intro" delay={0.2}>
            <p>
              Showers, floors, backsplashes, porcelain panels and natural stone. Each one has a standard we measure against,
              and we tell you what it is before we start.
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
                  initial={{ clipPath: 'inset(0 100% 0 0)', scale: 1.06 }}
                  animate={{ clipPath: 'inset(0 0% 0 0)', scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1, ease: EASE }}
                >
                  <BgVideo media={SERVICES[active].media} className="services__video" eager />
                </motion.div>
              </AnimatePresence>
              <div className="services__readout">
                <span className="services__readout-label">Our standard</span>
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
                <span className="services__readout-caption">{SERVICES[active].specLabel}</span>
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

/* ---------- Process: from first visit to handover ---------- */
export function Process() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.75', 'end 0.55'] })
  const line = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section className="process section section--dark" id="process" aria-labelledby="process-title">
      <div className="container">
        <div className="process__head">
          <MaskHeading className="h2" id="process-title" lines={['Five steps, and', 'you approve the', 'layout first.']} />
          <Reveal delay={0.15}>
            <p className="process__intro">
              No tile goes down until you’ve seen where every cut will land. After that, each stage is checked and written
              down before the next one covers it up.
            </p>
          </Reveal>
        </div>

        <div ref={ref} className="process__track">
          <div className="process__line" aria-hidden="true">
            <motion.span style={{ scaleX: line }} />
          </div>
          <ol className="process__steps">
            {PROCESS.map((s, i) => (
              <Step key={s.title} step={s} index={i} />
            ))}
          </ol>
        </div>

        <div className="proof">
          <div className="proof__copy">
            <MaskHeading as="h3" className="proof__title" lines={['A record of what’s', 'behind the tile.']} />
            <Reveal delay={0.1}>
              <p>
                Once the walls are closed, nobody can see the membrane or the mortar again. So each job ends with a short
                report: flatness, waterproofing, flood-test times, coverage checks and the products used. Keep it for your
                insurer, your strata, or whoever buys the house next.
              </p>
            </Reveal>
          </div>
          <JobReport />
        </div>
      </div>
    </section>
  )
}

function Step({ step, index }) {
  const ref = useRef(null)
  const shown = useRevealed(ref, 0.9)
  return (
    <motion.li
      ref={ref}
      className="step"
      initial={{ opacity: 0, y: 36 }}
      animate={shown ? { opacity: 1, y: 0 } : { opacity: 0, y: 36 }}
      transition={{ duration: 0.9, ease: EASE, delay: index * 0.12 }}
    >
      <span className="step__node" aria-hidden="true" />
      <h3 className="step__title">{step.title}</h3>
      <p className="step__body">{step.body}</p>
    </motion.li>
  )
}

/* SAMPLE job report: illustrative data, not a real client record. */
function JobReport() {
  const ref = useRef(null)
  const shown = useRevealed(ref, 0.9)
  const rows = [
    ['Substrate', 'Within 1/8″ in 10 ft'],
    ['Membrane', 'Sheet, 2″ seam laps'],
    ['Flood test', '24 h · level held'],
    ['Coverage check', '3 tiles lifted · 96%'],
    ['Lippage', '≤ 1/32″'],
  ]
  // Shower floor plan: 12 × 6 tile grid, linear drain on the back wall, slope arrows toward it.
  const cols = Array.from({ length: 11 }, (_, i) => 40 + (i + 1) * 20)
  const rowsY = Array.from({ length: 4 }, (_, i) => 24 + (i + 1) * 22)
  return (
    <motion.figure
      ref={ref}
      className="report"
      initial={{ opacity: 0, y: 48, rotate: -1.2 }}
      animate={shown ? { opacity: 1, y: 0, rotate: 0 } : { opacity: 0, y: 48, rotate: -1.2 }}
      transition={{ duration: 1.1, ease: EASE }}
      aria-label="Sample job report"
    >
      <header className="report__head">
        <div>
          <strong>Job report</strong>
          <span>Ensuite shower · Burnaby, BC</span>
        </div>
        <span className="report__tag">Sample</span>
      </header>

      <div className="report__plan" aria-hidden="true">
        <svg viewBox="0 0 320 150">
          <rect x="40" y="24" width="240" height="110" rx="3" className="report__floor" />
          <motion.rect
            x="40"
            y="24"
            width="240"
            height="110"
            rx="3"
            className="report__water"
            style={{ transformBox: 'fill-box', transformOrigin: '50% 100%' }}
            initial={{ scaleY: 0 }}
            animate={shown ? { scaleY: 1 } : { scaleY: 0 }}
            transition={{ duration: 2.2, ease: [0.65, 0, 0.35, 1], delay: 0.5 }}
          />
          {cols.map((x) => (
            <line key={x} x1={x} y1="24" x2={x} y2="134" className="report__joint" />
          ))}
          {rowsY.map((y) => (
            <line key={y} x1="40" y1={y} x2="280" y2={y} className="report__joint" />
          ))}
          <rect x="52" y="30" width="216" height="6" rx="3" className="report__drain" />
          {[90, 160, 230].map((x) => (
            <path key={x} d={`M${x} 118 V54 M${x - 6} 62 L${x} 54 L${x + 6} 62`} className="report__arrow" />
          ))}
          <path d="M40 140 H280" className="report__curb" />
        </svg>
        <span className="report__plan-label">
          <Droplets size={13} strokeWidth={2} /> Flood test · 24 h
        </span>
        <span className="report__plan-note">Slope ¼″ per ft to linear drain</span>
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
          [MEDIA.porcelain.poster, 'Day 4 · setting'],
          [MEDIA.travertine.poster, 'Day 6 · grouted'],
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
        <FileCheck2 size={13} strokeWidth={2} aria-hidden="true" /> Sent to the homeowner with product data sheets and care
        notes.
      </footer>
    </motion.figure>
  )
}
