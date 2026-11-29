import { useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion'
import { Camera, FileCheck2 } from 'lucide-react'
import { BUSINESS, MEDIA } from '../config'
import { CITIES, INTRO, PROCESS, SERVICES } from '../content'
import { BgVideo, EASE } from '../lib'
import { MaskHeading, Reveal } from './ui'

/* ---------- City marquee ---------- */
export function Marquee() {
  const row = [...CITIES, ...CITIES]
  return (
    <div className="marquee" aria-label="Service areas">
      <p className="marquee__label">Doors and gates serviced in</p>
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
          About {BUSINESS.name}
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

/* ---------- Services: pinned video plate, scrolling service list ---------- */
export function Services() {
  const ref = useRef(null)
  const [active, setActive] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.5', 'end 0.6'] })
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const i = Math.min(SERVICES.length - 1, Math.max(0, Math.floor(v * SERVICES.length)))
    setActive((prev) => (prev === i ? prev : i))
  })
  const bar = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])
  const s = SERVICES[active]

  return (
    <section className="services section" id="services" aria-labelledby="services-title">
      <div className="container">
        <div className="services__head">
          <MaskHeading className="h2" id="services-title" lines={['Five services.', 'One crew for', 'every opening.']} />
          <Reveal className="services__intro" delay={0.2}>
            <p>
              From the spring above the door to the fob reader by the ramp, we look after the whole opening. Scroll
              through what we handle most for strata, industrial and commercial clients.
            </p>
          </Reveal>
        </div>

        <div ref={ref} className="services__body">
          <div className="services__stage">
            <div className="services__frame">
              <AnimatePresence initial={false}>
                <motion.div
                  key={s.id}
                  className="services__plate"
                  initial={{ clipPath: 'inset(0 0 100% 0)' }}
                  animate={{ clipPath: 'inset(0 0 0% 0)' }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1, ease: EASE }}
                >
                  <BgVideo media={s.media} className="services__video" eager />
                </motion.div>
              </AnimatePresence>
              <div className="services__readout">
                <span className="services__readout-label">{String(active + 1).padStart(2, '0')} of 05 · Typical duty</span>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={s.spec}
                    className="services__readout-value"
                    initial={{ y: 24, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -24, opacity: 0 }}
                    transition={{ duration: 0.45, ease: EASE }}
                  >
                    {s.spec}
                  </motion.span>
                </AnimatePresence>
                <span className="services__progress" aria-hidden="true">
                  <motion.span style={{ width: bar }} />
                </span>
              </div>
            </div>
          </div>

          <ol className="services__list">
            {SERVICES.map((sv, i) => (
              <li key={sv.id} className={`service ${i === active ? 'service--active' : ''}`}>
                <h3 className="service__name">
                  {sv.name}
                  <span className="service__spec">{sv.spec}</span>
                </h3>
                <p className="service__spec-label">{sv.specLabel}</p>
                <p className="service__body">{sv.body}</p>
                <div className="service__mobile-media">
                  <BgVideo media={sv.media} className="services__video" />
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

/* ---------- Process: a service call, step by step ---------- */
export function Process() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.75', 'end 0.55'] })
  const line = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section className="process section section--dark" id="process" aria-labelledby="process-title">
      <div className="container">
        <div className="process__head">
          <MaskHeading className="h2" id="process-title" lines={['From the first call', 'to the final report.']} />
          <Reveal delay={0.15}>
            <p className="process__intro">
              Every job follows the same five steps, whether it’s a 2 a.m. emergency or a planned visit booked six months
              ahead. You always see the price before the work starts.
            </p>
          </Reveal>
        </div>

        <div ref={ref} className="process__track">
          <div className="process__line" aria-hidden="true">
            <motion.span style={{ scaleX: line }} />
          </div>
          <ol className="process__steps">
            {PROCESS.map((st, i) => (
              <motion.li
                key={st.title}
                className="step"
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '0px 0px -12% 0px' }}
                transition={{ duration: 0.9, ease: EASE, delay: i * 0.12 }}
              >
                <span className="step__node" aria-hidden="true">
                  {i + 1}
                </span>
                <h3 className="step__title">{st.title}</h3>
                <p className="step__body">{st.body}</p>
              </motion.li>
            ))}
          </ol>
        </div>

        <div className="proof">
          <div className="proof__copy">
            <MaskHeading as="h3" className="proof__title" lines={['A report for every', 'door we touch.']} />
            <Reveal delay={0.1}>
              <p>
                Each opening gets its own record: cycle count, what we tested, what we replaced, before-and-after photos,
                and how much life is left in the springs. It shows a council, owner or insurer exactly what was done and
                when.
              </p>
            </Reveal>
          </div>
          <ServiceReport />
        </div>
      </div>
    </section>
  )
}

