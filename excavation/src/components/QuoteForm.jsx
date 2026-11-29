import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Camera, Check, ChevronDown, Clock, Mail, MapPin, Phone } from 'lucide-react'
import { BUSINESS, MEDIA } from '../config'
import { CITIES, PROJECT_TYPES, PROPERTY_TYPES } from '../content'
import { BgVideo, EASE, useQuote } from '../lib'
import { submitQuote } from '../submitQuote'
import { MaskHeading, Reveal } from './ui'

const PLAN_OPTIONS = ['Fixed-scope quote', 'Machine & operator', 'Not sure yet']
const ACCESS_OPTIONS = ['Truck can reach the dig', 'Side yard only', 'Lane access', 'Not sure']
const TIMELINE_OPTIONS = ['As soon as possible', 'Within 3 months', '3–6 months out', 'Just budgeting']
const SITE_NOTES = ['Old foundation or slab', 'Trees to protect', 'Wet ground or water', 'Possible oil tank', 'Close to a neighbour']
const HEARD_OPTIONS = ['Google search', 'Builder or architect', 'Saw a job site', 'Friend or neighbour', 'Other']

const EMPTY = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  company: '',
  address: '',
  city: '',
  propertyType: '',
  projectType: '',
  size: '',
  access: '',
  timeline: '',
  plan: '',
  siteNotes: [],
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
  if (!digits) e.phone = 'Enter a phone number so we can book the site visit.'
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
      ...(prefill.projectType ? { projectType: prefill.projectType } : {}),
      ...(prefill.city ? { city: prefill.city } : {}),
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
  const toggleNote = (s) =>
    setValues((v) => ({
      ...v,
      siteNotes: v.siteNotes.includes(s) ? v.siteNotes.filter((x) => x !== s) : [...v.siteNotes, s],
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
        <BgVideo media={MEDIA.site} className="quote__video" />
      </div>
      <div className="quote__shade" aria-hidden="true" />

      <div className="container quote__grid">
        <div className="quote__aside">
          <MaskHeading
            className="h2 quote__title"
            id="quote-title" lines={['Tell us about', 'the ground.']}
          />
          <Reveal delay={0.1}>
            <p className="quote__lede">
              Describe the project and we’ll book a free site visit, usually within a week. You get a written,
              fixed-scope quote afterward, with no obligation. Spring and summer calendars fill early.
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
                <span>{BUSINESS.hours}</span>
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
                    Thanks. We’ll call within one business day to book your site visit. To speed things up, reply to our
                    email with a few photos of the access and the area to dig. Urgent? Call{' '}
                    <a href={BUSINESS.phoneHref}>{BUSINESS.phoneDisplay}</a>.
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
                    <h3>Book a free site visit</h3>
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
                    <Field label="Company or builder" name="company" optional>
                      <input {...aria('company')} autoComplete="organization" value={values.company} onChange={set('company')} />
                    </Field>
                    <Field label="Site address" name="address" optional>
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
                    <Field label="Project type" name="projectType" optional>
                      <span className="select">
                        <select {...aria('projectType')} value={values.projectType} onChange={set('projectType')}>
                          <option value="">Select a project</option>
                          {PROJECT_TYPES.map((t) => (
                            <option key={t}>{t}</option>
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
                    <Field label="Approximate size" name="size" optional>
                      <input
                        {...aria('size')}
                        placeholder="e.g. 1,800 sq ft, or 40 m of drain"
                        value={values.size}
                        onChange={set('size')}
                      />
                    </Field>

                    <fieldset className="chips field--wide">
                      <legend className="field__label">
                        Machine access <span className="field__opt">Optional</span>
                      </legend>
                      <div className="chips__row">
                        {ACCESS_OPTIONS.map((p) => (
                          <label key={p} className={`chip ${values.access === p ? 'chip--on' : ''}`}>
                            <input type="radio" name="access" value={p} checked={values.access === p} onChange={set('access')} />
                            {p}
                          </label>
                        ))}
                      </div>
                    </fieldset>

                    <fieldset className="chips field--wide">
                      <legend className="field__label">
                        Timeline <span className="field__opt">Optional</span>
                      </legend>
                      <div className="chips__row">
                        {TIMELINE_OPTIONS.map((p) => (
                          <label key={p} className={`chip ${values.timeline === p ? 'chip--on' : ''}`}>
                            <input
                              type="radio"
                              name="timeline"
                              value={p}
                              checked={values.timeline === p}
                              onChange={set('timeline')}
                            />
                            {p}
                          </label>
                        ))}
                      </div>
                    </fieldset>

                    <fieldset className="chips field--wide">
                      <legend className="field__label">
                        Pricing <span className="field__opt">Optional</span>
                      </legend>
                      <div className="chips__row">
                        {PLAN_OPTIONS.map((p) => (
                          <label key={p} className={`chip ${values.plan === p ? 'chip--on' : ''}`}>
                            <input type="radio" name="plan" value={p} checked={values.plan === p} onChange={set('plan')} />
                            {p}
                          </label>
                        ))}
                      </div>
                    </fieldset>

                    <fieldset className="chips field--wide">
                      <legend className="field__label">
                        Anything on site we should know about? <span className="field__opt">Optional</span>
                      </legend>
                      <div className="chips__row">
                        {SITE_NOTES.map((s) => (
                          <label key={s} className={`chip ${values.siteNotes.includes(s) ? 'chip--on' : ''}`}>
                            <input type="checkbox" checked={values.siteNotes.includes(s)} onChange={() => toggleNote(s)} />
                            {values.siteNotes.includes(s) && <Check size={14} strokeWidth={2.25} aria-hidden="true" />}
                            {s}
                          </label>
                        ))}
                      </div>
                    </fieldset>

                    <Field label="Project details" name="message" optional wide>
                      <textarea
                        {...aria('message')}
                        rows={4}
                        placeholder="What you’re building, drawings or engineer on board, permit status, start date…"
                        value={values.message}
                        onChange={set('message')}
                      />
                    </Field>

                    <Field label="How did you hear about us?" name="heard" optional>
                      <span className="select">
                        <select {...aria('heard')} value={values.heard} onChange={set('heard')}>
                          <option value="">Select one</option>
                          {HEARD_OPTIONS.map((t) => (
                            <option key={t}>{t}</option>
                          ))}
                        </select>
                        <ChevronDown size={16} strokeWidth={1.75} aria-hidden="true" />
                      </span>
                    </Field>
                    <p className="form__photos">
                      <Camera size={16} strokeWidth={1.75} aria-hidden="true" />
                      <span>
                        Photos help. Once you send this, reply to our confirmation email with pictures of the access and the
                        area to dig.
                      </span>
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
                      <span className="btn__label">{status === 'sending' ? 'Sending…' : 'Book my site visit'}</span>
                      <span className="btn__icon" aria-hidden="true">
                        {status === 'sending' ? <span className="spinner" /> : <ArrowRight size={16} strokeWidth={2} />}
                      </span>
                    </button>
                    <p className="form__privacy">We only use your details to plan your site visit and quote. No mailing lists.</p>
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
