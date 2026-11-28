import { useRef } from 'react'
import { SERVICES } from '../content'
import { useScrollVar } from '../lib'
import { PixelField, PixelGlyph, PixelIcon, ScrubText } from './Pixel'
import { MaskHeading, Reveal } from './Reveal'

// One authored pixel glyph per service: a browser window, a magnifier, a bolt, a heart.
const GLYPHS = {
  websites: ['########', '#o#.#..#', '########', '#......#', '#.##.###', '#.##...#', '#......#', '########'],
  search: ['.####...', '#....#..', '#.oo.#..', '#.o..#..', '#....#..', '.####...', '.....##.', '......##'],
  automations: ['....###.', '...###..', '..###...', '.######.', '...###..', '..##o...', '.##.....', '.#......'],
  care: ['.##..##.', '########', '###o####', '########', '.######.', '..####..', '...##...', '........'],
}

const NEED_FOR = { websites: 'New website', search: 'SEO + AI search', automations: 'AI automations', care: 'Care plan' }

/** Ask the project form to pre-select a need, then let the anchor scroll there. */
export const prefillNeed = (need) => window.dispatchEvent(new CustomEvent('prefill-need', { detail: need }))

function Service({ s, i }) {
  const ref = useRef(null)
  useScrollVar(ref, ['start end', 'start 0.35'])

  return (
    <article className={`svc svc--${s.tone}`} id={`service-${s.id}`} ref={ref} aria-labelledby={`svc-${s.id}`} data-tone={s.tone}>
      <PixelField className="svc__skyline" cols={30} rows={3} seed={40 + i * 9} from="bottom" density={0.85} tones={['var(--svc-bg)']} span={0.8} />
      <div className="svc__grid">
        <div className="svc__side cut-line">
          <p className="label">{s.name}</p>
          <PixelGlyph className="svc__glyph" rows={GLYPHS[s.id]} seed={60 + i * 5} start={0.2} span={0.55} />
        </div>
        <div className="svc__main">
          <h3 className="svc__head" id={`svc-${s.id}`}>
            <ScrubText as="span" text={s.word} className="svc__word" lead={0.25} tail={0.75} />
            <span className="sr-only">: {s.name}</span>
          </h3>
          <p className="svc__body">{s.body}</p>
        </div>
        <div className="svc__cell">
          <p className="label">What you get</p>
          <ul className="svc__list">
            {s.includes.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
        <div className="svc__cell">
          <p className="label">Built for</p>
          <p className="svc__note">{s.builtFor}</p>
        </div>
        <div className="svc__cell svc__cell--price">
          <p className="label">Price</p>
          <p className="svc__note">{s.price}</p>
          <a className="svc__ask" href="#contact" onClick={() => prefillNeed(NEED_FOR[s.id])}>
            Ask about {s.word.toLowerCase() === 'automate' ? 'automations' : s.word.toLowerCase()}
            <PixelIcon name="arrow" size={12} />
          </a>
        </div>
      </div>
    </article>
  )
}

export default function Services() {
  return (
    <section className="services" id="services" aria-labelledby="services-title" data-tone="paper">
      <div className="container services__intro">
        <MaskHeading id="services-title" className="h2" lines={['One studio', 'for the whole job.']} />
        <Reveal as="p" className="services__lede" delay={0.1}>
          Design, search and automation usually means three vendors who never talk. Here it’s two people and one plan, from the first sketch to the hundredth booked job.
        </Reveal>
      </div>
      {SERVICES.map((s, i) => (
        <Service key={s.id} s={s} i={i} />
      ))}
    </section>
  )
}