/* SAMPLE service report: illustrative data, not a real client record. */
function ServiceReport() {
  const rows = [
    ['Opening', 'D-03 · Parkade entry, 16 × 8 ft sectional'],
    ['Cycle count', '182,640 (+41,210 since last visit)'],
    ['Found', 'Right lift cable frayed, 6 rollers worn'],
    ['Replaced', 'Both cables, 10 rollers, bottom seal'],
    ['Reversal test', 'Passed · eyes and edge'],
  ]
  const doors = [
    { id: 'D-01', x: 24, w: 46, label: 'Exit gate' },
    { id: 'D-02', x: 96, w: 46, label: 'Garbage room' },
    { id: 'D-03', x: 168, w: 70, label: 'Parkade entry', on: true },
    { id: 'D-04', x: 262, w: 34, label: 'Bike room' },
  ]
  return (
    <motion.figure
      className="report"
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 1.1, ease: EASE }}
      aria-label="Sample service report"
    >
      <header className="report__head">
        <div>
          <strong>Service report</strong>
          <span>Strata parkade · Burnaby, BC</span>
        </div>
        <span className="report__tag">Sample</span>
      </header>

      <div className="report__map" aria-hidden="true">
        <svg viewBox="0 0 320 120">
          <rect x="8" y="14" width="304" height="92" rx="4" className="report__bldg" />
          {doors.map((d) => (
            <g key={d.id}>
              <rect x={d.x} y="98" width={d.w} height="10" rx="1.5" className={d.on ? 'report__door report__door--on' : 'report__door'} />
              <text x={d.x + d.w / 2} y="88" textAnchor="middle" className={d.on ? 'report__door-id report__door-id--on' : 'report__door-id'}>
                {d.id}
              </text>
            </g>
          ))}
          <motion.line
            x1="168"
            x2="238"
            y1="114"
            y2="114"
            className="report__beam"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: EASE, delay: 0.5 }}
          />
        </svg>
        <span className="report__map-label">Door map · 4 openings</span>
      </div>

      <dl className="report__rows">
        {rows.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>

      <div className="report__life">
        <div className="report__life-top">
          <span>Spring life used</span>
          <strong>64% · replace in about 7 months</strong>
        </div>
        <span className="report__life-bar" aria-hidden="true">
          <motion.span
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 0.64 }}
            viewport={{ once: true }}
            transition={{ duration: 1.6, ease: EASE, delay: 0.6 }}
          />
        </span>
      </div>

      <div className="report__photos">
        {[MEDIA.repair.poster, MEDIA.parkade.poster].map((src, i) => (
          <div key={src} className="report__photo">
            <img src={src} alt="" loading="lazy" width="640" height="360" />
            <span>
              <Camera size={12} strokeWidth={2} /> {['Before · 1:18 p.m.', 'After · 3:31 p.m.'][i]}
            </span>
          </div>
        ))}
      </div>
      <footer className="report__foot">
        <FileCheck2 size={13} strokeWidth={2} aria-hidden="true" /> Sent to the strata manager at 3:42 p.m.
      </footer>
    </motion.figure>
  )
}
