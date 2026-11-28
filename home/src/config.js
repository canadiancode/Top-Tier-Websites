// Studio details live here so they can be changed in one place.
export const SITE_URL = 'https://toptierwebsites.ca/'

export const STUDIO = {
  name: 'Top Tier Websites',
  city: 'Vancouver',
  region: 'BC',
  country: 'Canada',
  // PLACEHOLDER: replace with the real inbox before launch (also in index.html and public/llms.txt).
  email: 'hello@toptierwebsites.ca',
  // PLACEHOLDER: 555 numbers are reserved for fiction. Replace with the real number (also in index.html).
  phoneDisplay: '604-555-0142',
  phoneHref: 'tel:+16045550142',
  // PLACEHOLDER: paste a Cal.com or Calendly link here. Until then "Book a call" opens an email.
  bookingUrl: '',
}

export const bookingHref = () =>
  STUDIO.bookingUrl ||
  `mailto:${STUDIO.email}?subject=${encodeURIComponent('Book a call with Top Tier Websites')}&body=${encodeURIComponent(
    'Hi Nick and Kevin,\n\nI would like to book a call. A few times that work for me:\n\n- \n- \n\nMy business: \nMy website (if any): \n',
  )}`

const BASE = import.meta.env.BASE_URL
export const MEDIA = {
  heroVideo: `${BASE}media/work-snow.mp4`,
  heroPoster: `${BASE}media/work-snow.jpg`,
  kevin: `${BASE}media/kevin.jpg`,
  kevinSm: `${BASE}media/kevin-sm.jpg`,
  nick: `${BASE}media/nick.jpg`,
}
