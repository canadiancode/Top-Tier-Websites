import { useRef } from 'react'
import { PROCESS } from '../content'
import { useScrollVar } from '../lib'
import { MaskHeading, Reveal } from './Reveal'

/** Six steps as a staircase: each column is one cell taller than the last, filling as you scroll. */
export default function Process() {
  const ref = useRef(null)
  useScrollVar(ref, ['start 0.8', 'end 0.6'])

  return (
    <section className="process" id="process" ref={ref} aria-labelledby="process-title" data-tone="paper">
      <div className="container">
        <div className="process__head">
          <MaskHeading id="process-title" className="h2" lines={['Six steps.', 'No mystery.']} />
          <Reveal as="p" className="process__lede" delay={0.1}>
            You always know what happens next, what it costs, and who is doing it.
          </Reveal>
        </div>
        <ol className="steps">
          {PROCESS.map((p, i) => (
            <li className="step" key={p.step} style={{ '--i': i }}>
              <div className="step__tower" aria-hidden="true">
                {Array.from({ length: i + 1 }).map((_, j) => (
                  <i key={j} style={{ '--t': (0.04 + i * 0.1 + j * 0.018).toFixed(3) }} className={i === PROCESS.length - 1 && j === i ? 'is-top' : undefined} />
                ))}
              </div>
              <h3 className="step__name">{p.step}</h3>
              <p className="step__body">{p.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
