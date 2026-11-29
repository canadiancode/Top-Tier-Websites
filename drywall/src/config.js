// Business details live here so they can be changed in one place.
export const SITE_URL = 'https://toptierwebsites.ca/drywall/'

export const BUSINESS = {
  name: 'Drywall & Mudding Company',
  shortName: 'Drywall & Mudding Co.',
  phoneDisplay: '604-123-7669',
  phoneHref: 'tel:+16041237669',
  // PLACEHOLDER: replace with the real inbox before launch.
  email: 'hello@drywallcompany.ca',
  address: {
    street: '3211 Grant McConachie Way',
    city: 'Richmond',
    region: 'BC',
    postal: 'V7B 0A4',
    country: 'Canada',
  },
  // ASSUMPTION: office hours; confirm with the owner.
  hours: 'Mon–Fri 7:30 a.m. – 5 p.m., Saturday walkthroughs by appointment',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=3211+Grant+McConachie+Way+Richmond+BC+V7B+0A4',
}

// Self-hosted stock footage in /public/media. Sources and licences are listed in public/media/CREDITS.md.
const BASE = import.meta.env.BASE_URL
const clip = (name) => ({ src: `${BASE}media/${name}.mp4`, poster: `${BASE}media/${name}.jpg` })
export const MEDIA = {
  hero: clip('hero'),
  hang: clip('hang'),
  tape: clip('tape'),
  skim: clip('skim'),
  light: clip('light'),
  ceiling: clip('ceiling'),
  repair: clip('repair'),
  crew: clip('crew'),
  mix: clip('mix'),
}
