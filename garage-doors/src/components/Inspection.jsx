import { useRef, useState } from 'react'
import { motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion'
import { Check } from 'lucide-react'
import { MEDIA } from '../config'
import { CHECKS } from '../content'
import { BgVideo } from '../lib'
import { MaskHeading } from './ui'

/*
 * Signature interaction: a scroll-driven overhead door.
 * As the visitor scrolls, a five-section door rises panel by panel into the header
 * while the seven-point maintenance check ticks through the parts that make it move:
 * springs, cables and drums, rollers, tracks, safety eyes, operator and seals.
 * Each check lights up its part on the drawing.
 */

// Drawing geometry (SVG user units). The opening is 400 × 380.
const W = 600
const H = 520
const OPEN = { x: 100, y: 100, w: 400, h: 380 }
const PANELS = 5
const PANEL_H = OPEN.h / PANELS
const TRAVEL = OPEN.h - 14 // the top of the last section stays visible under the header when fully open
const JOINTS = Array.from({ length: PANELS + 1 }, (_, i) => OPEN.y + i * PANEL_H)

// Spring coil path between two x positions on the shaft line.
function coil(x1, x2, y, turns) {
  const step = (x2 - x1) / turns
  let d = `M${x1} ${y}`
  for (let i = 0; i < turns; i++) {
    const x = x1 + i * step
    d += ` C${x + step * 0.25} ${y - 11} ${x + step * 0.75} ${y - 11} ${x + step} ${y}`
    d += ` C${x + step * 0.75} ${y + 11} ${x + step * 0.25} ${y + 11} ${x} ${y}`
    d += ` M${x + step} ${y}`
  }
  return d
}

function DoorDrawing({ progress, state }) {
  const lift = useTransform(progress, [0.04, 0.9], [0, -TRAVEL], { clamp: true })
  const bottom = useTransform(lift, (v) => OPEN.y + OPEN.h + v)
  const cls = (id) => `part part--${id} ${state[id] || ''}`

  return (
    <div className="door">
      <div
        className="door__opening"
        style={{
          left: `${(OPEN.x / W) * 100}%`,
          top: `${(OPEN.y / H) * 100}%`,
          width: `${(OPEN.w / W) * 100}%`,
          height: `${(OPEN.h / H) * 100}%`,
        }}
        aria-hidden="true"
      >
        <BgVideo media={MEDIA.garage} className="door__video" />
      </div>

      <svg className="door__svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Diagram of a commercial overhead door rising as each maintenance check is completed">
        <defs>
          <clipPath id="door-clip">
            <rect x={OPEN.x} y={OPEN.y} width={OPEN.w} height={OPEN.h} />
          </clipPath>
          <clipPath id="track-clip">
            <rect x="0" y={OPEN.y - 6} width={W} height={OPEN.h + 6} />
          </clipPath>
        </defs>

        {/* Wall, header and floor */}
        <path
          d={`M0 0H${W}V${H}H0Z M${OPEN.x} ${OPEN.y}V${OPEN.y + OPEN.h}H${OPEN.x + OPEN.w}V${OPEN.y}Z`}
          fillRule="evenodd"
          className="door__wall"
        />
        <rect x={OPEN.x - 24} y={OPEN.y - 30} width={OPEN.w + 48} height="30" className="door__header" />
        <line x1="0" x2={W} y1={OPEN.y + OPEN.h} y2={OPEN.y + OPEN.h} className="door__floor" />

        {/* Tracks */}
        <g className={cls('tracks')}>
          <rect x={OPEN.x - 12} y={OPEN.y - 8} width="8" height={OPEN.h + 8} rx="1" />
          <rect x={OPEN.x + OPEN.w + 4} y={OPEN.y - 8} width="8" height={OPEN.h + 8} rx="1" />
        </g>

        {/* Door sections, clipped to the opening */}
        <g clipPath="url(#door-clip)">
          <motion.g style={{ y: lift }}>
            {Array.from({ length: PANELS }, (_, i) => {
              const y = OPEN.y + i * PANEL_H
              return (
                <g key={i} className="door__panel">
                  <rect x={OPEN.x} y={y} width={OPEN.w} height={PANEL_H} />
                  <line x1={OPEN.x + 14} x2={OPEN.x + OPEN.w - 14} y1={y + PANEL_H * 0.36} y2={y + PANEL_H * 0.36} className="door__rib" />
                  <line x1={OPEN.x + 14} x2={OPEN.x + OPEN.w - 14} y1={y + PANEL_H * 0.64} y2={y + PANEL_H * 0.64} className="door__rib" />
                  {i > 0 && (
                    <g className={cls('rollers')}>
                      {[OPEN.x + 70, OPEN.x + OPEN.w / 2, OPEN.x + OPEN.w - 70].map((hx) => (
                        <rect key={hx} x={hx - 7} y={y - 4} width="14" height="8" rx="1.5" className="door__hinge" />
                      ))}
                    </g>
                  )}
                </g>
              )
            })}
            <rect x={OPEN.x} y={OPEN.y + OPEN.h - 6} width={OPEN.w} height="6" className={cls('seals')} />
          </motion.g>
        </g>

        {/* Rollers ride in the tracks with the door */}
        <g clipPath="url(#track-clip)">
          <motion.g style={{ y: lift }} className={cls('rollers')}>
            {JOINTS.slice(0, PANELS).map((jy, i) => (
              <g key={i}>
                <circle cx={OPEN.x - 8} cy={jy + (i === 0 ? 10 : 0)} r="6" />
                <circle cx={OPEN.x + OPEN.w + 8} cy={jy + (i === 0 ? 10 : 0)} r="6" />
              </g>
            ))}
            <circle cx={OPEN.x - 8} cy={OPEN.y + OPEN.h - 10} r="6" />
            <circle cx={OPEN.x + OPEN.w + 8} cy={OPEN.y + OPEN.h - 10} r="6" />
          </motion.g>
        </g>

        {/* Lift cables run from the drums to the bottom brackets */}
        <g className={cls('cables')}>
          <motion.line x1={OPEN.x - 24} x2={OPEN.x - 24} y1="56" y2={bottom} />
          <motion.line x1={OPEN.x + OPEN.w + 24} x2={OPEN.x + OPEN.w + 24} y1="56" y2={bottom} />
          <circle cx={OPEN.x - 24} cy="48" r="15" className="door__drum" />
          <circle cx={OPEN.x + OPEN.w + 24} cy="48" r="15" className="door__drum" />
        </g>

        {/* Torsion shaft and springs above the header */}
        <g className={cls('springs')}>
          <line x1={OPEN.x - 24} x2={OPEN.x + OPEN.w + 24} y1="48" y2="48" className="door__shaft" />
          <path d={coil(OPEN.x + 70, OPEN.x + 180, 48, 9)} className="door__coil" />
          <path d={coil(OPEN.x + OPEN.w - 180, OPEN.x + OPEN.w - 70, 48, 9)} className="door__coil" />
          <rect x={OPEN.x + OPEN.w / 2 - 8} y="36" width="16" height="30" rx="2" className="door__bracket" />
        </g>

        {/* Jackshaft operator on the wall beside the opening */}
        <g className={cls('operator')}>
          <rect x={OPEN.x + OPEN.w + 44} y="26" width="46" height="64" rx="5" />
          <line x1={OPEN.x + OPEN.w + 24} x2={OPEN.x + OPEN.w + 44} y1="48" y2="48" />
          <circle cx={OPEN.x + OPEN.w + 67} cy="58" r="9" className="door__drum" />
        </g>

        {/* Photo eyes about 15 cm off the floor, and their beam */}
        <g className={cls('eyes')}>
          <rect x={OPEN.x - 30} y={OPEN.y + OPEN.h - 40} width="14" height="16" rx="2" />
          <rect x={OPEN.x + OPEN.w + 16} y={OPEN.y + OPEN.h - 40} width="14" height="16" rx="2" />
          <line x1={OPEN.x - 16} x2={OPEN.x + OPEN.w + 16} y1={OPEN.y + OPEN.h - 32} y2={OPEN.y + OPEN.h - 32} className="door__beam" />
        </g>
      </svg>
    </div>
  )
}

export default function Inspection() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const [step, setStep] = useState(0) // number of checks completed, 0–7

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const n = Math.max(0, Math.min(CHECKS.length, Math.floor((v - 0.02) * (CHECKS.length + 0.6))))
    setStep((prev) => (prev === n ? prev : n))
  })
  const openPct = useTransform(scrollYProgress, [0.04, 0.9], [0, 100], { clamp: true })
  const [pct, setPct] = useState(0)
  useMotionValueEvent(openPct, 'change', (v) => setPct(Math.round(v)))

  const state = {}
  CHECKS.forEach((c, i) => {
    state[c.id] = i < step ? 'is-done' : i === step ? 'is-active' : ''
  })

  return (
    <section ref={ref} className="inspect section--dark" id="inspection" aria-labelledby="inspect-title">
      <div className="inspect__pin">
        <div className="container inspect__grid">
          <div className="inspect__copy">
            <MaskHeading className="h2 inspect__title" id="inspect-title" lines={['Seven checks.', 'Every visit.']} />
            <p className="inspect__lede">
              A planned visit isn’t a squirt of grease. Scroll to raise the door, and you’ll see the same sequence a tech
              works through on every opening.
            </p>

            <ol className="checks" aria-label="Seven-point maintenance check">
              {CHECKS.map((c, i) => (
                <li key={c.id} className={`check ${state[c.id]}`}>
                  <span className="check__box" aria-hidden="true">
                    <Check size={14} strokeWidth={2.5} />
                  </span>
                  <span className="check__text">
                    <span className="check__title">{c.title}</span>
                    <span className="check__body">{c.body}</span>
                  </span>
                  <span className="sr-only">{i < step ? ' (checked)' : ''}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="inspect__stage">
            <DoorDrawing progress={scrollYProgress} state={state} />
            <dl className="inspect__readout" aria-live="off">
              <div>
                <dt>Door open</dt>
                <dd className="tabular">{pct}%</dd>
              </div>
              <div>
                <dt>Checks passed</dt>
                <dd className="tabular">
                  {step} / {CHECKS.length}
                </dd>
              </div>
              <div className="inspect__readout-wide">
                <dt>Now checking</dt>
                <dd>{step < CHECKS.length ? CHECKS[step].title : 'Report sent'}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
