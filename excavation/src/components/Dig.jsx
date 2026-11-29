import { useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { DIG_STAGES } from '../content'
import { EASE } from '../lib'
import { MaskHeading, Reveal } from './ui'

/*
 * The signature interaction: one basement dig in cross-section, driven by scroll.
 * Locate → strip topsoil → excavate → bench & shore → backfill & compact, with a live depth gauge.
 * Scale: 100 SVG units = 1 m. Ground surface sits at y = G.
 */
const W = 1000
const H = 600
const G = 170
const M = 100 // px per metre
const MAX_DEPTH = 2.7
const LOADS = 19
const STAGES = DIG_STAGES.length

const clamp01 = (v) => Math.min(1, Math.max(0, v))
const lerp = (a, b, t) => a + (b - a) * t
const ease = (t) => 1 - Math.pow(1 - t, 3)
const fmt = (m) => (m <= 0.004 ? '0.00' : `−${m.toFixed(2)}`)

/** Everything the drawing needs, derived from scroll progress (0 → 1). */
function digState(p) {
  const s = clamp01(p) * STAGES
  const stage = Math.min(STAGES - 1, Math.floor(s))
  const strip = ease(clamp01(s - 1))
  const dig = ease(clamp01(s - 2))
  const depth = strip * 0.3 + dig * (MAX_DEPTH - 0.3)
  const bench = ease(clamp01(s - 3))
  const found = ease(clamp01((s - 4) * 3))
  const fillT = clamp01((s - 4.25) / 0.7)
  const fill = s < 4.25 ? MAX_DEPTH : MAX_DEPTH * (1 - fillT)
  const loads = Math.round((depth / MAX_DEPTH) * LOADS)
  const lifts = Math.floor((MAX_DEPTH - fill) / 0.3 + 0.001)

  // Where the excavator's bucket is: parked, then digging at the cut floor, then lifting over the new
  // foundation wall to place backfill in the gap beside it.
  const yb = G + depth * M
  // Parked on the ground out front, then reaching in; the deeper the cut, the closer the bucket works.
  let bx = lerp(560, 430, depth / MAX_DEPTH)
  let by = depth > 0.02 ? yb - 18 : G - 14
  if (s >= 4 && s < 4.25) {
    const k = (s - 4) / 0.25
    bx = lerp(430, 342, k)
    by = yb - 18 - Math.sin(k * Math.PI) * (yb - G + 2)
  } else if (s >= 4.25) {
    bx = 342
    by = G + fill * M - 18
  }
  return {
    stage,
    locate: ease(clamp01(s * 1.6)),
    depth,
    bench,
    found,
    fill,
    filling: s >= 4.25,
    loads,
    lifts,
    bucket: [bx, by],
    gauge: stage === STAGES - 1 ? fill : depth,
  }
}

/* Cut geometry (x in SVG units): benched on the open left side, vertical and shored on the neighbour side. */
const CUT_L = 320
const CUT_R = 720

/** The void of the cut. */
function cutPath(depth, bench) {
  const yb = G + depth * M
  if (depth <= 0.001) return ''
  const x0 = lerp(CUT_L, 260, bench)
  const x1 = lerp(CUT_L, 290, bench)
  const y1 = G + 90
  const y2 = G + 180
  const pts = [[x0, G]]
  pts.push([x0, Math.min(y1, yb)])
  if (yb > y1) pts.push([x1, y1], [x1, Math.min(y2, yb)])
  if (yb > y2) pts.push([CUT_L, y2], [CUT_L, yb])
  pts.push([CUT_R, yb], [CUT_R, G])
  return `M${pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}Z`
}

const UTILITIES = [
  { id: 'gas', x: 36, depth: 0.9, r: 6 },
  { id: 'comms', x: 72, depth: 0.6, r: 5 },
  { id: 'water', x: 108, depth: 1.5, r: 8 },
]

/* Excavator: boom pivot and two-link arm solved by simple inverse kinematics, elbow up. */
const PIVOT = [222, G - 58]
const BOOM = 240
const STICK = 150

function armTo([tx, ty]) {
  const [px, py] = PIVOT
  const dx = tx - px
  const dy = ty - py
  const d = Math.min(BOOM + STICK - 1, Math.max(Math.abs(BOOM - STICK) + 1, Math.hypot(dx, dy)))
  const a = Math.atan2(dy, dx)
  const b = Math.acos((BOOM * BOOM + d * d - STICK * STICK) / (2 * BOOM * d))
  const elbow = [px + BOOM * Math.cos(a - b), py + BOOM * Math.sin(a - b)]
  const tip = [px + d * Math.cos(a), py + d * Math.sin(a)]
  return { elbow, tip }
}

function Excavator({ bucket }) {
  const { elbow, tip } = armTo(bucket)
  const [px, py] = PIVOT
  const [ex, ey] = elbow
  const [x, y] = tip
  return (
    <g className="xsec__machine">
      <rect x="112" y={G - 20} width="136" height="20" rx="10" className="xsec__tracks" />
      <path d={`M120 ${G - 22} V${G - 56} Q120 ${G - 64} 128 ${G - 64} H196 V${G - 98} H232 Q240 ${G - 98} 240 ${G - 90} V${G - 22}Z`} />
      <rect x="203" y={G - 92} width="30" height="24" rx="3" className="xsec__glass" />
      <path d={`M${px} ${py} L${ex.toFixed(1)} ${ey.toFixed(1)}`} className="xsec__boom" />
      <path d={`M${ex.toFixed(1)} ${ey.toFixed(1)} L${x.toFixed(1)} ${y.toFixed(1)}`} className="xsec__stick" />
      <path
        d={`M${x - 4} ${y - 12} Q${x + 22} ${y - 8} ${x + 18} ${y + 14} L${x - 10} ${y + 16} Q${x - 14} ${y + 2} ${x - 4} ${y - 12}Z`}
        className="xsec__bucket"
      />
      <circle cx={px} cy={py} r="5" className="xsec__pin" />
      <circle cx={ex} cy={ey} r="4.5" className="xsec__pin" />
    </g>
  )
}

function CrossSection({ st }) {
  const void_ = cutPath(st.depth, st.bench)
  const yb = G + st.depth * M
  const yFill = G + st.fill * M
  const showThreshold = st.depth > 1.2
  return (
    <svg
      className="xsec"
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`Cross-section of a basement dig at the ${DIG_STAGES[st.stage].title.toLowerCase()} stage, ${st.depth.toFixed(1)} metres deep`}
    >
      <defs>
        <pattern id="xsec-till" width="22" height="22" patternUnits="userSpaceOnUse">
          <circle cx="5" cy="6" r="1.6" className="xsec__grain" />
          <circle cx="16" cy="15" r="2.2" className="xsec__grain" />
        </pattern>
        <pattern id="xsec-gravel" width="16" height="14" patternUnits="userSpaceOnUse">
          <circle cx="4" cy="4" r="2.6" className="xsec__grain" />
          <circle cx="12" cy="10" r="2" className="xsec__grain" />
        </pattern>
        <pattern id="xsec-lifts" width="40" height="30" patternUnits="userSpaceOnUse">
          <path d="M0 29.5H40" className="xsec__lift-line" />
          <circle cx="10" cy="12" r="1.6" className="xsec__grain" />
          <circle cx="28" cy="20" r="1.3" className="xsec__grain" />
        </pattern>
        <clipPath id="xsec-void">{void_ && <path d={void_} />}</clipPath>
      </defs>

      {/* Ground: topsoil, silty clay, glacial till, dense gravel */}
      <rect x="0" y={G} width={W} height={30} className="xsec__topsoil" />
      <rect x="0" y={G + 30} width={W} height={120} className="xsec__clay" />
      <rect x="0" y={G + 150} width={W} height={170} className="xsec__till" />
      <rect x="0" y={G + 150} width={W} height={170} fill="url(#xsec-till)" />
      <rect x="0" y={G + 320} width={W} height={H - G - 320} className="xsec__gravel" />
      <rect x="0" y={G + 320} width={W} height={H - G - 320} fill="url(#xsec-gravel)" />
      <g className="xsec__strata-labels">
        <text x={W - 14} y={G + 21} textAnchor="end">Topsoil</text>
        <text x={W - 14} y={G + 96} textAnchor="end">Silty clay</text>
        <text x={W - 14} y={G + 240} textAnchor="end">Glacial till</text>
        <text x={W - 14} y={G + 380} textAnchor="end">Dense gravel</text>
      </g>

      {/* Neighbouring house and its footing, 1 m down: the reason the right wall is shored */}
      <g className="xsec__neighbour">
        <path d={`M766 ${G} V${G - 74} L822 ${G - 112} L878 ${G - 74} V${G}`} />
        <rect x="762" y={G} width="120" height={100} className="xsec__neighbour-wall" />
        <rect x="754" y={G + 92} width="136" height={14} rx="2" className="xsec__neighbour-footing" />
        <text x="822" y={G - 34} textAnchor="middle">
          Neighbour
        </text>
      </g>

      {/* Utilities crossing the lot (pipes seen end-on), with locate flags on the surface */}
      {UTILITIES.map((u, i) => (
        <g key={u.id} className={`xsec__util xsec__util--${u.id}`}>
          <circle cx={u.x} cy={G + u.depth * M} r={u.r} />
          <motion.g
            initial={false}
            animate={{ opacity: st.locate, y: (1 - st.locate) * 14 }}
            transition={{ duration: 0.4, ease: EASE, delay: i * 0.05 }}
          >
            <path d={`M${u.x} ${G} V${G - 34}`} className="xsec__flag-pole" />
            <path d={`M${u.x} ${G - 34} L${u.x + 16} ${G - 28} L${u.x} ${G - 22}Z`} className="xsec__flag" />
            <rect x={u.x - 11} y={G - 3} width="22" height="5" rx="1" className="xsec__paint" />
          </motion.g>
        </g>
      ))}

      {/* White-paint outline of the cut, on the surface */}
      <motion.path
        d={`M260 ${G - 1} H${CUT_R}`}
        className="xsec__outline"
        initial={false}
        animate={{ pathLength: st.locate, opacity: st.depth > 0.05 ? 0 : 1 }}
        transition={{ duration: 0.5, ease: EASE }}
      />

      {/* The cut itself */}
      {void_ && <path d={void_} className="xsec__void" />}

      {/* Backfill rising in compacted lifts, clipped to the cut */}
      {void_ && st.filling && (
        <g clipPath="url(#xsec-void)">
          <rect x="240" y={yFill} width="500" height={yb - yFill + 2} className="xsec__fill" />
          <rect x="240" y={yFill} width="500" height={yb - yFill + 2} fill="url(#xsec-lifts)" />
        </g>
      )}

      {/* Shoring on the neighbour side: soldier piles with timber lagging */}
      {st.depth > 0.05 && (
        <g className="xsec__shoring" style={{ opacity: st.bench }}>
          <rect x={CUT_R - 6} y={G - 8} width="10" height={Math.max(0, yb - G + 8)} className="xsec__pile" />
          {Array.from({ length: Math.floor((yb - G) / 22) }, (_, i) => (
            <path key={i} d={`M${CUT_R - 14} ${G + 11 + i * 22}H${CUT_R}`} className="xsec__lagging" />
          ))}
        </g>
      )}

      {/* Foundation and drain tile, placed before backfill */}
      <g
        className="xsec__foundation"
        style={{ opacity: st.found, transform: `translateY(${(1 - st.found) * 18}px)` }}
      >
        <rect x="356" y={G + 254} width="52" height="16" rx="2" />
        <rect x="632" y={G + 254} width="52" height="16" rx="2" />
        <rect x="372" y={G - 30} width="20" height="286" />
        <rect x="648" y={G - 30} width="20" height="286" />
        <rect x="392" y={G + 246} width="256" height="10" />
        <rect x="392" y={G - 30} width="256" height="276" className="xsec__basement" />
        <circle cx="344" cy={G + 262} r="7" className="xsec__tile" />
        <circle cx="696" cy={G + 262} r="7" className="xsec__tile" />
      </g>

      {/* 1.2 m line: past it, nobody enters until walls are sloped, benched or shored */}
      <g className="xsec__threshold" style={{ opacity: showThreshold ? 1 : 0 }}>
        <path d={`M${CUT_L} ${G + 120}H${CUT_R}`} />
        <text x={CUT_L + 12} y={G + 112}>
          1.2 m
        </text>
      </g>

      {/* Grade line, then the machine on top */}
      <path d={`M0 ${G}H${W}`} className="xsec__grade" />
      <Excavator bucket={st.bucket} />
      <text x="14" y={G - 54} className="xsec__street">
        Street side
      </text>
    </svg>
  )
}

