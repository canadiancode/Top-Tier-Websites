import { useRef } from 'react'
import { WORK } from '../content'
import { LazyVideo, useScrollVar } from '../lib'
import { PixelField, PixelIcon } from './Pixel'
import { Reveal } from './Reveal'

const BASE = import.meta.env.BASE_URL

export default function Work() {
  const ref = useRef(null)
  useScrollVar(ref, ['start end', 'start start'])
  const live = WORK.filter((w) => w.live)
  const workshop = WORK.filter((w) => !w.live)

  return (
    <section className="work" id="work" ref={ref} aria-labelledby="work-title" data-tone="black">
      <PixelField className="work__skyline" cols={30} rows={3} seed={77} from="bottom" density={0.9} tones={['var(--black)']} span={0.7} />
      <div className="container">
        <div className="work__head">
          <h2 className="work__title" id="work-title">
            <span className="work__pix">Concept</span> <span className="work__grot">builds</span>
          </h2>
          <p className="work__aside">(not clients, yet)</p>
        </div>
        <Reveal as="p" className="work__lede">
          Want to see what we’d build for you? We made complete websites for made-up businesses in real local trades: real code, real speed, live on this domain. Open one on your phone.
        </Reveal>

        <div className="work__list">
          {live.map((w, i) => (
            <Reveal as="article" className={`case ${i === 0 ? 'case--lead' : ''}`} key={w.slug} delay={(i % 2) * 0.08}>
              <a className="case__frame cut cut--tr" href={`/${w.slug}/`} aria-label={`Open the ${w.name} concept site`}>
                <LazyVideo src={`${BASE}media/work-${w.slug}.mp4`} poster={`${BASE}media/work-${w.slug}.jpg`} className="case__video" />
              </a>
              <div className="case__meta">
                <span className="case__tag">Concept site</span>
                <h3 className="case__name">{w.name}</h3>
                <p className="case__trade">{w.trade}</p>
                <a className="case__link" href={`/${w.slug}/`}>
                  toptierwebsites.ca/{w.slug}/ <PixelIcon name="arrow" size={12} />
                </a>
              </div>
            </Reveal>
          ))}
        </div>

        {workshop.length > 0 && (
          <div className="workshop">
            <h3 className="workshop__title">In the workshop</h3>
            <ul className="workshop__list">
              {workshop.map((w) => (
                <li key={w.slug}>
                  <span className="workshop__trade">{w.trade}</span>
                  <span className="workshop__path">/{w.slug}/</span>
                  <span className="workshop__state">In progress</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  )
}
