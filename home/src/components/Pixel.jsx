import { useMemo, useRef } from 'react'
import { COLORS, layoutWord, markCells, rand } from '../brand'
import { useSeen } from '../lib'

/* ---------- Brand ---------- */

/** The three-tier mark. `tone="light"` swaps the green tiers to paper for dark grounds. */
export function Mark({ size = 28, tone = 'dark', className = '' }) {
  const fill = { green: tone === 'light' ? COLORS.paper : COLORS.green, orange: COLORS.orange }
  return (
    <svg className={`mark ${className}`} viewBox="0 0 6 6" width={size} height={size} aria-hidden="true" shapeRendering="crispEdges">
      {markCells().map((c) => (
        <rect key={`${c.x}-${c.y}`} x={c.x} y={c.y} width="1.02" height="1.02" fill={fill[c.tone]} />
      ))}
    </svg>
  )
}

export function Logo({ tone = 'dark' }) {
  return (
    <span className={`logo logo--${tone}`}>
      <Mark tone={tone} size={26} />
      <span className="logo__word">Top Tier Websites</span>
    </span>
  )
}

const WORD = layoutWord('TOP TIER')

/**
 * The giant pixel wordmark. Each letter is one path (no hairline seams between cells);
 * letters drop into place one after another once it scrolls into view.
 * `colors` maps letter index → fill; letters without an entry use `fill`.
 */
const LETTER_PATHS = (() => {
  const by = {}
  for (const c of WORD.cells) (by[c.letter] ||= []).push(`M${c.x} ${c.y}h1v1h-1z`)
  return Object.entries(by).map(([letter, d]) => ({ letter: +letter, d: d.join('') }))
})()

export function Wordmark({ fill = COLORS.green, colors = {}, className = '', label = 'Top Tier' }) {
  const ref = useRef(null)
  const seen = useSeen(ref, '0px 0px -5% 0px')
  return (
    <svg
      ref={ref}
      className={`wordmark ${seen ? 'is-in' : ''} ${className}`}
      viewBox={`0 0 ${WORD.cols} ${WORD.rows}`}
      role="img"
      aria-label={label}
      shapeRendering="crispEdges"
      preserveAspectRatio="xMidYMid meet"
    >
      {LETTER_PATHS.map((l) => (
        <path key={l.letter} d={l.d} fill={colors[l.letter] || fill} style={{ '--d': `${(l.letter * 0.07).toFixed(2)}s` }} />
      ))}
    </svg>
  )
}

/** An authored pixel glyph whose cells build in from the parent's `--p`. `#` = ink, `o` = accent. */
export function PixelGlyph({ rows, className = '', start = 0.1, span = 0.6, seed = 1 }) {
  return (
    <div className={`pglyph ${className}`} style={{ '--cols': rows[0].length }} aria-hidden="true">
      {rows.flatMap((row, y) =>
        [...row].map((c, x) =>
          c === '.' ? null : (
            <i
              key={`${x}-${y}`}
              className={c === 'o' ? 'is-accent' : undefined}
              style={{ gridColumn: x + 1, gridRow: y + 1, '--t': (start + span * ((rows.length - 1 - y) / rows.length) * 0.7 + rand(seed + x * 7 + y * 13) * span * 0.3).toFixed(3) }}
            />
          ),
        ),
      )}
    </div>
  )
}

/* ---------- Scroll-driven pixel fields ---------- */

/**
 * A grid of square cells whose opacity resolves from the parent's `--p` scroll variable.
 * Each cell carries its own threshold `--t`, biased by row so fields build like a skyline.
 *  - from: 'bottom' | 'top' | 'random'   which edge fills first
 *  - mode: 'in' (cells appear as --p grows) | 'out' (cells clear as --p grows)
 *  - tones: array of CSS colors, chosen per cell
 */
