import { useRef } from 'react'
import { markCells, rand } from '../brand'
import { SYSTEM } from '../content'
import { useScrollVar } from '../lib'

// Which beat each tier of the mark belongs to: bottom rows = Found, middle = Chosen, top = Booked.
const beatOf = (y) => (y >= 4 ? 0 : y >= 2 ? 1 : 2)
const WINDOWS = [
  [-1, 0.33],
  [0.33, 0.66],
  [0.66, 2],
]
// Where each beat's progress bar starts and finishes filling.
const FILL = [
  [0, 0.33],
  [0.33, 0.66],
  [0.66, 1],
]

/**
 * Found → Chosen → Booked. A pinned stage where the three tiers of the brand mark
 * build one by one as the visitor scrolls, each tier carrying one job of the site.
 */
export default function System() {
  const ref = useRef(null)
  useScrollVar(ref, ['start start', 'end end'])

  return (
    <section className="system" ref={ref} aria-labelledby="system-title" data-tone="paper">
      <div className="system__stage">
        <h2 className="system__title" id="system-title">
          Every site we build has three jobs.
        </h2>

        <div className="system__stairs" aria-hidden="true">
          {markCells().map((c, i) => {
            const beat = beatOf(c.y)
            const [a] = WINDOWS[beat]
            // The bottom row of the Found tier is already standing when the stage arrives; every
            // other row builds on scroll, so the stage is always moving while it is pinned.
            const t = c.y === 5 ? -1 : Math.max(0, a) + 0.02 + rand(i + 4) * 0.22
            return (
              <i
                key={i}
                className={c.tone === 'orange' ? 'is-top' : undefined}
                style={{ gridColumn: c.x + 1, gridRow: c.y + 1, '--t': t.toFixed(3) }}
              />
            )
          })}
          {SYSTEM.map((s, i) => (
            <span key={s.word} className={`system__tag system__tag--${i}`} style={{ '--a': WINDOWS[i][0] }}>
              {s.word}
            </span>
          ))}
        </div>

        <ol className="system__beats">
          {SYSTEM.map((s, i) => (
            <li key={s.word} className="system__beat" style={{ '--a': WINDOWS[i][0], '--b': WINDOWS[i][1] }}>
              <h3 className="system__word">
                <span className="sr-only">{s.word}</span>
                <span aria-hidden="true">
                  {[...s.word].map((ch, j) => (
                    <span key={j} style={{ '--t': (i === 0 ? -1 : WINDOWS[i][0] + 0.012 + j * 0.016).toFixed(3) }}>
                      {ch}
                    </span>
                  ))}
                </span>
              </h3>
              <p className="system__line">{s.line}</p>
              <p className="system__body">{s.body}</p>
            </li>
          ))}
        </ol>

        <div className="system__progress" aria-hidden="true">
          {SYSTEM.map((s, i) => (
            <span key={s.word} style={{ '--a': WINDOWS[i][0], '--f0': FILL[i][0], '--f1': FILL[i][1] }}>
              {s.word}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
