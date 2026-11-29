import { MEDIA } from './config'

export const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'The dig', href: '#dig' },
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

export const PROJECT_TYPES = [
  'Basement or foundation dig',
  'Site prep or land clearing',
  'Water, sewer or storm service',
  'Perimeter drain tile or drainage',
  'Demolition or concrete removal',
  'Backfill and grading',
  'Something else',
]

export const PROPERTY_TYPES = [
  'Single-family home',
  'Laneway or coach house',
  'Townhouse or strata complex',
  'Commercial or industrial lot',
  'Acreage or rural lot',
  'Other',
]

export const TRIGGERS = [
  { value: '3 days', label: 'BC 1 Call locates filed before we dig' },
  { value: '1.2 m', label: 'Past this depth, walls get sloped, benched or shored' },
  { value: 'Fixed', label: 'Written scope and price before we start' },
  { value: 'Ticketed', label: 'Every load of soil traced to where it went' },
]

export const INTRO = {
  statement:
    'Under every lot there’s a gas line someone forgot, a clay layer that holds water, and a neighbour’s footing closer than the drawings say. We find those things before the bucket does. Then we dig to the inch, keep the site tidy, and leave ground you can build on.',
  points: [
    {
      title: 'Machines sized to the lot',
      body: 'Mini excavators for side yards and backyards with no lane, mid-size machines for full basements, and skid steers, compactors and tandem trucks to move the material out.',
    },
    {
      title: 'Locates, permits and paperwork first',
      body: 'Utility locates, tree protection, soil permits and street-use bookings are lined up before mobilization, so the crew never stands around waiting on a sign-off.',
    },
    {
      title: 'One crew from first cut to final grade',
      body: 'The same team digs, installs drainage, backfills in compacted lifts and grades, so nothing falls between two contractors.',
    },
  ],
}

export const SERVICES = [
  {
    id: 'site-prep',
    name: 'Site prep & clearing',
    depth: '0.3 m',
    depthLabel: 'Typical strip: the topsoil layer',
    body: 'We clear and grub the lot, strip and stockpile topsoil for reuse, cut a gravel construction entrance and rough-grade the pad. Silt fencing and catch-basin protection go in on day one.',
    media: MEDIA.clearing,
  },
  {
    id: 'basements',
    name: 'Basements & foundations',
    depth: '2.4–3 m',
    depthLabel: 'A full-height basement, to the underside of the footing',
    body: 'Bulk digs for new homes, laneway houses and additions. We cut to the surveyor’s stakes, protect neighbouring footings and trees, and work to the engineer’s shoring or benching plan wherever it applies.',
    media: MEDIA.basement,
  },
  {
    id: 'services',
    name: 'Trenching & service lines',
    depth: '1–1.8 m',
    depthLabel: 'Water, sewer and storm, from property line to the house',
    body: 'New and replacement water, sanitary and storm services, plus conduit trenches for power and communications. We coordinate the city tie-in, bed the pipe properly and leave the trench ready for inspection.',
    media: MEDIA.trench,
  },
  {
    id: 'drainage',
    name: 'Drainage & drain tile',
    depth: 'Footing',
    depthLabel: 'Perimeter drains sit at the base of the foundation',
    body: 'Replacement perimeter drain tile on older homes, French drains, sumps and rock pits, with the yard regraded so water runs away from the house instead of toward it.',
    media: MEDIA.grading,
  },
  {
    id: 'demolition',
    name: 'Demolition & haul-away',
    depth: 'Slab out',
    depthLabel: 'Structures, slabs and footings removed down to native soil',
    body: 'Garages, sheds, decks, slabs, old driveways and footings. Concrete and asphalt are broken with a hydraulic hammer, sorted, and hauled to recycling, with disposal tickets for your records.',
    media: MEDIA.demo,
  },
]

export const PROCESS = [
  {
    title: 'Site visit',
    body: 'We walk the lot with you: access width, overhead lines, trees, neighbouring footings, where the trucks can stand. Photos and measurements go into the quote.',
  },
  {
    title: 'Written scope',
    body: 'A fixed-scope quote lists depth, volumes, export, backfill and grading line by line. You know what’s included before anything is booked.',
  },
  {
    title: 'Locates & permits',
    body: 'We file the BC 1 Call request, bring in a private locator for lines on your side of the property line, and book soil, tree and street-use permits where needed.',
  },
  {
    title: 'Dig days',
    body: 'Spoil is kept back from the edge, walls are made safe as the cut gets deeper, and the street is swept at the end of every day.',
  },
  {
    title: 'Backfill & handover',
    body: 'Backfill goes back in compacted lifts, the site is graded to plan, and you get the dig report with load tickets and photos.',
  },
]

export const PLANS = [
  {
    id: 'fixed',
    name: 'Fixed-scope quote',
    tagline: 'One number for the whole dig.',
    summary:
      'For basements, site prep, service lines and drainage. We measure on site, write the scope line by line, and that price holds unless the ground hides something nobody could see.',
    features: [
      'Free site visit and a written, itemized scope',
      'Locates, permits and street-use bookings included',
      'Soil export and disposal priced by volume, with load tickets',
      'Unforeseen rock, water or buried tanks priced in writing before we continue',
    ],
    cta: 'Ask for a fixed quote',
    featured: true,
  },
  {
    id: 'hourly',
    name: 'Machine & operator',
    tagline: 'For small or open-ended jobs.',
    summary:
      'For a stump, a short trench, a slab or a day of grading, you book a machine and an operator by the hour. It’s billed from a daily time sheet, and once the job takes shape you can switch to a fixed scope.',
    features: [
      'Mini excavator, skid steer or full-size machine with an operator',
      'Half-day minimum, then billed in quarter hours',
      'Trucking and disposal billed per load, tickets attached',
      'Time sheet emailed at the end of each day',
    ],
    cta: 'Book machine time',
  },
]

