import { useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion'
import { Camera, Droplets, MapPin } from 'lucide-react'
import { CITIES, INTRO, PROCESS, SERVICES } from '../content'
import { GRIME, MEDIA } from '../config'
import { BgVideo, EASE } from '../lib'
import { MaskHeading, Reveal } from './ui'

/* ---------- City marquee ---------- */
export function Marquee() {
  const row = [...CITIES, ...CITIES]
  return (
    <div className="marquee" aria-label="Service areas">
      <p className="marquee__label">Washing homes, stratas &amp; storefronts in</p>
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
          About Pressure Washing Company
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

/* ---------- The clean pass: grime wiped off a live plate by a wet edge ---------- */
const clamp01 = (v) => Math.min(1, Math.max(0, v))

/**
 * `progress` is a MotionValue from 0 (all grime) to 1 (fully rinsed). The grime layer is clipped from
 * the left as the edge travels across, so the footage underneath reads as freshly washed.
 */
export function CleanPass({ media, grime, progress, eager = false, className = '' }) {
  const clip = useTransform(progress, (v) => `inset(0 0 0 ${(v * 100).toFixed(2)}%)`)
  const left = useTransform(progress, (v) => `${(v * 100).toFixed(2)}%`)
  const edgeOpacity = useTransform(progress, [0, 0.03, 0.97, 1], [0, 1, 1, 0])
  return (
    <div className={`pass ${className}`}>
      <BgVideo media={media} className="pass__video" eager={eager} />
      <motion.div
        className={`pass__grime pass__grime--${grime}`}
        style={{ clipPath: clip, backgroundImage: `url(${GRIME[grime]})` }}
        aria-hidden="true"
      />
      <motion.div className="pass__edge" style={{ left, opacity: edgeOpacity }} aria-hidden="true" />
    </div>
  )
}

/** Each service gets a slice of the section's scroll; inside it, the pass runs from 10% to 80%. */
const passFor = (v, i) => clamp01((v * SERVICES.length - i - 0.1) / 0.7)

function StagePlate({ service, index, progress }) {
  const pass = useTransform(progress, (v) => passFor(v, index))
  return <CleanPass media={service.media} grime={service.grime} progress={pass} eager className="services__pass" />
}

function MobilePass({ service }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.92', 'end 0.4'] })
  const pass = useTransform(scrollYProgress, (v) => clamp01((v - 0.05) / 0.8))
  return (
    <div ref={ref} className="service__mobile-media">
      <CleanPass media={service.media} grime={service.grime} progress={pass} />
      <span className="service__mobile-tag">
        {service.pressure} <small>{service.unit}</small>
      </span>
    </div>
  )
}

export function Services() {
  const ref = useRef(null)
  const [active, setActive] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.5', 'end 0.6'] })
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const i = Math.min(SERVICES.length - 1, Math.max(0, Math.floor(v * SERVICES.length)))
    setActive((prev) => (prev === i ? prev : i))
  })
  const pass = useTransform(scrollYProgress, (v) => passFor(v, active))
  const pct = useTransform(pass, (v) => `${Math.round(v * 100)}%`)
  const meter = useTransform(pass, (v) => `${(v * 100).toFixed(1)}%`)
  const s = SERVICES[active]

  return (
    <section className="services section" id="services" aria-labelledby="services-title">
      <div className="container">
        <div className="services__head">
          <MaskHeading className="h2" id="services-title" lines={['Six surfaces.', 'Six methods.', 'One clean pass.']} />
          <Reveal className="services__intro" delay={0.2}>
            <p>
              Siding and concrete need opposite treatment. Scroll each surface clean and see the pressure and method we
              use on it, from a garden-hose rinse on shingles to 4,000 PSI of hot water on a parkade.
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
                  initial={{ clipPath: 'inset(0 0 0 100%)' }}
                  animate={{ clipPath: 'inset(0 0 0 0%)' }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.9, ease: EASE }}
                >
                  <StagePlate service={s} index={active} progress={scrollYProgress} />
                </motion.div>
              </AnimatePresence>

              <div className="services__meter" aria-hidden="true">
                <span className="services__meter-label">
                  <Droplets size={14} strokeWidth={2} /> Clean pass <motion.b>{pct}</motion.b>
                </span>
                <span className="services__meter-bar">
                  <motion.span style={{ width: meter }} />
                </span>
              </div>

              <div className="services__readout">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={s.id}
                    className="services__readout-inner"
                    initial={{ y: 24, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -24, opacity: 0 }}
                    transition={{ duration: 0.45, ease: EASE }}
                  >
                    <span className="services__readout-method">{s.method}</span>
                    <span className="services__readout-value">
                      {s.pressure}
                      <small>{s.unit}</small>
                    </span>
                    <span className="services__readout-detail">{s.detail}</span>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          <ol className="services__list">
            {SERVICES.map((item, i) => (
              <li key={item.id} className={`service ${i === active ? 'service--active' : ''}`}>
                <h3 className="service__name">{item.name}</h3>
                <p className="service__method">
                  <span className="service__chip">
                    {item.pressure} <span>{item.unit}</span>
                  </span>
                  {item.method}
                </p>
                <p className="service__body">{item.body}</p>
                <MobilePass service={item} />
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
          <MaskHeading className="h2" id="process-title" lines={['From the first photo', 'to the final rinse.']} />
          <Reveal delay={0.15}>
            <p className="process__intro">
              Five steps, the same on a bungalow in Burnaby or a sixty-unit strata in Surrey. You always know what is
              being cleaned, how, and when we’ll be done.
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
            <MaskHeading as="h3" className="proof__title" lines={['Before, after,', 'and everything between.']} />
            <Reveal delay={0.1}>
              <p>
                Every job ends with a short report: the surfaces washed, the method and pressure on each, how the wash
                water was handled, and matched before-and-after photos. Forward it to your council, your buyer or your
                insurer as is.
              </p>
            </Reveal>
          </div>
          <JobReport />
        </div>
      </div>
    </section>
  )
}

/* SAMPLE job report: illustrative data, not a real client record. */
function JobReport() {
  const rows = [
    ['Surfaces', 'Siding, 3 blocks · walkways · 2 patios'],
    ['Methods', 'Soft wash · rotary surface cleaner'],
    ['Wash water', '4 catch basins covered · 1,900 L recovered'],
    ['On site', '7:30 a.m. – 3:10 p.m.'],
  ]
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.9', 'center 0.5'] })
  const split = useTransform(scrollYProgress, (v) => 1 - 0.5 * clamp01(v))
  const clip = useTransform(split, (v) => `inset(0 ${(100 - v * 100).toFixed(2)}% 0 0)`)
  const left = useTransform(split, (v) => `${(v * 100).toFixed(2)}%`)
  return (
    <motion.figure
      ref={ref}
      className="report"
      initial={{ opacity: 0, y: 48, rotate: -1.2 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 1.1, ease: EASE }}
      aria-label="Sample job report"
    >
      <header className="report__head">
        <div>
          <strong>Job report</strong>
          <span>Townhouse strata · Burnaby, BC</span>
        </div>
        <span className="report__tag">Sample</span>
      </header>

      <div className="report__compare">
        <img src={MEDIA.siding.poster} alt="" loading="lazy" />
        <motion.div className="report__before" style={{ clipPath: clip, backgroundImage: `url(${GRIME.streaks})` }} />
        <motion.span className="report__split" style={{ left }} aria-hidden="true" />
        <span className="report__label report__label--before">
          <Camera size={12} strokeWidth={2} /> Before · 7:42 a.m.
        </span>
        <span className="report__label report__label--after">
          <Camera size={12} strokeWidth={2} /> After · 2:55 p.m.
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
      <footer className="report__foot">
        <MapPin size={13} strokeWidth={2} aria-hidden="true" /> Emailed to the strata manager at 3:42 p.m.
      </footer>
    </motion.figure>
  )
}
