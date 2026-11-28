import { useRef } from 'react'
import { ABOUT, STATEMENT } from '../content'
import { useScrollVar } from '../lib'
import { PixelField, ScrubText } from './Pixel'
import { Reveal } from './Reveal'

/** One sentence that inks in letter by letter as you scroll, then who we are. */
export default function Statement() {
  const ref = useRef(null)
  useScrollVar(ref, ['start 0.9', 'end 0.55'])

  return (
    <section className="statement" ref={ref} aria-label="About the studio" data-tone="paper">
      <PixelField
        className="statement__pixels"
        cols={18}
        rows={3}
        seed={21}
        from="top"
        mode="out"
        density={0.6}
        tones={['var(--green)']}
        span={0.5}
      />
      <div className="container">
        <ScrubText text={STATEMENT} className="statement__text" lead={0.05} tail={0.62} />
        <Reveal className="statement__about cut cut--tl">
          <p>{ABOUT}</p>
        </Reveal>
      </div>
    </section>
  )
}
