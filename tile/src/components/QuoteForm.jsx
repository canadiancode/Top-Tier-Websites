import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Check, ChevronDown, Clock, ImagePlus, Mail, MapPin, Phone } from 'lucide-react'
import { BUSINESS, MEDIA } from '../config'
import { CITIES, EXTRAS, HEARD, PROJECT_TYPES, PROPERTY_TYPES, SIZES, SUPPLY_OPTIONS, TIMELINES } from '../content'
import { BgVideo, EASE, useQuote } from '../lib'
import { submitQuote } from '../submitQuote'
import { MaskHeading, Reveal, useRevealed } from './ui'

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
  timeline: '',
  supply: '',
  extras: [],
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
  if (!digits) e.phone = 'Enter a phone number so we can book the measure.'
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
          <motion.p id={`${name}-error`} className="field__error" initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

function SelectField({ label, name, value, onChange, options, placeholder, aria }) {
  return (
    <Field label={label} name={name} optional>
      <span className="select">
        <select {...aria(name)} value={value} onChange={onChange}>
          <option value="">{placeholder}</option>
          {options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
        <ChevronDown size={16} strokeWidth={1.75} aria-hidden="true" />
      </span>
    </Field>
  )
}

export default function QuoteForm() {
  const { prefill } = useQuote()
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const formRef = useRef(null)
  const panelRef = useRef(null)
  const panelShown = useRevealed(panelRef, 0.94)

  useEffect(() => {
    if (!prefill?._t) return
    setValues((v) => ({
      ...v,
      ...(prefill.projectType ? { projectType: prefill.projectType } : {}),
      ...(prefill.city ? { city: prefill.city } : {}),
      ...(prefill.supply ? { supply: prefill.supply } : {}),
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
  const toggleExtra = (s) =>
    setValues((v) => ({ ...v, extras: v.extras.includes(s) ? v.extras.filter((x) => x !== s) : [...v.extras, s] }))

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
        <BgVideo media={MEDIA.marble} className="quote__video" />
      </div>
      <div className="quote__shade" aria-hidden="true" />

      <div className="container quote__grid">
        <div className="quote__aside">
          <MaskHeading className="h2 quote__title" id="quote-title" lines={['Tell us about', 'the room.']} />
          <Reveal delay={0.1}>
            <p className="quote__lede">
              A few details now and we’ll call to book a free in-home measure. You get an itemized, fixed quote within a few
              days of the visit, with no obligation to go ahead.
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
          ref={panelRef}
          className="quote__panel"
          initial={{ opacity: 0, y: 60 }}
          animate={panelShown ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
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
                    Thanks. We’ll call within one business day to book your measure. To speed things up, reply to our
                    confirmation email with photos of the space. Prefer to talk now? Call{' '}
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
                    <h3>Request a free measure &amp; quote</h3>
                    <p>
                      Fields marked <span aria-hidden="true">*</span>
                      <span className="sr-only">with an asterisk</span> are required.
                    </p>
                  </div>

                  <div className="form__grid">
                    <Field label="First name" name="firstName" error={touched.firstName && errors.firstName}>
                      <input {...aria('firstName')} autoComplete="given-name" value={values.firstName} onChange={set('firstName')} onBlur={blur('firstName')} />
                    </Field>
                    <Field label="Last name" name="lastName" error={touched.lastName && errors.lastName}>
                      <input {...aria('lastName')} autoComplete="family-name" value={values.lastName} onChange={set('lastName')} onBlur={blur('lastName')} />
                    </Field>
                    <Field label="Email" name="email" error={touched.email && errors.email}>
                      <input
                        {...aria('email')}
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        placeholder="you@email.ca"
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
                      <input {...aria('address')} autoComplete="street-address" value={values.address} onChange={set('address')} />
                    </Field>
                    <SelectField label="City" name="city" value={values.city} onChange={set('city')} options={CITIES} placeholder="Select a city" aria={aria} />
                    <SelectField
                      label="Main project"
                      name="projectType"
                      value={values.projectType}
                      onChange={set('projectType')}
                      options={PROJECT_TYPES}
                      placeholder="Select a project"
                      aria={aria}
                    />
                    <SelectField
                      label="Property type"
                      name="propertyType"
                      value={values.propertyType}
                      onChange={set('propertyType')}
                      options={PROPERTY_TYPES}
                      placeholder="Select a type"
                      aria={aria}
                    />
                    <SelectField label="Approximate area" name="size" value={values.size} onChange={set('size')} options={SIZES} placeholder="Select a size" aria={aria} />
                    <SelectField label="Timeline" name="timeline" value={values.timeline} onChange={set('timeline')} options={TIMELINES} placeholder="Select a timeline" aria={aria} />

                    <fieldset className="chips field--wide">
                      <legend className="field__label">
                        Who supplies the tile? <span className="field__opt">Optional</span>
                      </legend>
                      <div className="chips__row">
                        {SUPPLY_OPTIONS.map((p) => (
                          <label key={p} className={`chip ${values.supply === p ? 'chip--on' : ''}`}>
                            <input type="radio" name="supply" value={p} checked={values.supply === p} onChange={set('supply')} />
                            {p}
                          </label>
                        ))}
                      </div>
                    </fieldset>

                    <fieldset className="chips field--wide">
                      <legend className="field__label">
                        Also in scope <span className="field__opt">Optional</span>
                      </legend>
                      <div className="chips__row">
                        {EXTRAS.map((s) => (
                          <label key={s} className={`chip ${values.extras.includes(s) ? 'chip--on' : ''}`}>
                            <input type="checkbox" checked={values.extras.includes(s)} onChange={() => toggleExtra(s)} />
                            {values.extras.includes(s) && <Check size={14} strokeWidth={2.25} aria-hidden="true" />}
                            {s}
                          </label>
                        ))}
                      </div>
                    </fieldset>

                    <Field label="Tell us about the space" name="message" optional wide>
                      <textarea
                        {...aria('message')}
                        rows={4}
                        placeholder="Room size, tile you’re considering, what’s there now, anything that worries you…"
                        value={values.message}
                        onChange={set('message')}
                      />
                    </Field>

                    <p className="form__photos field--wide">
                      <ImagePlus size={18} strokeWidth={1.5} aria-hidden="true" />
                      <span>
                        Photos help. After you send this, reply to our confirmation email with a few pictures of the room and
                        your tile choice, and we can often firm up the quote at the measure.
                      </span>
                    </p>

                    <SelectField label="How did you hear about us?" name="heard" value={values.heard} onChange={set('heard')} options={HEARD} placeholder="Select one" aria={aria} />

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
                      <span className="btn__label">{status === 'sending' ? 'Sending…' : 'Book my free measure'}</span>
                      <span className="btn__icon" aria-hidden="true">
                        {status === 'sending' ? <span className="spinner" /> : <ArrowRight size={16} strokeWidth={2} />}
                      </span>
                    </button>
                    <p className="form__privacy">Your details are used only to prepare your quote. We never share or sell them.</p>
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
