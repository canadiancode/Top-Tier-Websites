import { useEffect, useRef } from 'react'
import { MEDIA } from '../config'
import { FOUNDERS } from '../content'
import { prefersReducedMotion, useSeen } from '../lib'
import { MaskHeading, Reveal } from './Reveal'

const SRC = { nick: MEDIA.nick, kevin: MEDIA.kevinSm }

/**
 * Portrait that resolves from coarse pixels to the photo when it scrolls into view.
 * The <img> is the real, accessible image; the canvas only draws the mosaic over it while it resolves.
 */
function PixelPortrait({ src, alt }) {
  const wrap = useRef(null)
  const canvas = useRef(null)
  const seen = useSeen(wrap, '0px 0px -20% 0px')

  useEffect(() => {
    const c = canvas.current
    if (!c || !seen) return
    if (prefersReducedMotion()) {
      c.style.opacity = '0'
      return
    }
    const img = new Image()
    img.src = src
    let raf
    let cancelled = false
    img.onload = () => {
      if (cancelled) return
      const ctx = c.getContext('2d')
      const W = (c.width = 480)
      const H = (c.height = Math.round((480 * c.clientHeight) / Math.max(1, c.clientWidth)) || 600)
      // object-fit: cover crop
      const s = Math.max(W / img.width, H / img.height)
      const dw = img.width * s
      const dh = img.height * s
      const off = document.createElement('canvas')
      const octx = off.getContext('2d')
      const steps = [6, 10, 16, 26, 42, 70, 120]
      let k = -1
      const t0 = performance.now()
      const draw = (now) => {
        // rAF timestamps can predate t0 by a frame; clamp so the first step is always valid.
        const elapsed = Math.max(0, now - t0)
        const idx = Math.min(steps.length - 1, Math.floor(elapsed / 140))
        try {
          if (idx !== k) {
            k = idx
            const cols = steps[idx]
            const rows = Math.round((cols * H) / W)
            off.width = cols
            off.height = rows
            octx.drawImage(img, ((W - dw) / 2) * (cols / W), ((H - dh) / 2) * (rows / H), dw * (cols / W), dh * (rows / H))
            ctx.imageSmoothingEnabled = false
            ctx.clearRect(0, 0, W, H)
            ctx.drawImage(off, 0, 0, cols, rows, 0, 0, W, H)
          }
        } catch {
          c.classList.add('is-done') // never leave a portrait stuck in pixels
          return
        }
        if (elapsed < steps.length * 140) raf = requestAnimationFrame(draw)
        else c.classList.add('is-done')
      }
      raf = requestAnimationFrame(draw)
    }
    return () => {
      cancelled = true
      cancelAnimationFrame(raf)
    }
  }, [seen, src])

  return (
    <div className={`portrait ${seen ? 'is-in' : ''}`} ref={wrap}>
      <img src={src} alt={alt} loading="lazy" decoding="async" width="480" height="600" />
      <canvas ref={canvas} aria-hidden="true" />
    </div>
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
              <PixelPortrait src={SRC[f.photo]} alt={`${f.name}, ${f.role.toLowerCase()} at Top Tier Websites`} />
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
