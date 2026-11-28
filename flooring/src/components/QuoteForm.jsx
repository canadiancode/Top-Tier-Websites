import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Camera, Check, ChevronDown, Clock, Mail, MapPin, Phone } from 'lucide-react'
import { BUSINESS, MEDIA } from '../config'
import { CITIES, FLOOR_TYPES, PROPERTY_TYPES } from '../content'
import { BgVideo, EASE, useQuote } from '../lib'
import { submitQuote } from '../submitQuote'
import { MaskHeading, Reveal } from './ui'

const SERVICE_OPTIONS = ['Supply & install', 'Install only', 'Sand & refinish', 'Not sure yet']
const ROOM_OPTIONS = ['Living & dining', 'Bedrooms', 'Kitchen', 'Hallways', 'Stairs', 'Basement', 'Whole home']
const CURRENT_FLOORS = ['Carpet', 'Hardwood', 'Laminate or vinyl', 'Tile', 'Bare concrete or plywood', 'Not sure']
const TIMELINES = ['As soon as possible', 'Within 1–3 months', 'In 3–6 months', 'Just planning']
const SOURCES = ['Search engine', 'Friend or neighbour', 'Strata or property manager', 'Saw a job site', 'Social media', 'Other']

const EMPTY = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  propertyType: '',
  floorType: '',
  area: '',
  currentFloor: '',
  service: '',
  rooms: [],
  timeline: '',
  source: '',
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
  if (!digits) e.phone = 'Enter a phone number so we can book your measure.'
  else if (digits.length < 10) e.phone = 'Use a 10-digit number, including area code.'
  if (v.area && !/^\d{1,6}$/.test(v.area.trim())) e.area = 'Use a whole number of square feet, or leave it blank.'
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
      ...(prefill.floorType ? { floorType: prefill.floorType } : {}),
      ...(prefill.city ? { city: prefill.city } : {}),
      ...(prefill.service ? { service: prefill.service } : {}),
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
  const toggleRoom = (r) =>
    setValues((v) => ({
      ...v,
      rooms: v.rooms.includes(r) ? v.rooms.filter((x) => x !== r) : [...v.rooms, r],
    }))

  const onSubmit = async (e) => {
    e.preventDefault()
    if (values.website) return // bot
    const errs = validate(values)
    setErrors(errs)
    setTouched({ firstName: true, lastName: true, email: true, phone: true, area: true })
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
        <BgVideo media={MEDIA.rail} className="quote__video" />
      </div>
      <div className="quote__shade" aria-hidden="true" />

      <div className="container quote__grid">
        <div className="quote__aside">
          <MaskHeading
            className="h2 quote__title"
            id="quote-title" lines={['Book your free', 'in-home measure.']}
          />
          <Reveal delay={0.1}>
            <p className="quote__lede">
              Tell us about the rooms and the floor you have in mind. We’ll call to book a measure, bring samples if you’d
              like, and send an itemized quote after the visit. No obligation.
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
                  <h3>Thanks, we’ve got it.</h3>
                  <p>
                    Thanks. We’ll be in touch within one business day to book your measure. Reply to our email with a few
                    photos of the rooms if you have them. In a hurry? Call <a href={BUSINESS.phoneHref}>{BUSINESS.phoneDisplay}</a>.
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
                    <h3>Request a free measure</h3>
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
                    <Field label="Project address" name="address" optional>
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
                    <Field label="Floor you’re considering" name="floorType" optional>
                      <span className="select">
                        <select {...aria('floorType')} value={values.floorType} onChange={set('floorType')}>
                          <option value="">Select a floor</option>
                          {FLOOR_TYPES.map((t) => (
                            <option key={t}>{t}</option>
                          ))}
                        </select>
                        <ChevronDown size={16} strokeWidth={1.75} aria-hidden="true" />
                      </span>
                    </Field>
                    <Field label="Approximate area (sq ft)" name="area" optional error={touched.area && errors.area}>
                      <input
                        {...aria('area')}
                        inputMode="numeric"
                        placeholder="e.g. 650"
                        value={values.area}
                        onChange={set('area')}
                        onBlur={blur('area')}
                      />
                    </Field>
                    <Field label="What’s there now?" name="currentFloor" optional>
                      <span className="select">
                        <select {...aria('currentFloor')} value={values.currentFloor} onChange={set('currentFloor')}>
                          <option value="">Select one</option>
                          {CURRENT_FLOORS.map((t) => (
                            <option key={t}>{t}</option>
                          ))}
                        </select>
                        <ChevronDown size={16} strokeWidth={1.75} aria-hidden="true" />
                      </span>
                    </Field>

                    <fieldset className="chips field--wide">
                      <legend className="field__label">
                        Type of job <span className="field__opt">Optional</span>
                      </legend>
                      <div className="chips__row">
                        {SERVICE_OPTIONS.map((p) => (
                          <label key={p} className={`chip ${values.service === p ? 'chip--on' : ''}`}>
                            <input
                              type="radio"
                              name="service"
                              value={p}
                              checked={values.service === p}
                              onChange={set('service')}
                            />
                            {p}
                          </label>
                        ))}
                      </div>
                    </fieldset>

                    <fieldset className="chips field--wide">
                      <legend className="field__label">
                        Rooms <span className="field__opt">Optional</span>
                      </legend>
                      <div className="chips__row">
                        {ROOM_OPTIONS.map((r) => (
                          <label key={r} className={`chip ${values.rooms.includes(r) ? 'chip--on' : ''}`}>
                            <input type="checkbox" checked={values.rooms.includes(r)} onChange={() => toggleRoom(r)} />
                            {values.rooms.includes(r) && <Check size={14} strokeWidth={2.25} aria-hidden="true" />}
                            {r}
                          </label>
                        ))}
                      </div>
                    </fieldset>

                    <Field label="Timeline" name="timeline" optional>
                      <span className="select">
                        <select {...aria('timeline')} value={values.timeline} onChange={set('timeline')}>
                          <option value="">Select a timeline</option>
                          {TIMELINES.map((t) => (
                            <option key={t}>{t}</option>
                          ))}
                        </select>
                        <ChevronDown size={16} strokeWidth={1.75} aria-hidden="true" />
                      </span>
                    </Field>
                    <Field label="How did you hear about us?" name="source" optional>
                      <span className="select">
                        <select {...aria('source')} value={values.source} onChange={set('source')}>
                          <option value="">Select one</option>
                          {SOURCES.map((t) => (
                            <option key={t}>{t}</option>
                          ))}
                        </select>
                        <ChevronDown size={16} strokeWidth={1.75} aria-hidden="true" />
                      </span>
                    </Field>

                    <Field label="Anything we should know?" name="message" optional wide>
                      <textarea
                        {...aria('message')}
                        rows={4}
                        placeholder="Stairs, in-floor heating, strata rules, a date you need it done by…"
                        value={values.message}
                        onChange={set('message')}
                      />
                    </Field>

                    <p className="form__photos field--wide">
                      <Camera size={16} strokeWidth={1.75} aria-hidden="true" />
                      <span>
                        Photos help. After you send this, reply to our confirmation email with a few pictures of the rooms,
                        any stairs, and the doorways between rooms.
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
                      Your request didn’t go through. Check your connection and try again, or call {BUSINESS.phoneDisplay}.
                    </p>
                  )}

                  <div className="form__foot">
                    <button type="submit" className="btn btn--primary btn--lg" disabled={status === 'sending'}>
                      <span className="btn__label">{status === 'sending' ? 'Sending…' : 'Book my free measure'}</span>
                      <span className="btn__icon" aria-hidden="true">
                        {status === 'sending' ? <span className="spinner" /> : <ArrowRight size={16} strokeWidth={2} />}
                      </span>
                    </button>
                    <p className="form__privacy">Your details are used for this quote and nothing else.</p>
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
