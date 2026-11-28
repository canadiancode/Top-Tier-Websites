import { useMemo, useRef, useState } from 'react'
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { FORMATS, PLANNER_STAGES, SPECIES } from '../content'
import { MaskHeading, Reveal } from './ui'

/*
 * Signature interaction: a room plan that gets laid the way a crew lays it.
 * Scroll through the pinned track and the room goes subfloor → underlay → rows → trim.
 * Species and format can be switched at any point; the order quantity and waste allowance
 * update with the format, because herringbone wastes more than straight plank.
 */

const FT = 36 // px per foot in the plan
const ROOM = { w: 18, h: 13 } // feet
const PAD = 24
const W = ROOM.w * FT + PAD * 2
const H = ROOM.h * FT + PAD * 2
const RX = PAD
const RY = PAD
const RW = ROOM.w * FT
const RH = ROOM.h * FT
const AREA = ROOM.w * ROOM.h
const BOX_COVERAGE = { plank: 20, wide: 24, herringbone: 15 } // sq ft per box (typical)
// Row start offsets as a fraction of plank length. Neighbouring rows always differ by at least
// 6″ (an eighth of a 48″ plank), so end joints never line up, the way a crew racks out boxes.
const STAGGER = [0, 0.38, 0.71, 0.2, 0.55, 0.88, 0.3, 0.63, 0.12, 0.47, 0.8]

const tone = (a, b) => Math.abs((a * 73856093) ^ (b * 19349663)) % 5

function straightPlanks(format) {
  const h = (format.width / 12) * FT
  const len = (format.length / 12) * FT
  const rows = Math.ceil(RH / h)
  const out = []
  for (let r = 0; r < rows; r++) {
    let x = RX - STAGGER[r % STAGGER.length] * len
    let i = 0
    while (x < RX + RW) {
      out.push({ key: `${r}-${i}`, x, y: RY + r * h, w: len, h, row: r, t: tone(r, i) })
      x += len
      i++
    }
  }
  return { planks: out, rows }
}

function herringbonePlanks(format) {
  const w = (format.width / 12) * FT
  const l = (format.length / 12) * FT
  const cx = RX + RW / 2
  const cy = RY + RH / 2
  const c = Math.SQRT1_2
  // Rotate by −45° about the room centre so the zigzag runs along the room's long side.
  const rot = (x, y) => [cx + (x - cx) * c + (y - cy) * c, cy - (x - cx) * c + (y - cy) * c]
  const out = []
  const reach = Math.hypot(RW, RH) / 2 + l * 2
  for (let s = -40; s <= 40; s++) {
    const ox = cx + s * (l + w)
    const oy = cy + s * (w - l)
    for (let n = -40; n <= 40; n++) {
      const hx = ox + n * w
      const hy = oy + n * w
      const vx = ox + l + n * w
      const vy = oy + (n + 1) * w - l
      for (const p of [
        { x: hx, y: hy, w: l, h: w, k: 'h' },
        { x: vx, y: vy, w, h: l, k: 'v' },
      ]) {
        const [mx, my] = rot(p.x + p.w / 2, p.y + p.h / 2)
        if (Math.abs(mx - cx) > RW / 2 + l || Math.abs(my - cy) > RH / 2 + l) continue
        if (Math.hypot(p.x - cx, p.y - cy) > reach) continue
        out.push({ ...p, key: `${s}-${n}-${p.k}`, order: my, t: tone(s + 50, n * 2 + (p.k === 'h' ? 0 : 1) + 100) })
      }
    }
  }
  out.sort((a, b) => a.order - b.order)
  const rowH = w * 2
  const top = out[0]?.order ?? 0
  out.forEach((p) => (p.row = Math.floor((p.order - top) / rowH)))
  return { planks: out, rows: (out.at(-1)?.row ?? 0) + 1, transform: `rotate(-45 ${cx} ${cy})` }
}

