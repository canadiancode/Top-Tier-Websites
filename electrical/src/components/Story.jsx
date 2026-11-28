import { useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion'
import { Camera, Check, FileCheck2 } from 'lucide-react'
import { CITIES, INTRO, PROCESS, SERVICES } from '../content'
import { MEDIA } from '../config'
import { BgVideo, EASE } from '../lib'
import { MaskHeading, Reveal } from './ui'

/* ---------- City marquee ---------- */
export function Marquee() {
  const row = [...CITIES, ...CITIES]
  return (
    <div className="marquee" aria-label="Service areas">
      <p className="marquee__label">Homes, stratas &amp; commercial spaces in</p>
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
          About Electrical Company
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

/* ---------- Services: pinned media, scrolling service list with a spec readout ---------- */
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
          <MaskHeading className="h2" id="services-title" lines={['From the panel', 'to the last', 'pot light.']} />
          <Reveal className="services__intro" delay={0.2}>
            <p>
              Five kinds of work, one way of doing it. Each service below starts with a look inside your panel and ends
              with an inspector’s sign-off.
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
                <span className="services__readout-label">Typical spec</span>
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
                  <span className="service__spec">
                    <span className="sr-only">Typical spec: </span>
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

/* ---------- Process: the energize sequence (signature) ---------- */

// Panel geometry for the illustration. Breakers sit either side of a centre bus.
const ROWS = [
  ['Bedrooms', 'Main lights'],
  ['Kitchen', 'Kitchen'],
  ['Range 2P', 'Dryer 2P'],
  ['Laundry', 'Bath GFCI'],
  ['Furnace', 'Garage'],
  ['EV charger 2P', 'Heat pump 2P'],
  ['Surge', 'Spare'],
]
// Which breakers are new on this (sample) job: [row, side]
const NEW = [
  [5, 0],
  [5, 1],
  [6, 0],
]
const isNew = (r, s) => NEW.some(([nr, ns]) => nr === r && ns === s)
const ROW_Y = (r) => 132 + r * 34
const BRK = { w: 118, h: 24 }
const LEFT_X = 178 - 8 - BRK.w
const RIGHT_X = 182 + 8

function PanelArt({ stage }) {
  const wired = stage >= 2
  const live = stage >= 4
  return (
    <svg className="panel-art" viewBox="0 0 360 470" role="img" aria-label={`Sample panel, stage: ${PROCESS[stage].short}`}>
      {/* enclosure */}
      <rect x="20" y="14" width="320" height="402" rx="16" className="panel-art__box" />
      <rect x="34" y="28" width="292" height="374" rx="10" className="panel-art__inner" />
      {/* bus */}
      <rect x="174" y="112" width="12" height="270" rx="3" className="panel-art__bus" />
      {/* main breaker */}
      <g>
        <rect x="120" y="48" width="120" height="44" rx="7" className="panel-art__main" />
        <rect x="132" y="60" width="44" height="20" rx="4" className={`panel-art__handle ${live ? 'is-on' : ''}`} />
        <rect x="184" y="60" width="44" height="20" rx="4" className={`panel-art__handle ${live ? 'is-on' : ''}`} />
        <text x="180" y="106" textAnchor="middle" className="panel-art__main-label">
          Main 200 A
        </text>
      </g>

      {ROWS.map((pair, r) =>
        pair.map((label, s) => {
          const x = s === 0 ? LEFT_X : RIGHT_X
          const y = ROW_Y(r)
          const fresh = isNew(r, s)
          const spare = label === 'Spare'
          const present = !fresh || wired
          const on = !spare && (fresh ? live : true)
          const hx = s === 0 ? x + BRK.w - 30 : x + 6
          return (
            <g key={`${r}-${s}`} className={`panel-art__brk ${fresh ? 'is-new' : ''} ${on ? 'is-on' : ''}`}>
              {present && !spare ? (
                <>
                  <motion.rect
                    x={x}
                    y={y}
                    width={BRK.w}
                    height={BRK.h}
                    rx="5"
                    className="panel-art__body"
                    initial={false}
                    animate={{ opacity: 1 }}
                  />
                  <motion.rect
                    y={y + 5}
                    width="24"
                    height={BRK.h - 10}
                    rx="3"
                    className="panel-art__toggle"
                    initial={false}
                    animate={{ x: on ? hx : s === 0 ? hx - 10 : hx + 10 }}
                    transition={{ duration: 0.5, ease: EASE }}
                  />
                  <text
                    x={s === 0 ? x + 10 : x + BRK.w - 10}
                    y={y + 16}
                    textAnchor={s === 0 ? 'start' : 'end'}
                    className="panel-art__label"
                  >
                    {label}
                  </text>
                </>
              ) : (
                <rect x={x} y={y} width={BRK.w} height={BRK.h} rx="5" className="panel-art__empty" />
              )}
            </g>
          )
        }),
      )}

      {/* new conductors leaving through the bottom knockouts */}
      {[
        `M${LEFT_X} ${ROW_Y(5) + 12} H40 V448 H96`,
        `M${RIGHT_X + BRK.w} ${ROW_Y(5) + 12} H320 V448 H264`,
        `M${LEFT_X} ${ROW_Y(6) + 12} H47 V430 H150`,
      ].map((d, i) => (
        <motion.path
          key={d}
          d={d}
          className={`panel-art__wire ${live ? 'is-live' : ''}`}
          initial={false}
          animate={{ pathLength: wired ? 1 : 0, opacity: wired ? 1 : 0 }}
          transition={{ duration: 1.1, ease: EASE, delay: wired ? i * 0.15 : 0 }}
        />
      ))}
      <g className={`panel-art__ends ${wired ? 'is-shown' : ''}`}>
        <text x="100" y="452" className="panel-art__end">
          EV charger
        </text>
        <text x="260" y="452" textAnchor="end" className="panel-art__end">
          Heat pump
        </text>
        <text x="154" y="434" className="panel-art__end">
          Surge device
        </text>
      </g>
    </svg>
  )
}

function PermitTag({ stage }) {
  const rows = [
    ['Permit', stage >= 1 ? 'Filed' : '—', stage >= 1],
    ['Rough-in', stage >= 2 ? 'Passed' : 'Booked', stage >= 2],
    ['Final', stage >= 3 ? 'Passed' : 'Booked', stage >= 3],
    ['Status', stage >= 4 ? 'Closed' : 'Open', stage >= 4],
  ]
  return (
    <AnimatePresence>
      {stage >= 1 && (
        <motion.div
          className="permit"
          initial={{ opacity: 0, y: -18, rotate: 4 }}
          animate={{ opacity: 1, y: 0, rotate: -2 }}
          exit={{ opacity: 0, y: -18 }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <span className="permit__hole" aria-hidden="true" />
          <strong>
            <FileCheck2 size={14} strokeWidth={2} aria-hidden="true" /> Electrical permit
          </strong>
          <dl>
            {rows.map(([k, v, ok]) => (
              <div key={k} className={ok ? 'is-ok' : ''}>
                <dt>{k}</dt>
                <dd>
                  {ok && <Check size={12} strokeWidth={2.5} aria-hidden="true" />}
                  {v}
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function Process() {
  const ref = useRef(null)
  const [stage, setStage] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.62', 'end 0.62'] })
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const i = Math.min(PROCESS.length - 1, Math.max(0, Math.floor(v * PROCESS.length)))
    setStage((prev) => (prev === i ? prev : i))
  })
  const demand = stage >= 0 ? 74 : 0

  return (
    <section className="process section section--dark" id="process" aria-labelledby="process-title">
      <div className="container">
        <div className="process__head">
          <MaskHeading className="h2" id="process-title" lines={['Panel, permit,', 'inspection.', 'In that order.']} />
          <Reveal delay={0.15}>
            <p className="process__intro">
              Scroll through a sample job, a service upgrade with an EV charger and a heat pump, and watch the panel go
              from first measurement to power on.
            </p>
          </Reveal>
        </div>

        <div className="energize">
          <div className="energize__stage">
            <div className="energize__card">
              <div className="energize__status">
                <span className="energize__count">
                  Stage {stage + 1} of {PROCESS.length}
                </span>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={stage}
                    className="energize__now"
                    initial={{ y: 18, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -18, opacity: 0 }}
                    transition={{ duration: 0.4, ease: EASE }}
                  >
                    {PROCESS[stage].short}
                  </motion.span>
                </AnimatePresence>
                <span className="energize__tag">Sample</span>
              </div>
              <div className="energize__art">
                <PanelArt stage={stage} />
                <PermitTag stage={stage} />
              </div>
              <div className="energize__meter">
                <span>Calculated demand</span>
                <span className="energize__meter-track" aria-hidden="true">
                  <motion.span
                    initial={{ width: 0 }}
                    whileInView={{ width: `${demand}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.4, ease: EASE }}
                  />
                </span>
                <span className="energize__meter-value">148 A of 200 A</span>
              </div>
              <ol className="energize__rail" aria-hidden="true">
                {PROCESS.map((p, i) => (
                  <li key={p.short} className={i <= stage ? 'is-done' : ''} />
                ))}
              </ol>
            </div>
          </div>

          <ol ref={ref} className="energize__steps">
            {PROCESS.map((s, i) => (
              <li key={s.title} className={`estep ${i === stage ? 'estep--active' : ''} ${i < stage ? 'estep--done' : ''}`}>
                <div className="estep__inner">
                  <span className="estep__node" aria-hidden="true" />
                  <h3 className="estep__title">{s.title}</h3>
                  <p className="estep__body">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="proof">
          <div className="proof__copy">
            <MaskHeading as="h3" className="proof__title" lines={['The record', 'you keep.']} />
            <Reveal delay={0.1}>
              <p>
                When the job closes, the paperwork arrives in one email: what changed, who inspected it and when, the
                load before and after, photos, and a typed directory for the panel door. File it with your insurer, your
                council, or the next buyer.
              </p>
            </Reveal>
          </div>
          <CloseoutReport />
        </div>
      </div>
    </section>
  )
}

/* SAMPLE closeout report: illustrative data, not a real client record. */
function CloseoutReport() {
  const rows = [
    ['Scope', '100 A → 200 A service, 3 new circuits'],
    ['Rough-in', 'Passed Mar 12'],
    ['Final', 'Passed Mar 19, 9:10 a.m.'],
    ['BC Hydro', 'Reconnected Mar 19, 1:40 p.m.'],
  ]
  const loads = [
    ['Before', '100 A service', 91],
    ['After', '200 A service', 46],
  ]
  return (
    <motion.figure
      className="report"
      initial={{ opacity: 0, y: 48, rotate: -1.2 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 1.1, ease: EASE }}
      aria-label="Sample job closeout report"
    >
      <header className="report__head">
        <div>
          <strong>Job closeout</strong>
          <span>Service upgrade · Richmond, BC</span>
        </div>
        <span className="report__tag">Sample</span>
      </header>

      <div className="report__loads">
        {loads.map(([k, sub, pct], i) => (
          <div key={k} className="report__load">
            <div className="report__load-top">
              <span>
                <strong>{k}</strong> {sub}
              </span>
              <span className="report__pct">{pct}% at peak</span>
            </div>
            <span className="report__bar" aria-hidden="true">
              <motion.span
                className={i === 0 ? 'is-high' : ''}
                initial={{ width: 0 }}
                whileInView={{ width: `${pct}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.4, ease: EASE, delay: 0.3 + i * 0.2 }}
              />
            </span>
          </div>
        ))}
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
          [MEDIA.panel.poster, 'Before'],
          [MEDIA.rewire.poster, 'Rough-in'],
        ].map(([src, label]) => (
          <div key={label} className="report__photo">
            <img src={src} alt="" loading="lazy" />
            <span>
              <Camera size={12} strokeWidth={2} aria-hidden="true" /> {label}
            </span>
          </div>
        ))}
      </div>
      <footer className="report__foot">
        <FileCheck2 size={13} strokeWidth={2} aria-hidden="true" /> Directory, photos and closed permit emailed Mar 21
      </footer>
    </motion.figure>
  )
}