export function PixelField({
  cols = 24,
  rows = 4,
  seed = 1,
  from = 'bottom',
  mode = 'in',
  density = 1,
  tones = ['currentColor'],
  start = 0,
  span = 1,
  className = '',
  style,
}) {
  const cells = useMemo(() => {
    const out = []
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const r = rand(seed * 1000 + y * cols + x)
        // Skyline: cells nearer the filling edge are both likelier and earlier.
        const edge = from === 'bottom' ? (rows - 1 - y) / Math.max(1, rows - 1) : from === 'top' ? y / Math.max(1, rows - 1) : r
        const keep = from === 'random' ? r < density : rand(seed * 7 + x * 31 + y) < density * (1 - edge * 0.55)
        if (!keep) continue
        const t = start + span * (edge * 0.6 + rand(seed + x * 13 + y * 7) * 0.25)
        const tone = tones[Math.floor(rand(seed * 3 + x + y * 17) * tones.length)]
        out.push({ x, y, t, tone })
      }
    }
    return out
  }, [cols, rows, seed, from, density, tones, start, span])

  return (
    <div
      className={`pf pf--${mode} ${className}`}
      style={{ '--cols': cols, '--rows': rows, ...style }}
      aria-hidden="true"
    >
      {cells.map((c, i) => (
        <i
          key={i}
          style={{ gridColumn: c.x + 1, gridRow: c.y + 1, '--t': c.t.toFixed(3), background: c.tone }}
        />
      ))}
    </div>
  )
}

/* ---------- Text ---------- */

/**
 * Text whose letters ink in as the parent's `--p` grows (scrubbed, not timed).
 * Screen readers get the plain sentence; the split letters are hidden from them.
 */
export function ScrubText({ text, as: Tag = 'p', className = '', lead = 0.1, tail = 0.75 }) {
  const words = text.split(' ')
  const total = text.replace(/ /g, '').length
  let n = 0
  return (
    <Tag className={`scrub ${className}`}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, wi) => (
          <span className="scrub__word" key={wi}>
            {[...w].map((ch, ci) => {
              const t = lead + (n++ / total) * (tail - lead)
              return (
                <span key={ci} style={{ '--t': t.toFixed(3) }}>
                  {ch}
                </span>
              )
            })}
          </span>
        )).flatMap((el, wi) => (wi < words.length - 1 ? [el, ' '] : [el]))}
      </span>
    </Tag>
  )
}

/* ---------- Icons, drawn on the same pixel grid ---------- */

const ICONS = {
  arrow: ['..####', '....##', '...#.#', '..#..#', '.#....', '#.....'],
  down: ['..##..', '..##..', '..##..', '######', '.####.', '..##..'],
  plus: ['..##..', '..##..', '######', '######', '..##..', '..##..'],
  mail: ['######', '##..##', '#.##.#', '#....#', '#....#', '######'],
  phone: ['##....', '##....', '.#....', '.##...', '..####', '...###'],
}

export function PixelIcon({ name = 'arrow', size = 14, className = '' }) {
  const rows = ICONS[name]
  return (
    <svg className={`picon picon--${name} ${className}`} viewBox="0 0 6 6" width={size} height={size} aria-hidden="true" shapeRendering="crispEdges">
      {rows.flatMap((row, y) =>
        [...row].map((c, x) =>
          c === '#' ? <rect key={`${x}-${y}`} className={name === 'plus' && (x === 2 || x === 3) && (y < 2 || y > 3) ? 'picon__v' : undefined} x={x} y={y} width="1.02" height="1.02" fill="currentColor" /> : null,
        ),
      )}
    </svg>
  )
}

/** Chamfered tab: the studio's button. Renders a link when `href` is set. */
export function Tab({ href, children, tone = 'green', icon = 'arrow', className = '', size = 'md', ...rest }) {
  const cls = `tab tab--${tone} tab--${size} ${className}`
  const inner = (
    <>
      <span className="tab__label">{children}</span>
      {icon && (
        <span className="tab__icon">
          <PixelIcon name={icon} size={size === 'lg' ? 16 : 12} />
        </span>
      )}
    </>
  )
  if (href)
    return (
      <a href={href} className={cls} {...rest}>
        {inner}
      </a>
    )
  return (
    <button type="button" className={cls} {...rest}>
      {inner}
    </button>
  )
}
