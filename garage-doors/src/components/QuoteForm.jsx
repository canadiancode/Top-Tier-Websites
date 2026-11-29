import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Camera, Check, ChevronDown, Clock, Mail, MapPin, Phone } from 'lucide-react'
import { BUSINESS, MEDIA } from '../config'
import { CITIES, PLANS, PROPERTY_TYPES, SERVICE_NEEDS } from '../content'
import { BgVideo, EASE, useQuote } from '../lib'
import { submitQuote } from '../submitQuote'
import { MaskHeading, Reveal } from './ui'

const OPENING_TYPES = [
  'Sectional overhead door',
  'Rolling steel door or shutter',
  'Parkade gate or grille',
  'Swing or slide gate',
  'Loading dock equipment',
  'Rolling fire door',
  'Operator or access control',
]
const DOOR_COUNTS = ['1', '2–5', '6–15', '16 or more']
const TIMELINES = ['Emergency: today', 'This week', 'This month', 'Planning ahead']
const PLAN_OPTIONS = [...PLANS.map((p) => p.name), 'Not sure yet']
const HEARD = ['Search engine', 'Referral from another manager', 'Saw a truck', 'Property management company', 'Other']

const EMPTY = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  company: '',
  address: '',
  city: '',
  propertyType: '',
  need: '',
  openings: [],
  doorCount: '',
  timeline: '',
  plan: '',
  heard: '',
  message: '',
  website: '', // honeypot
}

function validate(v) {
  const e = {}
  if (!v.firstName.trim()) e.firstName = 'Enter your first name.'
  if (!v.lastName.trim()) e.lastName = 'Enter your last name.'
  if (!v.email.trim()) e.email = 'Enter an email so we can send your quote.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'That email doesn’t look complete. Check for typos.'
  const digits = v.phone.replace(/\D/g, '')
  if (!digits) e.phone = 'Enter a phone number so the tech can reach you on site.'
  else if (digits.length < 10) e.phone = 'Use a 10-digit number, including area code.'
  return e
}

