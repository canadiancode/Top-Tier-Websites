// Business details live here so they can be changed in one place.
export const SITE_URL = 'https://toptierwebsites.ca/snow/'

export const BUSINESS = {
  name: 'Snow Removal Company',
  shortName: 'Snow Removal Co.',
  phoneDisplay: '604-123-7669',
  phoneHref: 'tel:+16041237669',
  // PLACEHOLDER: replace with the real inbox before launch.
  email: 'hello@snowremovalcompany.ca',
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
export const MEDIA = {
  hero: { src: `${BASE}media/hero.mp4`, poster: `${BASE}media/hero.jpg` },
  atv: { src: `${BASE}media/atv.mp4`, poster: `${BASE}media/atv.jpg` },
  plow: { src: `${BASE}media/plow.mp4`, poster: `${BASE}media/plow.jpg` },
  blower: { src: `${BASE}media/blower.mp4`, poster: `${BASE}media/blower.jpg` },
  shovel: { src: `${BASE}media/shovel.mp4`, poster: `${BASE}media/shovel.jpg` },
  lot: { src: `${BASE}media/cars.mp4`, poster: `${BASE}media/cars.jpg` },
  seawall: { src: `${BASE}media/street.mp4`, poster: `${BASE}media/street.jpg` },
  lamp: { src: `${BASE}media/snowfall.mp4`, poster: `${BASE}media/snowfall.jpg` },
  salt: { src: `${BASE}media/salt.mp4`, poster: `${BASE}media/salt.jpg` },
}
