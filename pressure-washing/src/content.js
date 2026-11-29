import { MEDIA } from './config'

export const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'How it works', href: '#process' },
  { label: 'Plans', href: '#plans' },
  { label: 'Seasons', href: '#season' },
  { label: 'Coverage', href: '#coverage' },
  { label: 'FAQ', href: '#faq' },
]

export const CITIES = [
  'Vancouver',
  'Richmond',
  'Burnaby',
  'New Westminster',
  'North Vancouver',
  'West Vancouver',
  'Coquitlam',
  'Port Coquitlam',
  'Port Moody',
  'Surrey',
  'White Rock',
  'Delta',
  'Langley',
  'Maple Ridge',
]

export const SURFACES = [
  'House siding & trim',
  'Roof moss & streaks',
  'Driveway, patio & walkways',
  'Deck or fence',
  'Gutters & windows',
  'Parkade or commercial flatwork',
  'Several surfaces',
]

export const PROPERTY_TYPES = [
  'Detached house',
  'Townhouse / strata complex',
  'Condo or apartment building',
  'Commercial / retail',
  'Industrial / warehouse',
  'Other',
]

export const PROOF = [
  { value: '< 500 PSI', label: 'Soft wash on siding and roofs' },
  { value: '4,000 PSI', label: 'Hot-water power on concrete' },
  { value: 'Drains covered', label: 'Wash water kept out of storm drains' },
  { value: 'Before / after', label: 'Photo report on every job' },
]

export const INTRO = {
  statement:
    'Moss on the roof, green film on the north wall, black streaks under the gutters, tire marks across the parkade. Eight months of rain will do that. We pick the method to suit the material, so every surface comes back clean without being etched, stripped or flooded.',
  points: [
    {
      title: 'Soft where it matters',
      body: 'Siding, stucco and roofing get a low-pressure soft wash: a cleaning solution does the work, then a gentle rinse carries it away. No gouged boards, no lifted granules, no water driven behind the cladding.',
    },
    {
      title: 'Power where it pays',
      body: 'Concrete, pavers and parkade decks can take it. Rotary surface cleaners and hot water lift oil, gum and ground-in grime evenly, without the zebra stripes a bare wand leaves behind.',
    },
    {
      title: 'Water with somewhere to go',
      body: 'Catch basins are covered before we start, plants are pre-soaked, and dirty wash water is recovered or sent where the municipality allows. Nothing heads to the creek.',
    },
  ],
}

/*
 * The services sequence doubles as the signature interaction: as each one scrolls past, a clean
 * pass sweeps across the footage and the readout shows the pressure and method used on that surface.
 * `grime` picks the overlay texture: film (soil, tire and oil film), streaks (runoff), growth (moss, algae).
 */
export const SERVICES = [
  {
    id: 'house',
    name: 'House & building wash',
    method: 'Soft wash',
    pressure: '< 500',
    unit: 'PSI at the wall',
    detail: 'Cleaning solution, dwell, low rinse',
    body: 'Vinyl, fibre cement, stucco and painted cedar are cleaned with a mild solution that breaks down algae and mildew, then rinsed at low pressure, top to bottom. Windows, lights and vents are protected first.',
    media: MEDIA.siding,
    grime: 'streaks',
  },
  {
    id: 'roof',
    name: 'Roof moss & streak removal',
    method: 'Soft wash, no wand',
    pressure: 'Low',
    unit: 'garden-hose rinse',
    detail: 'Moss cleared by hand, treated, rinsed',
    body: 'Thick moss is lifted off by hand with soft tools, then the roof is treated to kill the roots and the black algae streaks. Shingle makers warn against pressure washing asphalt roofs, so we never point a wand at one.',
    media: MEDIA.roof,
    grime: 'growth',
  },
  {
    id: 'concrete',
    name: 'Driveways, patios & walkways',
    method: 'Rotary surface cleaner',
    pressure: '3,500',
    unit: 'PSI through a surface cleaner',
    detail: 'Hot water on oil and gum',
    body: 'Spinning surface cleaners give concrete and pavers one even finish with no wand marks. Oil spots get a degreaser and hot water, and paver joints can be re-sanded and sealed once they dry.',
    media: MEDIA.concrete,
    grime: 'film',
  },
  {
    id: 'deck',
    name: 'Decks & fences',
    method: 'Low pressure + brightener',
    pressure: '800',
    unit: 'PSI, with the grain',
    detail: 'Wood cleaner, then a pH brightener',
    body: 'Cedar and pressure-treated wood are softened with a wood cleaner and rinsed with the grain at low pressure, so the fibres don’t fuzz. A brightener restores the colour and leaves the wood ready for stain.',
    media: MEDIA.deck,
    grime: 'growth',
  },
  {
    id: 'gutters',
    name: 'Gutters & windows',
    method: 'Hand clear-out + pure water',
    pressure: 'Pure',
    unit: 'filtered-water rinse',
    detail: 'Downspouts flushed, spot-free rinse',
    body: 'Gutters are scooped out by hand and downspouts flushed until they run free. Outside glass and frames are washed with a water-fed pole and filtered pure water, which dries without spots.',
    media: MEDIA.gutters,
    grime: 'streaks',
  },
  {
    id: 'parkade',
    name: 'Parkades & commercial flatwork',
    method: 'Hot water + recovery',
    pressure: '4,000',
    unit: 'PSI, hot water',
    detail: 'Degreaser on oil, wash water recovered',
    body: 'Parkade decks, ramps, loading bays and storefront sidewalks are washed level by level, after hours if needed. Oily water is captured and recovered, never pushed into the nearest catch basin.',
    media: MEDIA.parkade,
    grime: 'film',
  },
]

