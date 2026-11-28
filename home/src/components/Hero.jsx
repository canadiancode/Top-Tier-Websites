import { useRef } from 'react'
import { COLORS } from '../brand'
import { MEDIA, bookingHref } from '../config'
import { HERO } from '../content'
import { LazyVideo, useScrollVar } from '../lib'
import { Logo, PixelField, PixelIcon, Tab, Wordmark } from './Pixel'

export default function Hero() {
  const ref = useRef(null)
  // Pixel blocks on the green band clear away as the hero scrolls off.
  useScrollVar(ref, ['start start', 'end start'])

  return (
    <header className="hero" id="top" ref={ref} data-tone="paper">
      <div className="hero__bar">
        <a href="#top" className="hero__logo" aria-label="Top Tier Websites, home">
          <Logo />
        </a>
      </div>

      <div className="hero__band cut cut--tr" data-tone="green">
        <PixelField
          className="hero__pixels hero__pixels--l"
          cols={8}
          rows={10}
          seed={3}
          from="random"
          mode="out"
          density={0.32}
          tones={['#0F6248', '#16774F', COLORS.greenDeep]}
          span={0.9}
        />
        <PixelField
          className="hero__pixels hero__pixels--r"
          cols={6}
          rows={10}
          seed={8}
          from="random"
          mode="out"
          density={0.26}
          tones={['#0F6248', COLORS.orange, '#16774F']}
          span={0.9}
        />

        <div className="hero__copy">
          <h1 className="hero__title">
            {HERO.title.map((line, i) => (
              <span className="mask-line" key={i}>
                <span className="mask-line__inner enter-rise" style={{ '--d': `${0.35 + i * 0.1}s` }}>
                  {line}
                </span>
                {i < HERO.title.length - 1 ? ' ' : null}
              </span>
            ))}
          </h1>
          <p className="hero__lede enter-fade" style={{ '--d': '0.6s' }}>
            {HERO.lede}
          </p>
          <div className="hero__actions enter-fade" style={{ '--d': '0.72s' }}>
            <Tab href="#contact" tone="orange" size="lg">
              Start a project
            </Tab>
            <a className="textlink textlink--light" href={bookingHref()}>
              or book a call
            </a>
          </div>
        </div>

        <figure className="hero__window enter-open" style={{ '--d': '0.2s' }}>
          <div className="browser">
            <div className="browser__bar">
              <span className="browser__dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className="browser__url">toptierwebsites.ca/snow/</span>
              <span className="browser__tag">Concept build</span>
            </div>
            <a className="browser__view" href="/snow/" aria-label="Open the Snow Removal Company concept site">
              <LazyVideo src={MEDIA.heroVideo} poster={MEDIA.heroPoster} className="browser__video" />
            </a>
          </div>
          <figcaption className="hero__caption">
            <span>Live concept site for a snow removal company, built by us.</span>
            <a href="/snow/" className="textlink textlink--light">
              Open it <PixelIcon name="arrow" size={10} />
            </a>
          </figcaption>
        </figure>
      </div>

      <ul className="hero__meta" aria-label="About the studio">
        {HERO.meta.map((m) => (
          <li key={m}>{m}</li>
        ))}
      </ul>

      <Wordmark className="hero__wordmark" colors={{ 1: COLORS.orange }} label="Top Tier" />
    </header>
  )
}
