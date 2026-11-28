import { useEffect, useRef, useState } from 'react'
import { STUDIO, bookingHref } from '../config'
import { BUSINESS_TYPES, NEEDS } from '../content'
import { submitProject } from '../submitProject'
import { PixelField, PixelIcon } from './Pixel'
import { MaskHeading, Reveal } from './Reveal'

const EMPTY = { name: '', business: '', email: '', phone: '', type: '', site: '', needs: [], message: '', company_url: '' }
const REQUIRED = ['name', 'business', 'email']

function validate(v) {
  const e = {}
  if (!v.name.trim()) e.name = 'Enter your name.'
  if (!v.business.trim()) e.business = 'Enter your business name.'
  if (!v.email.trim()) e.email = 'Enter an email so we can reply.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'That email doesn’t look complete. Check for typos.'
  const digits = v.phone.replace(/\D/g, '')
  if (digits && digits.length < 10) e.phone = 'Use a 10-digit number with the area code, or leave it blank.'
  return e
}

function Field({ label, name, error, optional, wide, children }) {
  return (
    <div className={`field ${error ? 'field--error' : ''} ${wide ? 'field--wide' : ''}`}>
      <label className="field__label" htmlFor={name}>
        {label}
        {optional ? <span className="field__opt">Optional</span> : <span className="field__req" aria-hidden="true">Required</span>}
      </label>
      {children}
      {error && (
        <p className="field__error" id={`${name}-error`}>
          {error}
        </p>
      )}
    </div>
  )
}

