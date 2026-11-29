import { useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion'
import { Camera, ClipboardCheck, Lightbulb } from 'lucide-react'
import { CITIES, INTRO, PROCESS, SERVICES } from '../content'
import { MEDIA } from '../config'
import { BgVideo, EASE } from '../lib'
import { MaskHeading, Reveal } from './ui'

/* ---------- City marquee ---------- */
export function Marquee() {
  const row = [...CITIES, ...CITIES]
  return (
    <div className="marquee" aria-label="Service areas">
      <p className="marquee__label">Hanging, taping and finishing in</p>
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
          About Drywall &amp; Mudding Company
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

/* ---------- Signature: a drywall joint in cross-section, built up level by level ---------- */
const LAYERS = [
  { name: 'Board', from: 0 },
  { name: 'Tape', from: 1 },
  { name: 'Coat 1', from: 2 },
  { name: 'Coat 2', from: 3 },
  { name: 'Coat 3', from: 4 },
  { name: 'Skim', from: 5 },
]

function Layer({ on, children, delay = 0 }) {
  return (
    <motion.g
      initial={false}
      animate={{ opacity: on ? 1 : 0, y: on ? 0 : -6 }}
      transition={{ duration: 0.7, ease: EASE, delay: on ? delay : 0 }}
    >
      {children}
    </motion.g>
  )
}

export function JointSection({ level }) {
  return (
    <div className="joint">
      <svg viewBox="0 40 400 46" className="joint__svg" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
        {/* Boards with tapered edges meeting at the seam */}
        <path className="joint__board" d="M0 56H142Q178 56 198 61V82H0Z" />
        <path className="joint__board" d="M400 56H258Q222 56 202 61V82H400Z" />
        <path className="joint__face" d="M0 56H142Q178 56 198 61M400 56H258Q222 56 202 61" />
        {[54, 346].map((x) => (
          <g key={x}>
            <path className="joint__screw" d={`M${x} 57.5V74`} />
            <circle className="joint__screw-head" cx={x} cy="57" r="3" />
          </g>
        ))}
        <Layer on={level >= 1}>
          <path className="joint__tape" d="M168 58.6Q186 59.2 200 61.6Q214 59.2 232 58.6" />
        </Layer>
        <Layer on={level >= 2}>
          <path className="joint__coat joint__coat--1" d="M150 56Q182 56.4 200 60.4Q218 56.4 250 56Q200 55 150 56Z" />
          <path className="joint__coat joint__coat--1" d="M44 56Q54 54.6 64 56ZM336 56Q346 54.6 356 56Z" />
        </Layer>
        <Layer on={level >= 3} delay={0.05}>
          <path className="joint__coat joint__coat--2" d="M128 56Q200 51.5 272 56Z" />
          <path className="joint__coat joint__coat--2" d="M38 56Q54 53.4 70 56ZM330 56Q346 53.4 362 56Z" />
        </Layer>
        <Layer on={level >= 4} delay={0.1}>
          <path className="joint__coat joint__coat--3" d="M96 56Q200 48.5 304 56Z" />
          <path className="joint__coat joint__coat--3" d="M30 56Q54 52.4 78 56ZM322 56Q346 52.4 370 56Z" />
        </Layer>
        <Layer on={level >= 5} delay={0.15}>
          <path className="joint__skim" d="M0 54.6H30Q54 51 78 54.6H96Q200 47.1 304 54.6H322Q346 51 370 54.6H400" />
        </Layer>
      </svg>
      <ol className="joint__legend">
        {LAYERS.map((l) => (
          <li key={l.name} className={level >= l.from ? 'is-on' : ''}>
            {l.name}
          </li>
        ))}
      </ol>
    </div>
  )
}

/* ---------- Services: pinned stage, joint built up as you scroll ---------- */
export function Services() {
  const ref = useRef(null)
  const [active, setActive] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.5', 'end 0.6'] })
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const i = Math.min(SERVICES.length - 1, Math.max(0, Math.floor(v * SERVICES.length)))
    setActive((prev) => (prev === i ? prev : i))
  })
  const s = SERVICES[active]

  return (
    <section className="services section" id="services" aria-labelledby="services-title">
      <div className="container">
        <div className="services__head">
          <MaskHeading className="h2" id="services-title" lines={['From bare board', 'to Level 5.']} />
          <Reveal className="services__intro" delay={0.2}>
            <p>
              Drywall finishers grade their work on six levels, from board screwed to the studs up to a full skim coat.
              Scroll through the trade and watch a single joint get built, coat by coat.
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
                  initial={{ clipPath: 'inset(100% 0 0 0)', scale: 1.08 }}
                  animate={{ clipPath: 'inset(0% 0 0 0)', scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1, ease: EASE }}
                >
                  <BgVideo media={s.media} className="services__video" eager />
                </motion.div>
              </AnimatePresence>
              <div className="services__readout">
                <div className="services__readout-top">
                  <span className="services__readout-label">Finish level</span>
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
                </div>
                <JointSection level={s.level} />
              </div>
            </div>
          </div>

          <ol className="services__list">
            {SERVICES.map((sv, i) => (
              <li key={sv.id} className={`service ${i === active ? 'service--active' : ''}`}>
                <h3 className="service__name">
                  {sv.name}
                  <span className="service__spec">
                    <span className="sr-only">Finish level </span>
                    {sv.spec}
                  </span>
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

/* ---------- Process: studs to smooth, step by step ---------- */
export function Process() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.75', 'end 0.55'] })
  const line = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section className="process section section--dark" id="process" aria-labelledby="process-title">
      <div className="container">
        <div className="process__head">
          <MaskHeading className="h2" id="process-title" lines={['How a room goes', 'from studs to smooth.']} />
          <Reveal delay={0.15}>
            <p className="process__intro">
              Most of a drywall job is waiting for compound to dry. We plan around it, so you always know which days the
              crew is in and which days the walls are just curing.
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
            <MaskHeading as="h3" className="proof__title" lines={['A signed-off sheet,', 'not a shrug.']} />
            <Reveal delay={0.1}>
              <p>
                Before we leave, every room gets a short finish record: the board used, the level reached, how many
                coats went on, what the raking-light check found and how it was fixed. Your painter gets a copy, so
                nobody argues later about whose flaw it is.
              </p>
            </Reveal>
          </div>
          <FinishSheet />
        </div>
      </div>
    </section>
  )
}

/* SAMPLE finish sign-off: illustrative data, not a real client record. */
function FinishSheet() {
  const rows = [
    ['Spec', 'Level 4 walls · Level 5 ceiling'],
    ['Board', '½″ regular · ⅝″ Type X at furnace room'],
    ['Coats', '3 on joints · skim on ceiling'],
    ['Drying', '24 h between coats, heat on'],
    ['Light check', 'Passed after 2 touch-ups'],
  ]
  // Joint lines on a wall elevation, with the two touch-up spots the light check found.
  const joints = [64, 128, 192, 256]
  return (
    <motion.figure
      className="report"
      initial={{ opacity: 0, y: 48, rotate: -1.2 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 1.1, ease: EASE }}
      aria-label="Sample finish sign-off sheet"
    >
      <header className="report__head">
        <div>
          <strong>Finish sign-off</strong>
          <span>Basement suite · Burnaby, BC</span>
        </div>
        <span className="report__tag">Sample</span>
      </header>

      <div className="report__map" aria-hidden="true">
        <svg viewBox="0 0 320 150" preserveAspectRatio="none">
          {joints.map((x) => (
            <path key={x} className="report__joint" d={`M${x} 0V150`} />
          ))}
          <path className="report__joint" d="M0 75H320" />
          <motion.rect
            className="report__sweep"
            x="0"
            y="0"
            width="56"
            height="150"
            initial={{ x: -60 }}
            whileInView={{ x: 330 }}
            viewport={{ once: true }}
            transition={{ duration: 2.6, ease: [0.65, 0, 0.35, 1], delay: 0.4 }}
          />
          {[
            [128, 44],
            [256, 104],
          ].map(([cx, cy], i) => (
            <motion.circle
              key={cx}
              className="report__flag"
              cx={cx}
              cy={cy}
              r="7"
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: EASE, delay: 1.2 + i * 0.6 }}
            />
          ))}
        </svg>
        <span className="report__map-label">
          <Lightbulb size={13} strokeWidth={2} /> Raking-light check · 9 joints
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
        {[MEDIA.tape.poster, MEDIA.light.poster].map((src, i) => (
          <div key={src} className="report__photo">
            <img src={src} alt="" loading="lazy" />
            <span>
              <Camera size={12} strokeWidth={2} /> {['Day 1 · tape', 'Day 4 · light check'][i]}
            </span>
          </div>
        ))}
      </div>
      <footer className="report__foot">
        <ClipboardCheck size={13} strokeWidth={2} aria-hidden="true" /> Primer-ready. Sent to the owner and painter at
        4:40 p.m.
      </footer>
    </motion.figure>
  )
}
