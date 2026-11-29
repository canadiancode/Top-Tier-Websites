/**
 * Quote form submission.
 *
 * Not connected to anything yet. To go live, replace the body of this
 * function with a call to an email provider or form backend.
 *
 * Formspree (or Basin / Getform, same shape): create a form, copy its endpoint, then
 *
 *   const res = await fetch('https://formspree.io/f/XXXXXXX', {
 *     method: 'POST',
 *     headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
 *     body: JSON.stringify(data),
 *   })
 *   if (!res.ok) throw new Error('Request failed')
 *
 * EmailJS: `npm i @emailjs/browser`, then
 *
 *   import emailjs from '@emailjs/browser'
 *   await emailjs.send(SERVICE_ID, TEMPLATE_ID, { ...data, scope: data.scope.join(', ') }, { publicKey: PUBLIC_KEY })
 *
 * `data` holds: firstName, lastName, email, phone, address, city, propertyType, projectType,
 * size, timeline, plan, level, built, scope (array), heard, message, submittedAt.
 * Throwing an error shows the form's error state; resolving shows success.
 */
export async function submitQuote(data) {
  // Simulated network latency so the loading state can be seen.
  await new Promise((r) => setTimeout(r, 1100))
  if (import.meta.env.DEV) console.info('[quote form] submission (not sent anywhere yet):', data)
  return { ok: true }
}