function Gauge({ st }) {
  const label = DIG_STAGES[st.stage].depthLabel
  const pct = (st.gauge / 3) * 100
  return (
    <div className="gauge" aria-hidden="true">
      <div className="gauge__scale">
        {[0, 0.5, 1, 1.5, 2, 2.5, 3].map((m) => (
          <span key={m} className="gauge__tick" style={{ top: `${(m / 3) * 100}%` }}>
            {m.toFixed(1)}
          </span>
        ))}
        <span className="gauge__fill" style={{ height: `${pct}%` }} />
        <span className="gauge__marker" style={{ top: `${pct}%` }} />
      </div>
    </div>
  )
}

export function Dig() {
  const track = useRef(null)
  const [p, setP] = useState(0)
  const { scrollYProgress } = useScroll({ target: track, offset: ['start start', 'end end'] })
  useMotionValueEvent(scrollYProgress, 'change', (v) => setP(Math.round(v * 1000) / 1000))
  const st = digState(p)
  const stage = DIG_STAGES[st.stage]

  return (
    <section className="dig section--dark" id="dig" aria-labelledby="dig-title">
      <div className="container dig__head">
        <MaskHeading className="h2" id="dig-title" lines={['One basement dig,', 'from paint to', 'packed fill.']} />
        <Reveal delay={0.15}>
          <p className="dig__intro">
            Scroll through a typical three-metre basement next to an older house. This is the order every one of our
            digs follows, and why each step comes before the next.
          </p>
        </Reveal>
      </div>

      <div ref={track} className="dig__track">
        <div className="dig__sticky">
          <div className="container dig__grid">
            <div className="dig__panel">
              <div className="dig__figure">
                <CrossSection st={st} />
                <Gauge st={st} />
              </div>
              <div className="dig__readout" data-depth={st.gauge.toFixed(2)}>
                <span className="dig__readout-label">{stage.depthLabel}</span>
                <span className="dig__readout-value">
                  {fmt(st.gauge)}
                  <small> m</small>
                </span>
                <span className="dig__readout-meta">
                  {st.stage === STAGES - 1
                    ? `${st.lifts} of 9 lifts placed`
                    : `${st.loads} ${st.loads === 1 ? 'load' : 'loads'} out, ticketed`}
                </span>
              </div>
            </div>

            <div className="dig__steps">
              <p className="dig__count" aria-live="polite">
                Step {st.stage + 1} of {STAGES}
              </p>
              <ol className="dig__list">
                {DIG_STAGES.map((d, i) => (
                  <li key={d.id} className={`dig-stage ${i === st.stage ? 'dig-stage--on' : ''} ${i < st.stage ? 'dig-stage--done' : ''}`}>
                    <h3 className="dig-stage__title">
                      <span className="dig-stage__num" aria-hidden="true">
                        {i + 1}
                      </span>
                      {d.title}
                    </h3>
                    <p className="dig-stage__body">{d.body}</p>
                  </li>
                ))}
              </ol>
              <div className="dig__mobile-body" aria-hidden="true">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={stage.id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.35, ease: EASE }}
                  >
                    <strong>{stage.title}</strong>
                    <p>{stage.body}</p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
