import { useEffect, useRef } from 'react'
import { FOUNDERS } from '../content'
import { prefersReducedMotion } from '../lib'
import { MaskHeading, Reveal } from './Reveal'

const BASE = import.meta.env.BASE_URL

/**
 * A founder as an animated voxel character (src/founderScene.js), waving.
 * three.js loads only when the card nears the viewport. Until then, and without WebGL or JS,
 * a still render of the same character shows.
 */
function FounderCharacter({ id, name }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    let scene
    let cancelled = false
    // Fetch the character module in idle time after load, so it is ready before anyone scrolls here.
    const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 2000))
    const prefetch = idle(() => import('../founderScene.js').catch(() => {}))
    const start = () => {
      const probe = document.createElement('canvas')
      if (!(probe.getContext('webgl2') || probe.getContext('webgl'))) {
        el.dataset.ready = 'fallback'
        return
      }
      import('../founderScene.js')
        .then(({ createFounder }) => {
          if (cancelled) return
          scene = createFounder(el, id, { reduced: prefersReducedMotion() })
          el.classList.add('is-live')
        })
        .catch(() => {
          el.dataset.ready = 'fallback'
        })
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        io.disconnect()
        start()
      },
      { rootMargin: '400px 0px' },
    )
    io.observe(el)
    return () => {
      cancelled = true
      ;(window.cancelIdleCallback || clearTimeout)(prefetch)
      io.disconnect()
      scene?.destroy()
    }
  }, [id])

  return (
    <div
      ref={ref}
      className="character"
      role="img"
      aria-label={`${name} as a waving block character`}
      style={{ '--poster': `url(${BASE}media/${id}-character.png)` }}
    />
  )
}

export default function Founders() {
  return (
    <section className="founders" id="studio" aria-labelledby="studio-title" data-tone="paper">
      <div className="container">
        <div className="founders__head">
          <MaskHeading id="studio-title" className="h2" lines={['Two people.', 'No hand-offs.']} />
          <Reveal as="p" className="founders__lede" delay={0.1}>
            The people on your first call are the people who design and build your site.
          </Reveal>
        </div>
        <div className="founders__grid">
          {FOUNDERS.map((f, i) => (
            <Reveal as="article" className={`founder founder--${f.id} cut cut--tr`} key={f.id} delay={i * 0.08}>
              <FounderCharacter id={f.id} name={f.name} />
              <div className="founder__text">
                <h3 className="founder__name">{f.name}</h3>
                <p className="founder__role label">{f.role}</p>
                <p className="founder__bio">{f.bio}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
