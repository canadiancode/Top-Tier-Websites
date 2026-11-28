import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { LAYERS } from '../content'
import { EASE } from '../lib'
import { MaskHeading, Reveal } from './ui'

/*
 * Signature interaction: a roof cutaway that peels back one layer per scroll step.
 * The roof plane is drawn flat (x along the eave, y up the slope) and projected with one affine matrix,
 * so textures and cut lines stay true to the slope. Layers are listed top first in content.js.
 */
const W = 560 // eave length
const DEPTH = 300 // eave to ridge
const M = { a: 0.92, b: 0.2, c: 0.45, d: -0.62, e: 34, f: 214 } // roof plane → screen
const MATRIX = `matrix(${M.a} ${M.b} ${M.c} ${M.d} ${M.e} ${M.f})`
const FASCIA = `matrix(${M.a} ${M.b} 0 1 ${M.e} ${M.f})` // eave face: x along the eave, y straight down
const toScreen = (x, y) => [M.e + M.a * x + M.c * y, M.f + M.b * x + M.d * y]

const N = LAYERS.length
// Where each layer's cut edge comes to rest, as a share of the eave (stepped cutaway). The deck never peels.
const REST = { shingles: 0.64, starter: 0.54, underlayment: 0.4, ice: 0.22, deck: 0 }
// Where each layer's number pin sits once it is exposed (roof-plane coordinates).
const PIN = {
  shingles: [0.82 * W, 170],
  starter: [0.59 * W, 13],
  underlayment: [0.47 * W, 190],
  ice: [0.31 * W, 58],
  deck: [0.1 * W, 170],
}
// Band each layer covers up the slope: [from, to].
const BAND = { shingles: [0, DEPTH], starter: [0, 26], underlayment: [0, DEPTH], ice: [0, 112], deck: [0, DEPTH] }

function usePeel(progress, i, still) {
  const at = (i + 1) / N
  return useTransform(progress, [at - 0.13, at - 0.01], still ? [1, 1] : [0, 1])
}

/* A rect whose x, width and opacity follow motion values. Attributes are written directly, so the
   server render and the first client render agree (framer's motion.rect maps x/y to transforms). */
const isMV = (v) => typeof v?.get === 'function'

function LiveRect({ x, width: w, opacity, ...rest }) {
  const ref = useRef(null)
  const width = isMV(w) ? w : null
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const apply = () => {
      el.setAttribute('x', x.get())
      if (width) el.setAttribute('width', width.get())
      if (opacity) el.style.opacity = opacity.get()
    }
    apply()
    const offs = [x, width, opacity].filter(Boolean).map((mv) => mv.on('change', apply))
    return () => offs.forEach((off) => off())
  }, [x, width, opacity])
  return (
    <rect
      ref={ref}
      x={x.get()}
      width={width ? width.get() : w}
      style={opacity ? { opacity: opacity.get() } : undefined}
      {...rest}
    />
  )
}

function PeelLayer({ layer, peel }) {
  const rest = REST[layer.id] * W
  const cut = useTransform(peel, (p) => p * rest)
  const width = useTransform(cut, (c) => W - c)
  const shade = useTransform(peel, [0, 0.04], [0, 1])
  const shadeX = useTransform(cut, (c) => c - 16)
  const [y0, y1] = BAND[layer.id]
  return (
    <g className={`cut cut--${layer.id}`}>
      {/* soft shadow the lifted edge casts on the layer below */}
      <LiveRect x={shadeX} opacity={shade} y={y0} width="16" height={y1 - y0} fill="url(#cut-shade)" />
      <LiveRect x={cut} width={width} y={y0} height={y1 - y0} fill={`url(#tex-${layer.id})`} />
      {layer.id === 'shingles' && <LiveRect x={cut} width={width} y={DEPTH - 16} height="16" className="cut__ridge" />}
      {/* lifted edge highlight */}
      <LiveRect x={cut} opacity={shade} y={y0} width="3" height={y1 - y0} className="cut__edge" />
    </g>
  )
}

function EaveEdge({ peel, rest, z0, z1, className }) {
  const cut = useTransform(peel, (p) => p * rest * W)
  const width = useTransform(cut, (c) => W - c)
  return <LiveRect x={cut} width={width} y={z0} height={z1 - z0} className={className} />
}

