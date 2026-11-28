import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Camera, Check, ChevronDown, Clock, Mail, MapPin, Phone } from 'lucide-react'
import { BUSINESS, MEDIA } from '../config'
import { CITIES, PROJECT_TYPES, PROPERTY_TYPES } from '../content'
import { BgVideo, EASE, useQuote } from '../lib'
import { submitQuote } from '../submitQuote'
import { MaskHeading, Reveal } from './ui'

const SIZE_OPTIONS = [
  'Suite or small unit',
  'House under 2,500 sq ft',
  'House over 2,500 sq ft',
  'Building, 5–50 units',
  'Building, 50+ units',
  'Commercial space',
]
const PANEL_OPTIONS = ['60 A or fuses', '100 A', '125 A', '200 A', 'Larger / three-phase', 'Not sure']
const PRICING_OPTIONS = ['Fixed-price project', 'Building service agreement', 'Not sure yet']
const TIMELINE_OPTIONS = ['As soon as possible', 'Within a month', '1–3 months', 'Planning ahead']
const ADDON_OPTIONS = ['Surge protection', 'Smoke & CO alarms', 'Heat pump circuit', 'Hot tub or spa', 'Generator inlet']
const HEARD_OPTIONS = ['Search', 'Referral from a friend', 'Strata or property manager', 'Saw a crew or van', 'Other']

const EMPTY = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  propertyType: '',
  projectType: '',
  size: '',
  panel: '',
  plan: '',
  timeline: '',
  addons: [],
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
  if (!digits) e.phone = 'Enter a phone number so we can book the assessment.'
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

function Select({ id, value, onChange, placeholder, options, aria }) {
  return (
    <span className="select">
      <select {...aria(id)} value={value} onChange={onChange}>
        <option value="">{placeholder}</option>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
      <ChevronDown size={16} strokeWidth={1.75} aria-hidden="true" />
    </span>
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
      ...(prefill.projectType ? { projectType: prefill.projectType } : {}),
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
  const toggleAddon = (s) =>
    setValues((v) => ({
      ...v,
      addons: v.addons.includes(s) ? v.addons.filter((x) => x !== s) : [...v.addons, s],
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

  const radioChips = (name, legend, options) => (
    <fieldset className="chips field--wide">
      <legend className="field__label">
        {legend} <span className="field__opt">Optional</span>
      </legend>
      <div className="chips__row">
        {options.map((p) => (
          <label key={p} className={`chip ${values[name] === p ? 'chip--on' : ''}`}>
            <input type="radio" name={name} value={p} checked={values[name] === p} onChange={set(name)} />
            {p}
          </label>
        ))}
      </div>
    </fieldset>
  )

  return (
    <section className="quote" id="quote" aria-labelledby="quote-title">
      <div className="quote__media" aria-hidden="true">
        <BgVideo media={MEDIA.night} className="quote__video" />
      </div>
      <div className="quote__shade" aria-hidden="true" />

      <div className="container quote__grid">
        <div className="quote__aside">
          <MaskHeading className="h2 quote__title" id="quote-title" lines={['Tell us what', 'needs power.']} />
          <Reveal delay={0.1}>
            <p className="quote__lede">
              Describe the job and we’ll book a free on-site assessment, run the load numbers, and send a fixed,
              itemized quote with the permit fees shown.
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
                    Thanks. We’ll reply within one business day to book your assessment. Reply to that email with a photo
                    of your panel and it helps us prepare. Urgent? Call{' '}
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
                    <h3>Request a free quote</h3>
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
                    <Field label="Project type" name="projectType" optional>
                      <Select
                        id="projectType"
                        aria={aria}
                        value={values.projectType}
                        onChange={set('projectType')}
                        placeholder="Select the job"
                        options={PROJECT_TYPES}
                      />
                    </Field>
                    <Field label="Property type" name="propertyType" optional>
                      <Select
                        id="propertyType"
                        aria={aria}
                        value={values.propertyType}
                        onChange={set('propertyType')}
                        placeholder="Select a type"
                        options={PROPERTY_TYPES}
                      />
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
                      <Select
                        id="city"
                        aria={aria}
                        value={values.city}
                        onChange={set('city')}
                        placeholder="Select a city"
                        options={CITIES}
                      />
                    </Field>
                    <Field label="Approximate size" name="size" optional>
                      <Select
                        id="size"
                        aria={aria}
                        value={values.size}
                        onChange={set('size')}
                        placeholder="Select a size"
                        options={SIZE_OPTIONS}
                      />
                    </Field>
                    <Field label="Current panel" name="panel" optional>
                      <Select
                        id="panel"
                        aria={aria}
                        value={values.panel}
                        onChange={set('panel')}
                        placeholder="Amps on the main breaker"
                        options={PANEL_OPTIONS}
                      />
                    </Field>

                    {radioChips('plan', 'How would you like it priced?', PRICING_OPTIONS)}
                    {radioChips('timeline', 'Timeline', TIMELINE_OPTIONS)}

                    <fieldset className="chips field--wide">
                      <legend className="field__label">
                        While we’re there <span className="field__opt">Optional</span>
                      </legend>
                      <div className="chips__row">
                        {ADDON_OPTIONS.map((s) => (
                          <label key={s} className={`chip ${values.addons.includes(s) ? 'chip--on' : ''}`}>
                            <input
                              type="checkbox"
                              checked={values.addons.includes(s)}
                              onChange={() => toggleAddon(s)}
                            />
                            {values.addons.includes(s) && <Check size={14} strokeWidth={2.25} aria-hidden="true" />}
                            {s}
                          </label>
                        ))}
                      </div>
                    </fieldset>

                    <Field label="Tell us about the job" name="message" optional wide>
                      <textarea
                        {...aria('message')}
                        rows={4}
                        placeholder="What you want added or fixed, the age of the home or building, anything an insurer or council has asked for…"
                        value={values.message}
                        onChange={set('message')}
                      />
                    </Field>

                    <p className="form__photo field--wide">
                      <Camera size={18} strokeWidth={1.5} aria-hidden="true" />
                      <span>
                        <strong>Photos help.</strong> After you send this, reply to our confirmation email with a photo of
                        your open panel and its label. It often saves a site visit.
                      </span>
                    </p>

                    <Field label="How did you hear about us?" name="heard" optional wide>
                      <Select
                        id="heard"
                        aria={aria}
                        value={values.heard}
                        onChange={set('heard')}
                        placeholder="Select one"
                        options={HEARD_OPTIONS}
                      />
                    </Field>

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
                      <span className="btn__label">{status === 'sending' ? 'Sending…' : 'Send my quote request'}</span>
                      <span className="btn__icon" aria-hidden="true">
                        {status === 'sending' ? <span className="spinner" /> : <ArrowRight size={16} strokeWidth={2} />}
                      </span>
                    </button>
                    <p className="form__privacy">We use your details only to prepare your quote. No mailing lists.</p>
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
