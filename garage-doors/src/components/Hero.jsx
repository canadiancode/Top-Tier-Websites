import { useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { MEDIA } from '../config'
import { PROOF, PROPERTY_TYPES, SERVICE_NEEDS } from '../content'
import { BgVideo, EASE, useQuote, useSmoothScroll } from '../lib'
import { CallLink } from './ui'

function QuoteStarter() {
  const { setPrefill } = useQuote()
  const { scrollTo } = useSmoothScroll()
  const [propertyType, setPropertyType] = useState('')
  const [need, setNeed] = useState('')

  const submit = (e) => {
    e.preventDefault()
    setPrefill((p) => ({ ...p, propertyType, need, _t: Date.now() }))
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
          Book a door check
        </h2>
        <p className="starter__sub">Repairs, planned maintenance or a new install. Start with two answers.</p>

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
          <span className="field__label">What do you need?</span>
          <span className="select">
            <select value={need} onChange={(e) => setNeed(e.target.value)} required>
              <option value="" disabled>
                Pick a service
              </option>
              {SERVICE_NEEDS.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
            <ChevronDown size={16} strokeWidth={1.75} aria-hidden="true" />
          </span>
        </label>

        <button type="submit" className="starter__go">
          Continue to request
          <span className="starter__go-icon" aria-hidden="true">
            <ArrowRight size={16} strokeWidth={2} />
          </span>
        </button>
        <p className="starter__or">
          Door stuck open? Call <CallLink />
        </p>
      </div>
    </motion.form>
  )
}

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const scale = useTransform(scrollYProgress, [0, 1], [1.04, 1.16])
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '12%'])
  const copyY = useTransform(scrollYProgress, [0, 1], ['0%', '-18%'])
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  const lines = ['Open on cue.', 'Shut tight.', 'Every cycle.']

  return (
    <section id="top" ref={ref} className="hero" aria-label="Introduction">
      <motion.div className="hero__media" style={{ scale, y }}>
        <BgVideo media={MEDIA.hero} eager className="hero__video" />
      </motion.div>
      <div className="hero__shade" aria-hidden="true" />

      <div className="hero__inner container">
        <motion.div className="hero__copy" style={{ y: copyY, opacity: fade }}>
          <h1 className="hero__title">
            <span className="sr-only">Commercial garage door and gate service in Metro Vancouver: </span>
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
            Repair, planned maintenance and installation for commercial overhead doors, strata parkade gates and loading
            docks across Metro Vancouver. Emergency crews run 24/7, and every visit ends with a written photo report.
          </motion.p>
        </motion.div>

        <QuoteStarter />
      </div>

      <motion.ul
        className="hero__proof container"
        initial="hidden"
        animate="show"
        variants={{ show: { transition: { staggerChildren: 0.08, delayChildren: 1.15 } } }}
        aria-label="Service standards"
      >
        {PROOF.map((t) => (
          <motion.li
            key={t.label}
            variants={{
              hidden: { opacity: 0, y: 16 },
              show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
            }}
          >
            <span className="hero__proof-value">{t.value}</span>
            <span className="hero__proof-label">{t.label}</span>
          </motion.li>
        ))}
      </motion.ul>
    </section>
  )
}
