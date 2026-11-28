import { useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { MEDIA } from '../config'
import { CITIES, PROPERTY_TYPES, TRIGGERS } from '../content'
import { BgVideo, EASE, useQuote, useSmoothScroll } from '../lib'
import { CallLink } from './ui'

function QuoteStarter() {
  const { setPrefill } = useQuote()
  const { scrollTo } = useSmoothScroll()
  const [propertyType, setPropertyType] = useState('')
  const [city, setCity] = useState('')

  const submit = (e) => {
    e.preventDefault()
    setPrefill((p) => ({ ...p, propertyType, city, _t: Date.now() }))
    scrollTo('#quote')
  }

  return (
    <motion.form
      className="starter"
      onSubmit={submit}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.1, ease: EASE, delay: 0.9 }}
      aria-labelledby="starter-title"
    >
      <div className="starter__core">
        <h2 id="starter-title" className="starter__title">
          Price your winter
        </h2>
        <p className="starter__sub">A free, fixed, no-obligation quote. Two questions to start.</p>

        <label className="field field--dark">
          <span className="field__label">Property type</span>
          <span className="select">
            <select value={propertyType} onChange={(e) => setPropertyType(e.target.value)} required>
              <option value="" disabled>
                Choose one
              </option>
              {PROPERTY_TYPES.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
            <ChevronDown size={16} strokeWidth={1.75} aria-hidden="true" />
          </span>
        </label>

        <label className="field field--dark">
          <span className="field__label">City</span>
          <span className="select">
            <select value={city} onChange={(e) => setCity(e.target.value)} required>
              <option value="" disabled>
                Where is it?
              </option>
              {CITIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
            <ChevronDown size={16} strokeWidth={1.75} aria-hidden="true" />
          </span>
        </label>

        <button type="submit" className="starter__go">
          Continue to quote
          <span className="starter__go-icon" aria-hidden="true">
            <ArrowRight size={16} strokeWidth={2} />
          </span>
        </button>
        <p className="starter__or">
          Or call <CallLink />
        </p>
      </div>
    </motion.form>
  )
}

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const scale = useTransform(scrollYProgress, [0, 1], [1.04, 1.18])
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '12%'])
  const copyY = useTransform(scrollYProgress, [0, 1], ['0%', '-18%'])
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  const lines = ['Clear, safe,', 'and open by', 'first light.']

  return (
    <section id="top" ref={ref} className="hero" aria-label="Introduction">
      <motion.div className="hero__media" style={{ scale, y }}>
        <BgVideo media={MEDIA.hero} eager className="hero__video" />
      </motion.div>
      <div className="hero__shade" aria-hidden="true" />

      <div className="hero__inner container">
        <motion.div className="hero__copy" style={{ y: copyY, opacity: fade }}>
          <h1 className="hero__title">
            {lines.map((l, i) => (
              <span className="mask-line" key={l}>
                <motion.span
                  className="mask-line__inner"
                  initial={{ y: '108%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 1.25, ease: EASE, delay: 0.35 + i * 0.12 }}
                >
                  {l}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p
            className="hero__lede"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 0.75 }}
          >
            24/7 snow removal and de-icing for strata and commercial properties across Metro Vancouver. We watch the
            forecast so your residents, tenants, and staff never have to watch their step.
          </motion.p>
        </motion.div>

        <QuoteStarter />
      </div>

      <motion.ul
        className="hero__triggers container"
        initial="hidden"
        animate="show"
        variants={{ show: { transition: { staggerChildren: 0.08, delayChildren: 1.15 } } }}
        aria-label="Service standards"
      >
        {TRIGGERS.map((t) => (
          <motion.li
            key={t.label}
            variants={{
              hidden: { opacity: 0, y: 16 },
              show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
            }}
          >
            <span className="hero__trigger-value">{t.value}</span>
            <span className="hero__trigger-label">{t.label}</span>
          </motion.li>
        ))}
      </motion.ul>
    </section>
  )
}