function stageFor(p) {
  if (p < 0.14) return 0
  if (p < 0.28) return 1
  if (p < 0.9) return 2
  return 3
}

function Chips({ legend, name, options, value, onChange }) {
  return (
    <fieldset className="pchips">
      <legend>{legend}</legend>
      <div className="pchips__row">
        {options.map((o) => (
          <label key={o.id} className={`pchip ${value === o.id ? 'pchip--on' : ''}`}>
            <input type="radio" name={name} value={o.id} checked={value === o.id} onChange={() => onChange(o.id)} />
            {o.swatch && <span className="pchip__swatch" style={{ background: o.swatch }} aria-hidden="true" />}
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

export default function Planner() {
  const trackRef = useRef(null)
  const reduced = useReducedMotion()
  const [speciesId, setSpeciesId] = useState(SPECIES[0].id)
  const [formatId, setFormatId] = useState(FORMATS[0].id)
  const [progress, setProgress] = useState(0)

  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start start', 'end end'] })
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const q = Math.round(Math.min(1, Math.max(0, v)) * 400) / 400
    setProgress((prev) => (prev === q ? prev : q))
  })
  const bar = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  const p = reduced ? 1 : progress
  const stage = stageFor(p)
  const species = SPECIES.find((s) => s.id === speciesId)
  const format = FORMATS.find((f) => f.id === formatId)
  const layout = useMemo(() => (format.id === 'herringbone' ? herringbonePlanks(format) : straightPlanks(format)), [format])

  const layFrac = Math.min(1, Math.max(0, (p - 0.28) / 0.6))
  const rowsLaid = stage < 2 ? 0 : stage === 3 ? layout.rows : Math.min(layout.rows, Math.ceil(layFrac * layout.rows))
  const underlayFrac = stage === 0 ? 0 : stage === 1 ? Math.min(1, (p - 0.14) / 0.12) : 1
  const order = Math.ceil(AREA * (1 + format.waste / 100))
  const boxes = Math.ceil(order / BOX_COVERAGE[format.id])
  const done = stage === 3

  const speciesOptions = SPECIES.map((s) => ({ ...s, swatch: s.tones[0] }))

  return (
    <section className="planner section" id="planner" aria-labelledby="planner-title">
      <div className="container planner__head">
        <MaskHeading className="h2" id="planner-title" lines={['Watch a room go', 'down, row by row.']} />
        <Reveal delay={0.15}>
          <p className="planner__intro">
            Pick a species and a format, then keep scrolling. This is the order our crews work in, and the maths behind
            your quote: floor area, a waste allowance that suits the pattern, and boxes to order.
          </p>
        </Reveal>
      </div>

      <div ref={trackRef} className="planner__track">
        <div className="planner__sticky">
          <div className="container planner__stage">
            <div className="planner__plan">
              <svg
                className="roomplan"
                viewBox={`0 0 ${W} ${H}`}
                role="img"
                aria-label={`Room plan, 18 by 13 feet, ${species.label.toLowerCase()} in ${format.label.toLowerCase()} format. ${rowsLaid} of ${layout.rows} rows laid.`}
                data-species={species.id}
                data-format={format.id}
                data-laid={rowsLaid}
                data-rows={layout.rows}
              >
                <defs>
                  <clipPath id="plan-room">
                    <rect x={RX} y={RY} width={RW} height={RH} />
                  </clipPath>
                  <pattern id="plan-slab" width="18" height="18" patternUnits="userSpaceOnUse">
                    <rect width="18" height="18" className="plan__slab" />
                    <circle cx="5" cy="6" r="0.9" className="plan__fleck" />
                    <circle cx="13" cy="14" r="0.7" className="plan__fleck" />
                  </pattern>
                </defs>

                <rect x={RX} y={RY} width={RW} height={RH} fill="url(#plan-slab)" />

                <g className={`plan__spots ${stage === 0 ? 'is-on' : ''}`}>
                  <circle cx={RX + RW * 0.27} cy={RY + RH * 0.34} r="38" />
                  <circle cx={RX + RW * 0.72} cy={RY + RH * 0.7} r="30" />
                  <line x1={RX + 30} y1={RY + RH * 0.52} x2={RX + 30 + 10 * FT} y2={RY + RH * 0.52} />
                  <text x={RX + 36} y={RY + RH * 0.52 - 10}>
                    10 ft straightedge · max dip 3/16″
                  </text>
                </g>

                <g clipPath="url(#plan-room)">
                  {Array.from({ length: Math.ceil(RW / 108) }, (_, i) => (
                    <rect
                      key={i}
                      className="plan__underlay"
                      x={RX + i * 108}
                      y={RY}
                      width="106"
                      height={RH}
                      style={{
                        transform: `scaleY(${Math.min(1, Math.max(0, underlayFrac * Math.ceil(RW / 108) - i))})`,
                        transformOrigin: `0 ${RY}px`,
                      }}
                    />
                  ))}
                </g>

                <g clipPath="url(#plan-room)">
                  <g transform={layout.transform}>
                    {layout.planks.map((k) => (
                      <rect
                        key={`${format.id}-${k.key}`}
                        className={`plank ${k.row < rowsLaid ? 'is-laid' : ''}`}
                        x={k.x + 0.6}
                        y={k.y + 0.6}
                        width={k.w - 1.2}
                        height={k.h - 1.2}
                        rx="1.2"
                        fill={species.tones[k.t]}
                      />
                    ))}
                  </g>
                </g>

                <rect x={RX + 5} y={RY + 5} width={RW - 10} height={RH - 10} className="plan__gap" />
                <rect x={RX + 5.5} y={RY + 5.5} width={RW - 11} height={RH - 11} className={`plan__base ${done ? 'is-on' : ''}`} />
                <rect x={RX} y={RY} width={RW} height={RH} className="plan__walls" />
                <rect
                  x={RX + RW - 4}
                  y={RY + RH * 0.38}
                  width="8"
                  height={FT * 3}
                  className={`plan__door ${done ? 'is-on' : ''}`}
                />
              </svg>
              <p className="planner__scale" aria-hidden="true">
                Plan view · 18 × 13 ft room · dotted line marks the 3/8″ expansion gap
              </p>
            </div>

            <div className="planner__panel">
              <ol className="pstages">
                {PLANNER_STAGES.map((s, i) => (
                  <li
                    key={s.id}
                    className={`pstage ${i === stage ? 'pstage--on' : ''} ${i < stage ? 'pstage--done' : ''}`}
                    aria-current={i === stage ? 'step' : undefined}
                  >
                    <span className="pstage__num" aria-hidden="true">
                      {i + 1}
                    </span>
                    <span className="pstage__text">
                      <strong>{s.title}</strong>
                      <span>{s.body}</span>
                    </span>
                  </li>
                ))}
              </ol>
              <span className="planner__progress" aria-hidden="true">
                <motion.span style={{ width: reduced ? '100%' : bar }} />
              </span>

              <dl className="preadout" aria-live="polite">
                <div>
                  <dt>Floor area</dt>
                  <dd>{AREA} sq ft</dd>
                </div>
                <div>
                  <dt>Waste allowance</dt>
                  <dd>+{format.waste}%</dd>
                </div>
                <div>
                  <dt>To order</dt>
                  <dd>
                    {order} sq ft · {boxes} boxes
                  </dd>
                </div>
                <div>
                  <dt>Rows laid</dt>
                  <dd className="preadout__rows">
                    {rowsLaid} / {layout.rows}
                  </dd>
                </div>
              </dl>

              <div className="planner__controls">
                <Chips legend="Species" name="species" options={speciesOptions} value={speciesId} onChange={setSpeciesId} />
                <Chips legend="Format" name="format" options={FORMATS} value={formatId} onChange={setFormatId} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
