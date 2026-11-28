// Business details live here so they can be changed in one place.
export const SITE_URL = 'https://toptierwebsites.ca/roofing/'

export const BUSINESS = {
  name: 'Roofing & Siding Company',
  shortName: 'Roofing & Siding Co.',
  phoneDisplay: '604-123-7669',
  phoneHref: 'tel:+16041237669',
  // PLACEHOLDER: replace with the real inbox before launch.
  email: 'hello@roofingcompany.ca',
  // PLACEHOLDER office hours: confirm before launch.
  hours: 'Office Mon–Sat, 7 a.m. to 6 p.m.',
  address: {
    street: '3211 Grant McConachie Way',
    city: 'Richmond',
    region: 'BC',
    postal: 'V7B 0A4',
    country: 'Canada',
  },
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=3211+Grant+McConachie+Way+Richmond+BC+V7B+0A4',
}

// Self-hosted stock footage in /public/media. Sources and licences are listed in public/media/CREDITS.md.
const BASE = import.meta.env.BASE_URL
const clip = (name) => ({ src: `${BASE}media/${name}.mp4`, poster: `${BASE}media/${name}.jpg` })
export const MEDIA = {
  hero: clip('hero'),
  replace: clip('replace'),
  repair: clip('repair'),
  flat: clip('flat'),
  siding: clip('siding'),
  soffit: clip('soffit'),
  deck: clip('deck'),
  crew: clip('crew'),
  build: clip('build'),
}
