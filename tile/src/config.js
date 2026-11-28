// Business details live here so they can be changed in one place.
export const SITE_URL = 'https://toptierwebsites.ca/tile/'

export const BUSINESS = {
  name: 'Tile & Stone Company',
  shortName: 'Tile & Stone Co.',
  phoneDisplay: '604-123-7669',
  phoneHref: 'tel:+16041237669',
  // PLACEHOLDER: replace with the real inbox before launch.
  email: 'hello@tilecompany.ca',
  address: {
    street: '3211 Grant McConachie Way',
    city: 'Richmond',
    region: 'BC',
    postal: 'V7B 0A4',
    country: 'Canada',
  },
  hours: 'Mon–Fri 7:30 a.m.–5:30 p.m. · Sat by appointment',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=3211+Grant+McConachie+Way+Richmond+BC+V7B+0A4',
}

// Self-hosted stock footage in /public/media. Sources and licences are listed in public/media/CREDITS.md.
const BASE = import.meta.env.BASE_URL
const clip = (name) => ({ src: `${BASE}media/${name}.mp4`, poster: `${BASE}media/${name}.jpg` })
export const MEDIA = {
  hero: clip('hero'),
  shower: clip('shower'),
  bath: clip('bath'),
  backsplash: clip('backsplash'),
  porcelain: clip('porcelain'),
  travertine: clip('travertine'),
  setting: clip('setting'),
  marble: clip('marble'),
}