export const PROCESS = [
  {
    title: 'Photos or a walk-around',
    body: 'Send a few photos and the rough square footage, or we’ll come out and measure. Most homes can be quoted from photos alone.',
  },
  {
    title: 'A fixed, written quote',
    body: 'Priced by surface, square footage and access, with the method for each surface spelled out. The number doesn’t move on the day.',
  },
  {
    title: 'Prep & protect',
    body: 'Plants pre-soaked, outlets and lights covered, catch basins sealed. Strata residents get a notice with dates and what to move.',
  },
  {
    title: 'Wash & recover',
    body: 'The right pressure for each surface, top to bottom, with wash water recovered or directed where your municipality permits.',
  },
  {
    title: 'Walkthrough & report',
    body: 'We walk the property with you, touch up anything missed on the spot, and send before-and-after photos the same day.',
  },
]

export const PLANS = [
  {
    id: 'one-time',
    name: 'One-time clean',
    tagline: 'One visit, one fixed price.',
    summary: 'For a sale, a move, or the year the moss finally won. Priced per surface, with prep, protection and the walkthrough included.',
    features: [
      'Fixed quote by surface and square footage',
      'Method listed for every surface',
      'Plant, fixture and drain protection included',
      'Same-day before-and-after photos',
    ],
    cta: 'Quote a one-time clean',
  },
  {
    id: 'care',
    name: 'Twice-a-year care',
    tagline: 'Spring wash. Fall moss and gutters.',
    summary: 'Two scheduled visits keep growth from ever getting established, which is cheaper and gentler than stripping a neglected surface.',
    features: [
      'Spring: house wash and flatwork',
      'Fall: roof moss treatment and gutter clear-out',
      'Both visits priced and booked up front',
      'Your dates held before the seasonal rush',
    ],
    cta: 'Quote twice-a-year care',
    featured: true,
    badge: 'Least moss, least effort',
  },
  {
    id: 'program',
    name: 'Strata & commercial program',
    tagline: 'Buildings and parkades on a schedule.',
    summary: 'A cleaning cycle for every building, walkway and parkade level, planned around residents, tenants and opening hours.',
    features: [
      'Annual plan for each building and parkade',
      'Resident and tenant notices drafted for you',
      'Evening, weekend and level-by-level work',
      'One invoice and a photo record for council',
    ],
    cta: 'Plan a program',
  },
]

export const STANDARDS = [
  {
    title: 'Method before muscle',
    body: 'Every surface on your quote has its method written beside it: soft wash, surface cleaner, hot water or hand clearing. More pressure is never the default.',
  },
  {
    title: 'Storm drains stay clean',
    body: 'Storm drains run straight to creeks and the Fraser. Basins are covered, solutions are biodegradable where possible, and oily water is recovered.',
  },
  {
    title: 'Paperwork for council',
    body: 'Scope, schedule, resident notice and the photo report arrive in one email thread, ready to forward to owners or the strata council.',
  },
  {
    title: 'Safe at height',
    body: 'Roofs and upper storeys are worked from proper anchors, ladders and lifts under WorkSafeBC fall-protection rules, never from a guess.',
  },
]

/*
 * West Coast growth calendar. `growth` is how hard moss, algae and mildew are pushing that month (0–3),
 * based on Metro Vancouver's wet, mild October–April season. `book` is what we'd schedule then.
 */
