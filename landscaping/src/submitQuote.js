/**
 * Quote form submission.
 *
 * Not connected to anything yet. To go live, replace the body of this
 * function with a call to your email provider or form backend, e.g.:
 *
 *   // Formspree / Basin / Getform style endpoint
 *   const res = await fetch('https://formspree.io/f/XXXXXXX', {
 *     method: 'POST',
 *     headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
 *     body: JSON.stringify(data),
 *   })
 *   if (!res.ok) throw new Error('Request failed')
 *
 *   // or EmailJS: emailjs.send(SERVICE_ID, TEMPLATE_ID, data, PUBLIC_KEY)
 *
 * Photo uploads aren't collected by this form; the success message asks the visitor
 * to reply to the confirmation email with photos. Add a file field here if your
 * provider supports attachments (Formspree and Basin both do on paid plans).
 *
 * Throwing an error shows the form's error state; resolving shows success.
 */
export async function submitQuote(data) {
  // Simulated network latency so the loading state can be seen.
  await new Promise((r) => setTimeout(r, 1100))
  if (import.meta.env.DEV) console.info('[quote form] submission (not sent anywhere yet):', data)
  return { ok: true }
}
