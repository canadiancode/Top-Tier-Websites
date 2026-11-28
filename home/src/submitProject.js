import { STUDIO } from './config'

/**
 * Project brief submission.
 *
 * No form backend is connected yet, so this opens the visitor's email app with the brief
 * already written out to the studio inbox. Nothing is lost: the visitor just presses Send.
 *
 * To send briefs directly instead, replace the body with a call to a form backend, e.g.:
 *
 *   const res = await fetch('https://formspree.io/f/XXXXXXX', {
 *     method: 'POST',
 *     headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
 *     body: JSON.stringify(data),
 *   })
 *   if (!res.ok) throw new Error('Request failed')
 *   return { ok: true, sent: true }
 *
 * Throwing an error shows the form's error state. Return { sent: true } once briefs are delivered
 * server-side; the success message changes to match.
 */
export async function submitProject(data) {
  const lines = [
    `Name: ${data.name}`,
    `Business: ${data.business}`,
    `Email: ${data.email}`,
    data.phone && `Phone: ${data.phone}`,
    data.type && `Type of business: ${data.type}`,
    data.site && `Current website: ${data.site}`,
    data.needs.length > 0 && `Looking for: ${data.needs.join(', ')}`,
  ].filter(Boolean)
  if (data.message) lines.push('', data.message)
  const href = `mailto:${STUDIO.email}?subject=${encodeURIComponent(`Project brief: ${data.business}`)}&body=${encodeURIComponent(lines.join('\n'))}`
  // Browser tests set __TTW_NO_MAILTO so they can check the success state without opening a mail app.
  if (!window.__TTW_NO_MAILTO) window.location.href = href
  return { ok: true, sent: false }
}
