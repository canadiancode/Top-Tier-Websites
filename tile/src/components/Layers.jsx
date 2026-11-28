import { useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion'
import { LAYERS } from '../content'
import { EASE, useSmoothScroll } from '../lib'
import { MaskHeading, Reveal } from './ui'

/*
 * Signature interaction: a tiled floor assembly drawn as a stepped cutaway and built from the bottom up
 * as you scroll. The slab is checked with a straightedge, the membrane rolls out with a lapped seam,
 * mortar is combed into ridges, then the tile drops onto it. Each layer steps back so all four stay visible.
 */
const DX = 64 // oblique depth, x
const DY = 40 // oblique depth, y
const XR = 470 // right edge of every front face
const SLABS = [
  { x: 24, y: 232, h: 64 }, // substrate
  { x: 104, y: 218, h: 12 }, // membrane
  { x: 184, y: 196, h: 20 }, // setting bed
  { x: 264, y: 168, h: 26 }, // tile
]
const top = ({ x, y }) => `M${x} ${y}H${XR}L${XR + DX} ${y - DY}H${x + DX}Z`
const side = ({ y, h }) => `M${XR} ${y}L${XR + DX} ${y - DY}V${y - DY + h}L${XR} ${y + h}Z`
const range = (from, to, step) => Array.from({ length: Math.floor((to - from) / step) + 1 }, (_, i) => from + i * step)
const AGGREGATE = range(0, 44, 1).map((i) => [36 + ((i * 97) % 426), 244 + ((i * 53) % 46), 1.1 + ((i * 7) % 5) * 0.32])
const BED_RIDGES = range(188, 462, 12)
const TILE_JOINTS = [264 + 68.7, 264 + 137.3]
const LABELS = [
  { x: 96, y: 212, ly: 110 },
  { x: 176, y: 198, ly: 82 },
  { x: 256, y: 176, ly: 110 },
  { x: 399, y: 148, ly: 82 },
]

function Slab({ s, tone, children }) {
  return (
    <>
      <path d={top(s)} className={`assembly__top assembly__top--${tone}`} />
      <path d={side(s)} className={`assembly__side assembly__side--${tone}`} />
      <rect x={s.x} y={s.y} width={XR - s.x} height={s.h} className={`assembly__front assembly__front--${tone}`} />
      {children}
    </>
  )
}

function Assembly({ active }) {
  const has = (i) => active >= i
  const [sub, mem, bed, tile] = SLABS
  const drop = (i, extra = {}) => ({
    initial: false,
    animate: has(i) ? { opacity: 1, y: 0 } : { opacity: 0, y: -36 },
    transition: { duration: 0.8, ease: EASE, ...extra },
  })
  return (
    <svg
      className="assembly"
      viewBox="0 62 560 248"
      role="img"
      aria-label={`Cutaway of a tiled floor, built up to the ${LAYERS[active].name.toLowerCase()} layer`}
    >
      {/* 1. Substrate */}
      <g>
        <Slab s={sub} tone="sub">
          {AGGREGATE.map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={y} r={r} className="assembly__aggregate" />
          ))}
        </Slab>
      </g>
      <motion.g initial={false} animate={{ opacity: active === 0 ? 1 : 0 }} transition={{ duration: 0.5, ease: EASE }}>
        <motion.g
          initial={false}
          animate={{ x: active === 0 ? [0, 120, 0] : 0 }}
          transition={{ duration: 5, ease: 'easeInOut', repeat: active === 0 ? Infinity : 0 }}
        >
          <path d={`M60 ${sub.y - 18}H300l6 -6H66Z`} className="assembly__straightedge" />
        </motion.g>
        <text x={XR + DX} y={sub.y - DY - 14} textAnchor="end" className="assembly__note">
          Straightedge check
        </text>
      </motion.g>

      {/* 2. Membrane, unrolled from the left, with a lapped seam */}
      <motion.g
        initial={false}
        style={{ originX: 0 }}
        animate={has(1) ? { opacity: 1, scaleX: 1 } : { opacity: 0, scaleX: 0.2 }}
        transition={{ duration: 0.9, ease: EASE }}
      >
        <Slab s={mem} tone="mem">
          <path d={`M300 ${mem.y}h30l${DX} ${-DY}h-30Z`} className="assembly__lap" />
          <rect x="300" y={mem.y} width="30" height={mem.h} className="assembly__lap" />
        </Slab>
      </motion.g>
      <motion.text
        x="340"
        y={mem.y - DY - 8}
        className="assembly__note"
        initial={false}
        animate={{ opacity: active === 1 ? 1 : 0 }}
        transition={{ duration: 0.5, delay: active === 1 ? 0.6 : 0 }}
      >
        2″ lapped seam
      </motion.text>

      {/* 3. Setting bed: combed ridges */}
      <motion.g {...drop(2)}>
        <path d={top(bed)} className="assembly__top assembly__top--bed" />
        {BED_RIDGES.map((x) => (
          <path key={x} d={`M${x} ${bed.y}l${DX} ${-DY}`} className="assembly__ridge-line" />
        ))}
        <path d={side(bed)} className="assembly__side assembly__side--bed" />
        <rect x={bed.x} y={bed.y + bed.h - 6} width={XR - bed.x} height="6" className="assembly__front assembly__front--bed" />
        {BED_RIDGES.map((x) => (
          <rect key={x} x={x - 3} y={bed.y} width="7" height={bed.h - 5} rx="1.2" className="assembly__front assembly__front--bed" />
        ))}
      </motion.g>

      {/* 4. Tile, dropped in with grout joints */}
      <motion.g {...drop(3, { duration: 0.9 })}>
        <Slab s={tile} tone="tile">
          {TILE_JOINTS.map((x) => (
            <g key={x}>
              <path d={`M${x} ${tile.y}l${DX} ${-DY}`} className="assembly__grout-line" />
              <rect x={x - 2} y={tile.y} width="4" height={tile.h} className="assembly__grout" />
            </g>
          ))}
          <path d={`M${tile.x + DX / 2} ${tile.y - DY / 2}H${XR + DX / 2}`} className="assembly__grout-line" />
        </Slab>
      </motion.g>

      {/* Callouts */}
      {LAYERS.map((l, i) => {
        const p = LABELS[i]
        return (
          <motion.g
            key={l.id}
            initial={false}
            animate={{ opacity: has(i) ? 1 : 0 }}
            transition={{ duration: 0.5, delay: has(i) ? 0.4 : 0 }}
            className={`assembly__callout ${active === i ? 'is-active' : ''}`}
          >
            <path d={`M${p.x} ${p.y}V${p.ly + 8}`} className="assembly__leader" />
            <circle cx={p.x} cy={p.y} r="3" className="assembly__pin" />
            <text x={p.x} y={p.ly} textAnchor="middle" className="assembly__label">
              {l.name}
            </text>
          </motion.g>
        )
      })}
    </svg>
  )
}