export const SEASON = [
  { m: 'Jan', name: 'January', growth: 3, note: 'Moss is soaking up every rainy day. Walkways turn slick with algae film.', book: 'Walkway and stair treatment for slip safety; quotes for spring.' },
  { m: 'Feb', name: 'February', growth: 3, note: 'Peak green. Roof moss is actively growing, which is when treatment works best.', book: 'Roof moss treatment in the first dry spell.' },
  { m: 'Mar', name: 'March', growth: 3, note: 'Still wet, a little brighter. North walls show the winter’s algae.', book: 'Roof moss treatment; early house washes.' },
  { m: 'Apr', name: 'April', growth: 2, note: 'Showers ease. Pollen starts to stick to damp siding.', book: 'House and siding soft washes; driveway and patio cleaning.' },
  { m: 'May', name: 'May', growth: 1, note: 'Longer dry stretches. Surfaces finally stay dry overnight.', book: 'Deck and fence cleaning ahead of staining; concrete sealing.' },
  { m: 'Jun', name: 'June', growth: 1, note: 'Dry and warm. Growth slows almost to a stop.', book: 'Deck brightening and staining; paver re-sanding and sealing.' },
  { m: 'Jul', name: 'July', growth: 0, note: 'The driest month. Moss goes dormant and turns brown.', book: 'Sealing work and parkade washes; water-restriction rules checked first.' },
  { m: 'Aug', name: 'August', growth: 0, note: 'Dust, pollen and wildfire smoke settle on everything.', book: 'Siding rinses and window washing; parkade cleaning.' },
  { m: 'Sep', name: 'September', growth: 1, note: 'First rains wake the moss up again.', book: 'Book fall roof and gutter visits before the calendar fills.' },
  { m: 'Oct', name: 'October', growth: 2, note: 'Leaves drop into gutters while the rain returns in earnest.', book: 'Roof moss treatment; first gutter clear-out.' },
  { m: 'Nov', name: 'November', growth: 3, note: 'Atmospheric rivers. Overflowing gutters stain siding and soak fascia.', book: 'Gutter clear-out after leaf fall; moss treatment between storms.' },
  { m: 'Dec', name: 'December', growth: 3, note: 'Short, wet days. Algae makes steps and ramps dangerously slick.', book: 'Walkway and ramp treatments; parkade washes indoors.' },
]

// SAMPLE TESTIMONIALS: placeholders written for this demo build.
// Replace every entry with real, attributable client reviews before launch.
export const TESTIMONIALS = [
  {
    quote:
      'They hand-cleared the moss and treated the roof instead of blasting it. Two winters later it’s still clean, and the gutters aren’t full of granules.',
    name: 'Grace W.',
    role: 'Homeowner, North Vancouver',
  },
  {
    quote:
      'Sixty-two townhouses, three days, and not one complaint from residents. The notices went out a week ahead and the photo report went straight to council.',
    name: 'Tom B.',
    role: 'Strata manager, Burnaby',
  },
  {
    quote:
      'Our parkade ramp had years of oil on it. They worked level by level overnight, recovered the water, and we opened at 7 a.m. as usual.',
    name: 'Nadia F.',
    role: 'Property manager, Richmond',
  },
  {
    quote:
      'The quote listed every surface and how it would be cleaned. The cedar siding came back without a single fuzzed board.',
    name: 'Ken O.',
    role: 'Homeowner, Langley',
  },
  {
    quote:
      'We moved our storefronts onto the twice-a-year program. Sidewalks are clean before the spring rush, and I don’t have to remember to call.',
    name: 'Leah M.',
    role: 'Retail operations, Surrey',
  },
]

export const FAQS = [
  {
    q: 'Will pressure washing damage my siding or roof?',
    a: 'High pressure can, which is why we don’t use it there. Siding, stucco and roofs get a low-pressure soft wash where the cleaning solution does the work. High pressure is reserved for concrete, pavers and other hard flatwork that can take it.',
  },
  {
    q: 'What is the difference between soft washing and pressure washing?',
    a: 'Soft washing applies a cleaning solution, lets it dwell, and rinses at well under 500 PSI. Pressure washing uses force, often 3,000 PSI or more with hot water, to lift grime from hard surfaces. Most properties need both, on different surfaces.',
  },
  {
    q: 'How much does it cost?',
    a: 'Every quote is fixed and written. It is priced by surface, square footage, height and access, and lists the method for each surface. Most homes can be quoted from a few photos, and the estimate is free.',
  },
  {
    q: 'When is the best time to treat roof moss?',
    a: 'Fall and late winter into early spring, when moss is actively growing and we can find a dry window of a day or two after treatment. Summer is better for decks, sealing and flatwork.',
  },
  {
    q: 'Where does the wash water go?',
    a: 'Not into the storm drains, which lead straight to local creeks. We cover catch basins, recover oily or chemical wash water, and direct the rest where your municipality allows, such as landscaping or the sanitary sewer.',
  },
  {
    q: 'Do you need our water or power, or need us home?',
    a: 'We usually connect to an outside tap, and our machines run on their own engines. You don’t need to be home as long as we can reach the surfaces and the tap. Windows should be closed.',
  },
  {
    q: 'How do I get a quote?',
    a: 'Fill in the quote form on this page or call 604-123-7669. Photos help: reply to our confirmation email with a few and we can often quote without a site visit.',
  },
]