export default function Contact() {
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | done | error
  const [sentDirect, setSentDirect] = useState(false)
  const formRef = useRef(null)

  // Service panels can pre-select a need ("Ask about search").
  useEffect(() => {
    const on = (e) => {
      setValues((v) => (v.needs.includes(e.detail) ? v : { ...v, needs: [...v.needs, e.detail] }))
      setStatus((s) => (s === 'done' ? 'idle' : s))
      setTimeout(() => formRef.current?.querySelector('#name')?.focus({ preventScroll: true }), 1100)
    }
    window.addEventListener('prefill-need', on)
    return () => window.removeEventListener('prefill-need', on)
  }, [])

  const set = (name) => (e) => {
    const next = { ...values, [name]: e.target.value }
    setValues(next)
    if (touched[name]) setErrors(validate(next))
  }
  const blur = (name) => () => {
    setTouched((t) => ({ ...t, [name]: true }))
    setErrors(validate(values))
  }
  const toggleNeed = (n) => setValues((v) => ({ ...v, needs: v.needs.includes(n) ? v.needs.filter((x) => x !== n) : [...v.needs, n] }))

  const onSubmit = async (e) => {
    e.preventDefault()
    if (values.company_url) return // honeypot
    const errs = validate(values)
    setErrors(errs)
    setTouched({ name: true, business: true, email: true, phone: true })
    const first = Object.keys(errs)[0]
    if (first) {
      formRef.current?.querySelector(`#${first}`)?.focus()
      return
    }
    setStatus('sending')
    try {
      // eslint-disable-next-line no-unused-vars
      const { company_url, ...data } = values
      const res = await submitProject(data)
      setSentDirect(Boolean(res?.sent))
      setStatus('done')
    } catch {
      setStatus('error')
    }
  }

  const aria = (name) => ({
    id: name,
    name,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
    'aria-required': REQUIRED.includes(name) ? true : undefined,
  })

  return (
    <section className="contact" id="contact" aria-labelledby="contact-title" data-tone="green">
      <PixelField className="contact__skyline" cols={30} rows={3} seed={131} from="bottom" density={0.9} tones={['var(--green)']} style={{ '--p': 1 }} />
      <div className="container contact__grid">
        <div className="contact__aside">
          <MaskHeading id="contact-title" className="contact__title" lines={['Be the', 'obvious call.']} />
          <Reveal as="p" className="contact__lede" delay={0.1}>
            Tell us about your business. We’ll read it, come back with questions, and set up a short call. You’ll get a written plan and a fixed quote before any work starts.
          </Reveal>
          <Reveal className="contact__alt" delay={0.16}>
            <p className="contact__alt-text">Rather talk it through first? Book a short call, or reach us directly.</p>
            <a className="tab tab--orange tab--md" href={bookingHref()}>
              <span className="tab__label">Book a call</span>
              <span className="tab__icon">
                <PixelIcon name="arrow" size={12} />
              </span>
            </a>
            <ul className="contact__direct">
              <li>
                <PixelIcon name="mail" size={12} />
                <a href={`mailto:${STUDIO.email}`}>{STUDIO.email}</a>
              </li>
              <li>
                <PixelIcon name="phone" size={12} />
                <a href={STUDIO.phoneHref}>{STUDIO.phoneDisplay}</a>
              </li>
            </ul>
          </Reveal>
        </div>

        <div className="contact__panel cut cut--tr">
          {status === 'done' ? (
            <div className="contact__done" role="status">
              <p className="contact__done-title">{sentDirect ? 'Brief received.' : 'Almost there.'}</p>
              <p>
                {sentDirect
                  ? 'Thanks. Nick or Kevin will reply by email to set up a call.'
                  : `Your email app should now be open with your brief written out to ${STUDIO.email}. Press send and we’ll reply to set up a call.`}
              </p>
              {!sentDirect && (
                <p className="contact__fallback">
                  Nothing opened? Email us directly at <a href={`mailto:${STUDIO.email}`}>{STUDIO.email}</a>.
                </p>
              )}
              <button type="button" className="textlink" onClick={() => setStatus('idle')}>
                Edit my brief
              </button>
            </div>
          ) : (
            <form ref={formRef} className="form" noValidate onSubmit={onSubmit} aria-labelledby="form-title">
              <h3 className="form__title" id="form-title">
                Project brief
              </h3>
              <div className="form__grid">
                <Field label="Your name" name="name" error={touched.name && errors.name}>
                  <input type="text" autoComplete="name" value={values.name} onChange={set('name')} onBlur={blur('name')} {...aria('name')} />
                </Field>
                <Field label="Business name" name="business" error={touched.business && errors.business}>
                  <input type="text" autoComplete="organization" value={values.business} onChange={set('business')} onBlur={blur('business')} {...aria('business')} />
                </Field>
                <Field label="Email" name="email" error={touched.email && errors.email}>
                  <input type="email" autoComplete="email" inputMode="email" value={values.email} onChange={set('email')} onBlur={blur('email')} {...aria('email')} />
                </Field>
                <Field label="Phone" name="phone" optional error={touched.phone && errors.phone}>
                  <input type="tel" autoComplete="tel" inputMode="tel" value={values.phone} onChange={set('phone')} onBlur={blur('phone')} {...aria('phone')} />
                </Field>
                <Field label="Type of business" name="type" optional>
                  <span className="select">
                    <select value={values.type} onChange={set('type')} {...aria('type')}>
                      <option value="">Choose one</option>
                      {BUSINESS_TYPES.map((t) => (
                        <option key={t}>{t}</option>
                      ))}
                    </select>
                    <PixelIcon name="down" size={10} />
                  </span>
                </Field>
                <Field label="Current website" name="site" optional>
                  <input type="text" inputMode="url" placeholder="yourbusiness.ca" value={values.site} onChange={set('site')} {...aria('site')} />
                </Field>
                <fieldset className="field field--wide chips">
                  <legend className="field__label">
                    What do you need?<span className="field__opt">Pick any</span>
                  </legend>
                  <div className="chips__row">
                    {NEEDS.map((n) => {
                      const on = values.needs.includes(n)
                      return (
                        <label key={n} className={`chip ${on ? 'chip--on' : ''}`}>
                          <input type="checkbox" checked={on} onChange={() => toggleNeed(n)} />
                          <span>{n}</span>
                        </label>
                      )
                    })}
                  </div>
                </fieldset>
                <Field label="Anything else we should know?" name="message" optional wide>
                  <textarea rows={4} placeholder="What you do, where you work, what isn’t working online…" value={values.message} onChange={set('message')} {...aria('message')} />
                </Field>
                <div className="hp" aria-hidden="true">
                  <label htmlFor="company_url">Leave this empty</label>
                  <input id="company_url" name="company_url" tabIndex={-1} autoComplete="off" value={values.company_url} onChange={set('company_url')} />
                </div>
              </div>
              <div className="form__foot">
                <button type="submit" className="tab tab--green tab--lg" disabled={status === 'sending'}>
                  <span className="tab__label">{status === 'sending' ? 'Sending…' : 'Send my project brief'}</span>
                  <span className="tab__icon">
                    <PixelIcon name="arrow" size={16} />
                  </span>
                </button>
                <p className="form__note">No prices to guess, no obligation. We reply by email.</p>
              </div>
              {status === 'error' && (
                <p className="form__error" role="alert">
                  That didn’t go through. Try again, or email us at <a href={`mailto:${STUDIO.email}`}>{STUDIO.email}</a>.
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