function RoofCutaway({ progress, active, still }) {
  const peels = [usePeel(progress, 0, still), usePeel(progress, 1, still), usePeel(progress, 2, still), usePeel(progress, 3, still)]
  // Painter's order: deck first, shingles last.
  const order = [...LAYERS].reverse()
  return (
    <svg className="roof" viewBox="20 14 680 368" role="img" aria-labelledby="roof-svg-title">
      <title id="roof-svg-title">
        Cutaway of a sloped roof showing, from top to bottom: architectural shingles, starter course and drip edge, synthetic
        underlayment, ice and water shield, and the roof deck.
      </title>
      <defs>
        <linearGradient id="cut-shade" x1="0" x2="1">
          <stop offset="0" stopColor="#0c0f12" stopOpacity="0" />
          <stop offset="1" stopColor="#0c0f12" stopOpacity="0.38" />
        </linearGradient>
        <pattern id="tex-deck" width="160" height="80" patternUnits="userSpaceOnUse">
          <rect width="160" height="80" className="tex__deck" />
          <path d="M0 0.5H160M0.5 0V40M80.5 40V80" className="tex__deck-seam" />
          <path d="M20 12h1M52 30h1M104 18h1M136 8h1M30 58h1M66 70h1M118 52h1M146 66h1M8 34h1M92 46h1" className="tex__deck-fleck" />
          <path d="M6 20.5H74M86 60.5H154" className="tex__deck-nails" />
        </pattern>
        <pattern id="tex-ice" width="72" height="24" patternUnits="userSpaceOnUse">
          <rect width="72" height="24" className="tex__ice" />
          <path d="M0 12.5H30M42 12.5H72" className="tex__ice-print" />
        </pattern>
        <pattern id="tex-underlayment" width="96" height="60" patternUnits="userSpaceOnUse">
          <rect width="96" height="60" className="tex__under" />
          <path d="M0 0.5H96" className="tex__under-lap" />
          <path d="M8 20h18M56 20h18M30 42h18M78 42h18" className="tex__under-print" />
          <circle cx="4" cy="30" r="1.6" className="tex__under-cap" />
          <circle cx="52" cy="30" r="1.6" className="tex__under-cap" />
        </pattern>
        <pattern id="tex-starter" width="40" height="26" patternUnits="userSpaceOnUse">
          <rect width="40" height="26" className="tex__starter" />
          <path d="M0 13.5H40" className="tex__starter-seal" />
        </pattern>
        <pattern id="tex-shingles" width="120" height="44" patternUnits="userSpaceOnUse">
          <rect width="120" height="44" className="tex__sh" />
          <path d="M0 0H26V22H0ZM58 0H84V22H58ZM70 22H98V44H70ZM12 22H36V44H12Z" className="tex__sh-tone" />
          <path d="M0 21.5H120M0 43.5H120" className="tex__sh-course" />
          <path d="M26.5 0V22M58.5 0V22M96.5 0V22M12.5 22V44M48.5 22V44M84.5 22V44" className="tex__sh-slot" />
        </pattern>
      </defs>

      {/* Eave face: deck edge, drip edge, fascia and gutter */}
      <g transform={FASCIA}>
        <rect x="0" y="0" width={W} height="9" className="eave__deck" />
        <rect x="0" y="9" width={W} height="36" className="eave__fascia" />
        <rect x="0" y="14" width={W} height="26" rx="3" className="eave__gutter" />
        <rect x="0" y="14" width={W} height="2" className="eave__gutter-lip" />
        <EaveEdge peel={peels[1]} rest={REST.starter} z0={-2} z1={7} className="eave__drip" />
        <EaveEdge peel={peels[0]} rest={REST.shingles} z0={-5} z1={3} className="eave__shingle" />
      </g>

      {/* Roof plane, deck up */}
      <g transform={MATRIX}>
        {order.map((layer) => {
          const i = LAYERS.indexOf(layer)
          if (layer.id === 'deck') return <rect key="deck" width={W} height={DEPTH} fill="url(#tex-deck)" />
          return <PeelLayer key={layer.id} layer={layer} peel={peels[i]} />
        })}
        <rect width={W} height={DEPTH} className="roof__outline" />
      </g>

      {/* Numbered pins for every exposed layer */}
      {LAYERS.map((l, i) => {
        const [x, y] = toScreen(...PIN[l.id])
        const shown = still || i <= active
        return (
          <motion.g
            key={l.id}
            className={`roof__pin ${i === active && !still ? 'roof__pin--on' : ''}`}
            initial={false}
            animate={{ opacity: shown ? 1 : 0, scale: shown ? 1 : 0.4 }}
            transition={{ duration: 0.5, ease: EASE }}
            style={{ transformOrigin: `${x}px ${y}px` }}
          >
            <circle cx={x} cy={y} r="15" />
            <text x={x} y={y + 5} textAnchor="middle">
              {i + 1}
            </text>
          </motion.g>
        )
      })}
    </svg>
  )
}

export default function Layers() {
  const trackRef = useRef(null)
  const reduce = useReducedMotion()
  const still = Boolean(reduce)
  const [active, setActive] = useState(0)
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start start', 'end end'] })
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const i = Math.min(N - 1, Math.max(0, Math.floor(v * N)))
    setActive((prev) => (prev === i ? prev : i))
  })
  const bar = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  return (
    <section className={`layers ${still ? 'layers--still' : ''}`} id="layers" aria-labelledby="layers-title">
      <div className="container layers__head">
        <MaskHeading className="h2" id="layers-title" lines={['Peel back a roof', 'with us.']} />
        <Reveal delay={0.15}>
          <p className="layers__intro">
            Scroll to strip a roof down to its deck. Each layer is its own line on your quote, and each one is something a
            cheap roof quietly skips.
          </p>
        </Reveal>
      </div>

      <div ref={trackRef} className="layers__track">
        <div className="layers__sticky">
          <div className="container layers__grid">
            <div className="layers__stage">
              <RoofCutaway progress={scrollYProgress} active={active} still={still} />
              <div className="layers__meter" aria-hidden="true">
                <span className="layers__count">
                  Layer <strong>{active + 1}</strong> of {N}
                </span>
                <span className="layers__bar">
                  <motion.span style={{ width: bar }} />
                </span>
              </div>
            </div>

            <ol className="layers__list">
              {LAYERS.map((l, i) => {
                const on = still || i === active
                return (
                  <li key={l.id} className={`layer ${on ? 'layer--on' : ''} ${i < active ? 'layer--done' : ''}`}>
                    <h3 className="layer__name">
                      <span className="layer__n" aria-hidden="true">
                        {i + 1}
                      </span>
                      {l.name}
                    </h3>
                    <div className="layer__more">
                      <div>
                        <p className="layer__role">{l.role}</p>
                        <p className="layer__body">{l.body}</p>
                        <p className="layer__check">
                          <span>What we check</span> {l.check}
                        </p>
                      </div>
                    </div>
                  </li>
                )
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