export default function Layers() {
  const ref = useRef(null)
  const [active, setActive] = useState(0)
  const { scrollTo } = useSmoothScroll()
  const listRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.55', 'end 0.7'] })
  const { scrollY } = useScroll()
  // The active layer is the last one whose top has crossed a line in the viewport. On narrow screens the
  // sticky drawing covers the upper half, so the line sits lower to match the text the visitor is reading.
  const sync = () => {
    const items = listRef.current?.children
    if (!items) return
    const line = window.innerHeight * (window.innerWidth <= 960 ? 0.74 : 0.6)
    let i = 0
    for (let k = 0; k < items.length; k++) if (items[k].getBoundingClientRect().top < line) i = k
    setActive((prev) => (prev === i ? prev : i))
  }
  useMotionValueEvent(scrollY, 'change', sync)
  const bar = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])
  const layer = LAYERS[active]

  return (
    <section className="layers section" id="layers" aria-labelledby="layers-title">
      <div className="container">
        <div className="layers__head">
          <MaskHeading className="h2" id="layers-title" lines={['Four layers.', 'Only one of', 'them shows.']} />
          <Reveal delay={0.15}>
            <p className="layers__intro">
              Scroll to build a tiled floor from the slab up. Each layer has a number it has to hit before the next one is
              allowed to cover it.
            </p>
          </Reveal>
        </div>

        <div ref={ref} className="layers__body">
          <div className="layers__stage">
            <div className="layers__panel">
              <div className="layers__tabs" role="group" aria-label="Jump to a layer">
                {LAYERS.map((l, i) => (
                  <button
                    key={l.id}
                    type="button"
                    className={`layers__tab ${i === active ? 'is-active' : ''} ${i < active ? 'is-done' : ''}`}
                    aria-pressed={i === active}
                    onClick={() => scrollTo(document.getElementById(`layer-${l.id}`))}
                  >
                    <span className="layers__tab-swatch" aria-hidden="true" />
                    {l.name}
                  </button>
                ))}
              </div>
              <Assembly active={active} />
              <div className="layers__readout" aria-live="polite">
                <span className="layers__readout-step">
                  Layer {active + 1} of {LAYERS.length} · {layer.name}
                </span>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={layer.spec}
                    className="layers__readout-value"
                    initial={{ y: 22, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -22, opacity: 0 }}
                    transition={{ duration: 0.45, ease: EASE }}
                  >
                    {layer.spec}
                  </motion.span>
                </AnimatePresence>
                <span className="layers__readout-caption">{layer.specLabel}</span>
                <span className="layers__progress" aria-hidden="true">
                  <motion.span style={{ width: bar }} />
                </span>
              </div>
            </div>
          </div>

          <ol className="layers__list" ref={listRef}>
            {LAYERS.map((l, i) => (
              <li key={l.id} id={`layer-${l.id}`} className={`layer ${i === active ? 'layer--active' : ''}`}>
                <span className="layer__count">{`${i + 1}/${LAYERS.length}`}</span>
                <h3 className="layer__name">{l.name}</h3>
                <p className="layer__spec">
                  <strong>{l.spec}</strong> {l.specLabel.toLowerCase()}
                </p>
                <p className="layer__body">{l.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
