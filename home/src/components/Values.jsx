import { useRef } from 'react'
import { VALUES } from '../content'
import { useScrollVar } from '../lib'
import { PixelField, PixelGlyph } from './Pixel'
import { MaskHeading } from './Reveal'

function Slab({ v, i }) {
  const ref = useRef(null)
  useScrollVar(ref, ['start end', 'start 0.25'])
  return (
    <article ref={ref} className={`slab slab--${v.tone}`} style={{ '--i': i }} data-tone={v.tone === 'fog' ? 'paper' : v.tone}>
      <PixelField className="slab__teeth" cols={24} rows={2} seed={90 + i * 3} from="bottom" density={0.55} tones={['var(--slab-bg)']} style={{ '--p': 1 }} />
      <div className="slab__inner">
        <h3 className="slab__title">{v.title}</h3>
        <div className="slab__side">
          <PixelGlyph className="slab__glyph" rows={v.glyph} seed={120 + i * 11} start={0.35} span={0.5} />
          <p className="slab__body">{v.body}</p>
        </div>
      </div>
    </article>
  )
}

/** Four full-width slabs that stack on top of each other as you scroll, each with a pixel top edge. */
export default function Values() {
  return (
    <section className="values" aria-labelledby="values-title" data-tone="paper">
      <div className="container values__intro">
        <MaskHeading id="values-title" className="h2" lines={['Top tier,', 'on purpose.']} />
      </div>
      <div className="values__stack">
        {VALUES.map((v, i) => (
          <Slab key={v.title} v={v} i={i} />
        ))}
      </div>
    </section>
  )
}
