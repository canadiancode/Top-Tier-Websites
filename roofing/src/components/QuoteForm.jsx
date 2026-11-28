import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Camera, Check, ChevronDown, Clock, Mail, MapPin, Phone } from 'lucide-react'
import { BUSINESS, MEDIA } from '../config'
import { CITIES, CONCERNS, PLANS, CURRENT_ROOFS, HEARD_FROM, PROJECT_TYPES, PROPERTY_TYPES, ROOF_SIZES, TIMELINES } from '../content'
import { BgVideo, EASE, useQuote } from '../lib'
import { submitQuote } from '../submitQuote'
import { MaskHeading, Reveal } from './ui'

const PLAN_OPTIONS = [...PLANS.map((p) => p.name), 'Not sure yet']

const EMPTY = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  propertyType: '',
  projectType: '',
  roofSize: '',
  currentRoof: '',
  plan: '',
  timeline: '',
  concerns: [],
  heardFrom: '',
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
  if (!digits) e.phone = 'Enter a phone number so we can book the inspection.'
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
  const toggleConcern = (s) =>
    setValues((v) => ({
      ...v,
      concerns: v.concerns.includes(s) ? v.concerns.filter((x) => x !== s) : [...v.concerns, s],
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
        <BgVideo media={MEDIA.build} className="quote__video" />
      </div>
      <div className="quote__shade" aria-hidden="true" />

      <div className="container quote__grid">
        <div className="quote__aside">
          <MaskHeading
            className="h2 quote__title"
            id="quote-title" lines={['Let’s look at', 'your roof.']}
          />
          <Reveal delay={0.1}>
            <p className="quote__lede">
              Tell us about the property and the project. We’ll book a free inspection, send you the photo report, and
              follow it with an itemized, fixed quote. Spring and summer re-roof dates fill first.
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
                    Thanks. An estimator will call within one business day to book your inspection. If water is coming in
                    right now, call <a href={BUSINESS.phoneHref}>{BUSINESS.phoneDisplay}</a>.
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
                    <h3>Book a free inspection</h3>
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
                        placeholder="you@example.ca"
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
                    <Field label="Property address" name="address" optional wide>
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
                          {CITIES.map((o) => (
                            <option key={o}>{o}</option>
                          ))}
                        </select>
                        <ChevronDown size={16} strokeWidth={1.75} aria-hidden="true" />
                      </span>
                    </Field>
                    <Field label="Property type" name="propertyType" optional>
                      <span className="select">
                        <select {...aria('propertyType')} value={values.propertyType} onChange={set('propertyType')}>
                          <option value="">Select a type</option>
                          {PROPERTY_TYPES.map((o) => (
                            <option key={o}>{o}</option>
                          ))}
                        </select>
                        <ChevronDown size={16} strokeWidth={1.75} aria-hidden="true" />
                      </span>
                    </Field>
                    <Field label="Project" name="projectType" optional>
                      <span className="select">
                        <select {...aria('projectType')} value={values.projectType} onChange={set('projectType')}>
                          <option value="">Select a project</option>
                          {PROJECT_TYPES.map((o) => (
                            <option key={o}>{o}</option>
                          ))}
                        </select>
                        <ChevronDown size={16} strokeWidth={1.75} aria-hidden="true" />
                      </span>
                    </Field>
                    <Field label="Approximate roof size" name="roofSize" optional>
                      <span className="select">
                        <select {...aria('roofSize')} value={values.roofSize} onChange={set('roofSize')}>
                          <option value="">Select a size</option>
                          {ROOF_SIZES.map((o) => (
                            <option key={o}>{o}</option>
                          ))}
                        </select>
                        <ChevronDown size={16} strokeWidth={1.75} aria-hidden="true" />
                      </span>
                    </Field>
                    <Field label="Current roof" name="currentRoof" optional>
                      <span className="select">
                        <select {...aria('currentRoof')} value={values.currentRoof} onChange={set('currentRoof')}>
                          <option value="">Select a material</option>
                          {CURRENT_ROOFS.map((o) => (
                            <option key={o}>{o}</option>
                          ))}
                        </select>
                        <ChevronDown size={16} strokeWidth={1.75} aria-hidden="true" />
                      </span>
                    </Field>
                    <Field label="How did you hear about us?" name="heardFrom" optional>
                      <span className="select">
                        <select {...aria('heardFrom')} value={values.heardFrom} onChange={set('heardFrom')}>
                          <option value="">Select one</option>
                          {HEARD_FROM.map((o) => (
                            <option key={o}>{o}</option>
                          ))}
                        </select>
                        <ChevronDown size={16} strokeWidth={1.75} aria-hidden="true" />
                      </span>
                    </Field>

                    <fieldset className="chips field--wide">
                      <legend className="field__label">
                        Most likely path <span className="field__opt">Optional</span>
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
                        Timeline <span className="field__opt">Optional</span>
                      </legend>
                      <div className="chips__row">
                        {TIMELINES.map((p) => (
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
                        What are you seeing? <span className="field__opt">Optional</span>
                      </legend>
                      <div className="chips__row">
                        {CONCERNS.map((s) => (
                          <label key={s} className={`chip ${values.concerns.includes(s) ? 'chip--on' : ''}`}>
                            <input
                              type="checkbox"
                              checked={values.concerns.includes(s)}
                              onChange={() => toggleConcern(s)}
                            />
                            {values.concerns.includes(s) && <Check size={14} strokeWidth={2.25} aria-hidden="true" />}
                            {s}
                          </label>
                        ))}
                      </div>
                    </fieldset>

                    <Field label="Anything we should know?" name="message" optional wide>
                      <textarea
                        {...aria('message')}
                        rows={4}
                        placeholder="Where the stain is, roof age if you know it, skylights or chimneys, strata timing…"
                        value={values.message}
                        onChange={set('message')}
                      />
                    </Field>

                    <p className="form__photos field--wide">
                      <Camera size={16} strokeWidth={1.75} aria-hidden="true" />
                      <span>
                        Have photos of the roof or a ceiling stain? Reply to our confirmation email with them and we’ll
                        review them before the visit.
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
                      <span className="btn__label">{status === 'sending' ? 'Sending…' : 'Request my inspection'}</span>
                      <span className="btn__icon" aria-hidden="true">
                        {status === 'sending' ? <span className="spinner" /> : <ArrowRight size={16} strokeWidth={2} />}
                      </span>
                    </button>
                    <p className="form__privacy">We only use your details to book the inspection and prepare your quote.</p>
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