export const STANDARDS = [
  {
    title: 'Locates before anything moves',
    body: 'Public lines come from BC 1 Call; private lines on your property get a separate locator. Near a marked line, we expose it by hand or with a vacuum truck before any machine digs.',
  },
  {
    title: 'Neighbours protected',
    body: 'Tree protection fencing, shoring or benching beside adjacent footings, and trucks staged so driveways and lanes stay open.',
  },
  {
    title: 'Soil you can trace',
    body: 'Every load leaving the site is ticketed to an approved receiving site. If an inspector or buyer asks, the paper trail is already in your dig report.',
  },
  {
    title: 'Clean at the end of every day',
    body: 'Streets swept, catch basins protected, edges flagged and machines parked off the road. The job looks the same at 6 p.m. as it did at 7 a.m.',
  },
]

/* The signature section: a dig, stage by stage. Depth values drive the scroll-linked cross-section. */
export const DIG_STAGES = [
  {
    id: 'locate',
    title: 'Locate',
    depthLabel: 'Surface',
    body: 'BC 1 Call has the utilities marked in paint and flags: yellow for gas, blue for water, orange for communications. White paint outlines the cut. Nothing digs until every mark is checked.',
  },
  {
    id: 'strip',
    title: 'Strip topsoil',
    depthLabel: 'Topsoil off',
    body: 'The dark organic layer comes off first and is stockpiled on the lot for the landscaper. It can’t carry a footing, but it’s worth keeping.',
  },
  {
    id: 'excavate',
    title: 'Excavate',
    depthLabel: 'Bulk cut',
    body: 'We dig to the surveyor’s grade, checking depth against a laser as we go. Spoil sits at least 1.2 m back from the edge, and any marked line near the cut is exposed by hand first.',
  },
  {
    id: 'protect',
    title: 'Bench & shore',
    depthLabel: 'Walls made safe',
    body: 'Past 1.2 m, nobody steps in until the walls are safe. Open sides are benched back in steps, and beside the neighbour’s footing the engineer’s shoring holds the face.',
  },
  {
    id: 'backfill',
    title: 'Backfill & compact',
    depthLabel: 'Fill level',
    body: 'Once the foundation and drain tile are in and inspected, drain rock and fill go back in 300 mm lifts, each one compacted before the next is placed.',
  },
]

// SAMPLE TESTIMONIALS: placeholders written for this demo build.
// Replace every entry with real, attributable client reviews before launch.
export const TESTIMONIALS = [
  {
    quote:
      'They found a gas service that wasn’t on any drawing, before the machine got near it. That alone paid for choosing them.',
    name: 'Sandeep G.',
    role: 'Custom home builder, Surrey',
  },
  {
    quote:
      'Our laneway house had a four-foot side yard. They walked a mini excavator in, dug the whole thing, and the neighbour’s hedge is still standing.',
    name: 'Claire W.',
    role: 'Homeowner, East Vancouver',
  },
  {
    quote:
      'The quote said what was included line by line. When they hit an old oil tank, we got a written price the same afternoon.',
    name: 'Tom H.',
    role: 'Homeowner, North Vancouver',
  },
  {
    quote:
      'Three buildings, new perimeter drains, and residents never lost access to the parkade. The load tickets went straight into our council binder.',
    name: 'Angela M.',
    role: 'Strata manager, Coquitlam',
  },
  {
    quote:
      'We use them for every site prep now. The pad is graded when they say it will be, and the street is clean when they leave.',
    name: 'Rui F.',
    role: 'Site superintendent, Langley',
  },
]

export const FAQS = [
  {
    q: 'Who requests the BC 1 Call locates?',
    a: 'We do, at least three business days before digging. BC 1 Call only covers lines owned by the utilities, so we also bring in a private locator for lines on your side of the property line, like a feed to a garage or an irrigation main.',
  },
  {
    q: 'Do I need a permit to excavate?',
    a: 'For a new home or addition, the excavation is part of your building permit. Depending on the city, soil removal or deposit, tree protection and street-use permits may also apply. We tell you which ones your project needs and book the ones that sit with us.',
  },
  {
    q: 'How long does a basement dig take?',
    a: 'A typical single-family basement takes three to five working days to dig, depending on access, soil and how quickly trucks can cycle. Backfill happens later, after the foundation and drain tile are inspected, and usually takes one to two days.',
  },
  {
    q: 'What happens if you hit rock, water or an old oil tank?',
    a: 'We stop, show you what we found, and give you a written price for dealing with it before work continues. Nothing unexpected gets added to the bill without your sign-off.',
  },
  {
    q: 'Where does the soil go, and who pays to dump it?',
    a: 'Soil export and disposal are priced into a fixed-scope quote by volume. Every load goes to an approved receiving site and is ticketed, and the tickets come with your dig report.',
  },
  {
    q: 'Can you get a machine into my backyard?',
    a: 'Usually, yes. Our mini excavators fit through side yards about a metre wide, and we lay ground protection mats over lawns and walkways. If there’s no machine access at all, we’ll tell you during the site visit.',
  },
  {
    q: 'Fixed price or hourly: which should I choose?',
    a: 'If the job can be measured, such as a basement, a service line or a drain tile replacement, a fixed-scope quote is better for you. For small or open-ended work, hourly machine time is simpler, and you can switch to fixed once the scope is clear.',
  },
  {
    q: 'Which areas do you work in?',
    a: 'Vancouver, Richmond, Burnaby, New Westminster, North and West Vancouver, Coquitlam, Port Coquitlam, Port Moody, Surrey, White Rock, Delta, Langley and Maple Ridge.',
  },
]