function Field({ label, name, error, optional, children, wide }) {
  return (
    <div className={`field ${error ? 'field--error' : ''} ${wide ? 'field--wide' : ''}`}>
      <label className="field__label" htmlFor={name}>
        {label}
        {optional ? <span className="field__opt">Optional</span> : <span className="field__req" aria-hidden="true">*</span>}
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            id={`${name}-error`}
            className="field__error"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function QuoteForm() {
  const { prefill } = useQuote()
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const formRef = useRef(null)

  useEffect(() => {
    if (!prefill?._t) return
    setValues((v) => ({
      ...v,
      ...(prefill.propertyType ? { propertyType: prefill.propertyType } : {}),
      ...(prefill.need ? { need: prefill.need } : {}),
      ...(prefill.plan ? { plan: prefill.plan } : {}),
    }))
    setStatus((s) => (s === 'sent' ? 'idle' : s))
    const t = setTimeout(() => formRef.current?.querySelector('#firstName')?.focus({ preventScroll: true }), 900)
    return () => clearTimeout(t)
  }, [prefill])

  const set = (name) => (e) => {
    const next = { ...values, [name]: e.target.value }
    setValues(next)
    if (touched[name]) setErrors(validate(next))
  }
  const blur = (name) => () => {
    setTouched((t) => ({ ...t, [name]: true }))
    setErrors(validate(values))
  }
  const toggleOpening = (s) =>
    setValues((v) => ({
      ...v,
      openings: v.openings.includes(s) ? v.openings.filter((x) => x !== s) : [...v.openings, s],
    }))

  const onSubmit = async (e) => {
    e.preventDefault()
    if (values.website) return // bot
    const errs = validate(values)
    setErrors(errs)
    setTouched({ firstName: true, lastName: true, email: true, phone: true })
    if (Object.keys(errs).length) {
      formRef.current?.querySelector(`#${Object.keys(errs)[0]}`)?.focus()
      return
    }
    setStatus('sending')
    try {
      // eslint-disable-next-line no-unused-vars
      const { website, ...data } = values
      await submitQuote({ ...data, submittedAt: new Date().toISOString() })
      setStatus('sent')
      setValues(EMPTY)
      setTouched({})
    } catch {
      setStatus('error')
    }
  }

  const aria = (name) => ({
    id: name,
    name,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
  })

  return (
    <section className="quote" id="quote" aria-labelledby="quote-title">
      <div className="quote__media" aria-hidden="true">
        <BgVideo media={MEDIA.shop} className="quote__video" />
      </div>
      <div className="quote__shade" aria-hidden="true" />

      <div className="container quote__grid">
        <div className="quote__aside">
          <MaskHeading
            className="h2 quote__title"
            id="quote-title"
            lines={['Tell us which', 'door is acting up.']}
          />
          <Reveal delay={0.1}>
            <p className="quote__lede">
              Send the details and we’ll come back with a time and a fixed written quote for the repair, the plan or the
              install. If a door is stuck open or unsafe, call instead: the phone gets you to dispatch faster.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <ul className="quote__contact">
              <li>
                <Phone size={18} strokeWidth={1.5} aria-hidden="true" />
                <a href={BUSINESS.phoneHref}>{BUSINESS.phoneDisplay}</a>
              </li>
              <li>
                <Mail size={18} strokeWidth={1.5} aria-hidden="true" />
                <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>
              </li>
              <li>
                <MapPin size={18} strokeWidth={1.5} aria-hidden="true" />
                <span>
                  {BUSINESS.address.street}
                  <br />
                  {BUSINESS.address.city}, {BUSINESS.address.region} {BUSINESS.address.postal}
                </span>
              </li>
              <li>
                <Clock size={18} strokeWidth={1.5} aria-hidden="true" />
                <span>Emergency dispatch 24/7 · Office Mon–Fri, 7 a.m. to 5 p.m.</span>
              </li>
            </ul>
          </Reveal>
        </div>

        <motion.div
          className="quote__panel"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '0px 0px -10% 0px' }}
          transition={{ duration: 1.1, ease: EASE }}
        >
          <div className="quote__panel-core">
            <AnimatePresence mode="wait">
              {status === 'sent' ? (
                <motion.div
                  key="sent"
                  className="quote__success"
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: EASE }}
                  role="status"
                >
                  <span className="quote__success-icon">
                    <Check size={28} strokeWidth={2} aria-hidden="true" />
                  </span>
                  <h3>Request received.</h3>
                  <p>
                    Thanks. A service coordinator will contact you within one business day to book a time. If a door is
                    stuck open or unsafe, call us now at <a href={BUSINESS.phoneHref}>{BUSINESS.phoneDisplay}</a>.
                  </p>
                  <button type="button" className="link-btn" onClick={() => setStatus('idle')}>
                    Send another request
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  ref={formRef}
                  className="form"
                  onSubmit={onSubmit}
                  noValidate
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="form__head">
                    <h3>Request service or a quote</h3>
                    <p>
                      Fields marked <span aria-hidden="true">*</span>
                      <span className="sr-only">with an asterisk</span> are required.
                    </p>
                  </div>

                  <div className="form__grid">
                    <Field label="First name" name="firstName" error={touched.firstName && errors.firstName}>
                      <input
                        {...aria('firstName')}
                        autoComplete="given-name"
                        value={values.firstName}
                        onChange={set('firstName')}
                        onBlur={blur('firstName')}
                      />
                    </Field>
                    <Field label="Last name" name="lastName" error={touched.lastName && errors.lastName}>
                      <input
                        {...aria('lastName')}
                        autoComplete="family-name"
                        value={values.lastName}
                        onChange={set('lastName')}
                        onBlur={blur('lastName')}
                      />
                    </Field>
                    <Field label="Email" name="email" error={touched.email && errors.email}>
                      <input
                        {...aria('email')}
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        placeholder="you@company.ca"
                        value={values.email}
                        onChange={set('email')}
                        onBlur={blur('email')}
                      />
                    </Field>
                    <Field label="Phone" name="phone" error={touched.phone && errors.phone}>
                      <input
                        {...aria('phone')}
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        placeholder="604-555-0123"
                        value={values.phone}
                        onChange={set('phone')}
                        onBlur={blur('phone')}
                      />
                    </Field>
                    <Field label="Strata or company name" name="company" optional>
                      <input {...aria('company')} autoComplete="organization" value={values.company} onChange={set('company')} />
                    </Field>
                    <Field label="Property address" name="address" optional>
                      <input
                        {...aria('address')}
                        autoComplete="street-address"
                        value={values.address}
                        onChange={set('address')}
                      />
                    </Field>
                    <Field label="City" name="city" optional>
                      <span className="select">
                        <select {...aria('city')} value={values.city} onChange={set('city')}>
                          <option value="">Select a city</option>
                          {CITIES.map((c) => (
                            <option key={c}>{c}</option>
                          ))}
                        </select>
                        <ChevronDown size={16} strokeWidth={1.75} aria-hidden="true" />
                      </span>
                    </Field>
                    <Field label="Property type" name="propertyType" optional>
                      <span className="select">
                        <select {...aria('propertyType')} value={values.propertyType} onChange={set('propertyType')}>
                          <option value="">Select a type</option>
                          {PROPERTY_TYPES.map((t) => (
                            <option key={t}>{t}</option>
                          ))}
                        </select>
                        <ChevronDown size={16} strokeWidth={1.75} aria-hidden="true" />
                      </span>
                    </Field>

                    <fieldset className="chips field--wide">
                      <legend className="field__label">
                        What do you need? <span className="field__opt">Optional</span>
                      </legend>
                      <div className="chips__row">
                        {SERVICE_NEEDS.map((p) => (
                          <label key={p} className={`chip ${values.need === p ? 'chip--on' : ''}`}>
                            <input type="radio" name="need" value={p} checked={values.need === p} onChange={set('need')} />
                            {p}
                          </label>
                        ))}
                      </div>
                    </fieldset>

                    <fieldset className="chips field--wide">
                      <legend className="field__label">
                        Doors and gates involved <span className="field__opt">Optional</span>
                      </legend>
                      <div className="chips__row">
                        {OPENING_TYPES.map((s) => (
                          <label key={s} className={`chip ${values.openings.includes(s) ? 'chip--on' : ''}`}>
                            <input type="checkbox" checked={values.openings.includes(s)} onChange={() => toggleOpening(s)} />
                            {values.openings.includes(s) && <Check size={14} strokeWidth={2.25} aria-hidden="true" />}
                            {s}
                          </label>
                        ))}
                      </div>
                    </fieldset>

                    <Field label="How many openings?" name="doorCount" optional>
                      <span className="select">
                        <select {...aria('doorCount')} value={values.doorCount} onChange={set('doorCount')}>
                          <option value="">Select a number</option>
                          {DOOR_COUNTS.map((c) => (
                            <option key={c}>{c}</option>
                          ))}
                        </select>
                        <ChevronDown size={16} strokeWidth={1.75} aria-hidden="true" />
                      </span>
                    </Field>
                    <Field label="Timeline" name="timeline" optional>
                      <span className="select">
                        <select {...aria('timeline')} value={values.timeline} onChange={set('timeline')}>
                          <option value="">When do you need us?</option>
                          {TIMELINES.map((c) => (
                            <option key={c}>{c}</option>
                          ))}
                        </select>
                        <ChevronDown size={16} strokeWidth={1.75} aria-hidden="true" />
                      </span>
                    </Field>
                    <Field label="Maintenance plan" name="plan" optional>
                      <span className="select">
                        <select {...aria('plan')} value={values.plan} onChange={set('plan')}>
                          <option value="">No plan / just this job</option>
                          {PLAN_OPTIONS.map((c) => (
                            <option key={c}>{c}</option>
                          ))}
                        </select>
                        <ChevronDown size={16} strokeWidth={1.75} aria-hidden="true" />
                      </span>
                    </Field>
                    <Field label="How did you hear about us?" name="heard" optional>
                      <span className="select">
                        <select {...aria('heard')} value={values.heard} onChange={set('heard')}>
                          <option value="">Select one</option>
                          {HEARD.map((c) => (
                            <option key={c}>{c}</option>
                          ))}
                        </select>
                        <ChevronDown size={16} strokeWidth={1.75} aria-hidden="true" />
                      </span>
                    </Field>

                    <Field label="What’s happening?" name="message" optional wide>
                      <textarea
                        {...aria('message')}
                        rows={4}
                        placeholder="Door size and type, what it’s doing (noise, reversing, stuck), operator make if you know it, access notes…"
                        value={values.message}
                        onChange={set('message')}
                      />
                    </Field>
                    <p className="form__photo field--wide">
                      <Camera size={16} strokeWidth={1.75} aria-hidden="true" />
                      Photos help. Once we reply, send pictures of the door, the springs above it and the operator label,
                      and we can often bring the right parts on the first visit.
                    </p>

                    <input
                      className="hp"
                      type="text"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                      value={values.website}
                      onChange={set('website')}
                      aria-hidden="true"
                    />
                  </div>

                  {status === 'error' && (
                    <p className="form__error" role="alert">
                      We couldn’t send your request. Check your connection and try again, or call {BUSINESS.phoneDisplay}.
                    </p>
                  )}

                  <div className="form__foot">
                    <button type="submit" className="btn btn--primary btn--lg" disabled={status === 'sending'}>
                      <span className="btn__label">{status === 'sending' ? 'Sending…' : 'Send my request'}</span>
                      <span className="btn__icon" aria-hidden="true">
                        {status === 'sending' ? <span className="spinner" /> : <ArrowRight size={16} strokeWidth={2} />}
                      </span>
                    </button>
                    <p className="form__privacy">We only use your details to book and quote your service. No mailing lists.</p>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
