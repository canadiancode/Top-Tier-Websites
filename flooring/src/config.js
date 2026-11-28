// Business details live here so they can be changed in one place.
export const SITE_URL = 'https://toptierwebsites.ca/flooring/'

export const BUSINESS = {
  name: 'Flooring Company',
  shortName: 'Flooring Co.',
  phoneDisplay: '604-123-7669',
  phoneHref: 'tel:+16041237669',
  // PLACEHOLDER: replace with the real inbox before launch.
  email: 'hello@flooringcompany.ca',
  address: {
    street: '3211 Grant McConachie Way',
    city: 'Richmond',
    region: 'BC',
    postal: 'V7B 0A4',
    country: 'Canada',
  },
  // PLACEHOLDER: confirm showroom hours before launch.
  hours: 'Showroom Mon–Sat, 9 a.m. to 5 p.m.',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=3211+Grant+McConachie+Way+Richmond+BC+V7B+0A4',
}

// Self-hosted stock footage in /public/media. Sources and licences are listed in public/media/CREDITS.md.
const BASE = import.meta.env.BASE_URL
const clip = (name) => ({ src: `${BASE}media/${name}.mp4`, poster: `${BASE}media/${name}.jpg` })
export const MEDIA = {
  hero: clip('hero'),
  hardwood: clip('hardwood'),
  install: clip('install'),
  prep: clip('prep'),
  stairs: clip('stairs'),
  refinish: clip('refinish'),
  measure: { poster: `${BASE}media/measure.jpg` }, // poster frame only, used in the sample install report
  living: clip('living'),
  rail: clip('rail'),
}
