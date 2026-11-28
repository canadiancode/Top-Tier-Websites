import { useEffect, useRef } from 'react'
import { MEDIA } from '../config'
import { prefersReducedMotion } from '../lib'

/**
 * The hero's 3D object (src/heroScene.js). three.js is loaded after hydration, so it never
 * delays the first paint; until then, and without WebGL or JS, a still render of the same scene shows.
 */
export default function HeroObject() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const probe = document.createElement('canvas')
    const gl = probe.getContext('webgl2') || probe.getContext('webgl')
    if (!gl) {
      el.dataset.ready = 'fallback'
      return
    }
    let scene
    let cancelled = false
    import('../heroScene.js')
      .then(({ createHeroScene }) => {
        if (cancelled) return
        scene = createHeroScene(el, { reduced: prefersReducedMotion() })
        el.classList.add('is-live')
      })
      .catch(() => {
        el.dataset.ready = 'fallback'
      })
    return () => {
      cancelled = true
      scene?.destroy()
    }
  }, [])

  return <div ref={ref} className="hero__object" style={{ '--poster': `url(${MEDIA.heroPoster})` }} aria-hidden="true" />
}
