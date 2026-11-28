import { MEDIA } from './config'

export const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Strata', href: '#strata' },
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
  'Delta',
  'Langley',
  'White Rock',
]

export const PROPERTY_TYPES = [
  'Detached house',
  'Townhouse or duplex',
  'Condo or apartment suite',
  'Strata building (common property)',
  'Rental building',
  'Retail, office or restaurant',
  'Industrial or warehouse',
]

export const PROJECT_TYPES = [
  'Panel or service upgrade',
  'EV charger',
  'Lighting',
  'Rewiring or renovation',
  'Troubleshooting or repair',
  'Strata or commercial service',
  'Electrical planning report',
]

export const PROOF = [
  { value: 'Permit', label: 'Pulled by us on every regulated job' },
  { value: 'Fixed', label: 'Written, itemized quote before work starts' },
  { value: 'Inspected', label: 'Rough-in and final inspections booked' },
  { value: '24/7', label: 'Emergency line for service-agreement buildings' },
]

export const INTRO = {
  statement:
    'Most of the electrical work in your home or building disappears behind drywall the week it’s finished. That’s why we treat the part you can’t see as the product: circuits sized from a real load calculation, a permit on file, an inspector’s sign-off before the walls close, and a record you can find again in ten years.',
  points: [
    {
      title: 'Load first, quote second',
      body: 'Before we price a panel, a charger or a heat pump circuit, we open the panel and work out what your service can actually carry. You hear the numbers before you hear a price.',
    },
    {
      title: 'Occupied homes and buildings',
      body: 'Outages are booked ahead and posted for residents. Floors get covered, dust gets contained, and the site is cleaned up before the crew leaves each day.',
    },
    {
      title: 'A closeout you can file',
      body: 'Every job ends with a typed panel directory, before-and-after photos and the closed permit, sent to the owner, council or manager who needs them.',
    },
  ],
}

export const SERVICES = [
  {
    id: 'panel',
    name: 'Panel & service upgrades',
    spec: '200 A',
    specLabel: 'The usual destination for a 60 or 100 amp house service',
    body: 'Full panel replacements, service upgrades and subpanels, with surge protection added while the cover is off. We arrange the BC Hydro disconnect and reconnect so the power is off for hours, not days.',
    media: MEDIA.panel,
  },
  {
    id: 'ev',
    name: 'EV charger installation',
    spec: '48 A',
    specLabel: 'Level 2 charger output on a dedicated 60 A circuit',
    body: 'Garage, carport or driveway chargers for houses, and shared or energy-managed charging for strata parkades. We confirm the load can take it before we recommend hardware.',
    media: MEDIA.ev,
  },
  {
    id: 'lighting',
    name: 'Lighting design & install',
    spec: '2700 K',
    specLabel: 'Warm, dimmable LED is where most living spaces start',
    body: 'Pot lights, pendants, under-cabinet runs, exterior and landscape lighting, plus dimmers and controls. We lay out the fixtures with you first, so the light lands where you actually need it.',
    media: MEDIA.lighting,
  },
  {
    id: 'rewire',
    name: 'Rewiring & renovations',
    spec: 'Pre-1950',
    specLabel: 'The era when knob-and-tube wiring was standard',
    body: 'Knob-and-tube and aluminum branch wiring replaced, kitchens and bathrooms brought up to code, and legal secondary suites wired from rough-in to final. Ideal before an insurer renewal or a sale.',
    media: MEDIA.rewire,
  },
  {
    id: 'commercial',
    name: 'Strata & commercial service',
    spec: '24/7',
    specLabel: 'Emergency response for buildings on a service agreement',
    body: 'Common-area and parkade lighting, tenant improvements, infrared scans of switchgear and panels, and the scheduled maintenance that keeps a building’s electrical room off the next council agenda.',
    media: MEDIA.commercial,
  },
]

/* The signature sequence: one panel, five stages. `stage` drives the panel illustration. */
export const PROCESS = [
  {
    title: 'Walkthrough & load calculation',
    short: 'Load calculated',
    body: 'We open the panel, note what’s already on it, and calculate demand for what you want to add. If the service can’t carry it, you’ll know before you spend anything.',
  },
  {
    title: 'Permit filed',
    short: 'Permit filed',
    body: 'We take out the electrical permit with Technical Safety BC, or with the city where it issues its own (Vancouver, Burnaby, Surrey, North Vancouver and West Vancouver do).',
  },
  {
    title: 'Rough-in inspected',
    short: 'Rough-in inspected',
    body: 'New circuits are run and the rough-in is inspected before any wall or ceiling is closed. You don’t have to book or attend it; we do.',
  },
  {
    title: 'Final inspection',
    short: 'Final passed',
    body: 'Devices go in, the panel is finished, and the final inspection is booked. On service upgrades we coordinate the BC Hydro reconnection for the same window.',
  },
  {
    title: 'Energized & documented',
    short: 'Energized',
    body: 'Power goes back on, every breaker is labelled in a typed directory, and you receive photos, the closed permit and the warranty terms in writing.',
  },
]

export const PLANS = [
  {
    id: 'fixed',
    name: 'Fixed-price project',
    tagline: 'One written number, agreed before we start.',
    summary:
      'For upgrades, chargers, lighting, rewiring and renovations. After a free on-site assessment you get an itemized quote, with permit fees shown on their own line.',
    features: [
      'Free on-site assessment and load calculation',
      'Itemized quote with materials, labour and permit fees',
      'Price holds unless you approve a written change',
      'Workmanship warranty in writing at closeout',
    ],
    cta: 'Quote my project',
  },
  {
    id: 'agreement',
    name: 'Building service agreement',
    tagline: 'One annual rate for the whole building.',
    summary:
      'For strata corporations, rental buildings and commercial properties. Planned maintenance, priority response and the yearly paperwork, budgeted once.',
    features: [
      'Annual infrared scan of switchgear and panels',
      'Common-area, parkade and emergency lighting checks',
      'Operating permit renewals handled, where required',
      '24/7 emergency line with priority dispatch',
    ],
    cta: 'Talk about an agreement',
    featured: true,
  },
]

export const STANDARDS = [
  {
    title: 'Permitted, not improvised',
    body: 'Regulated work goes on a permit, every time. It protects your insurance, your resale and the next electrician who opens the panel.',
  },
  {
    title: 'Quotes that hold',
    body: 'Itemized and written. If something behind the wall changes the job, you see a written change before anyone spends a dollar of it.',
  },
  {
    title: 'Respect for occupied spaces',
    body: 'Booked outages, posted notices for residents, covered floors, and a site swept clean before the van leaves.',
  },
  {
    title: 'Paperwork on hand',
    body: 'Panel directories, photos and closed permits are kept on file, so your council, insurer or buyer can get them with one email.',
  },
]

export const STRATA = {
  deadline: 'Dec 31, 2026',
  body: 'BC now requires strata corporations with five or more lots to get an electrical planning report. In Metro Vancouver, the Fraser Valley and the Capital Regional District the deadline is December 31, 2026; elsewhere in the province it is December 31, 2028.',
  points: [
    'Measured capacity of your building’s electrical service today',
    'Projected demand from EV charging, heat pumps and in-suite upgrades',
    'Options ranked by cost, from energy-managed charging to a service upgrade',
    'A plain-language summary your council can take to the AGM',
  ],
  note: 'The report must be prepared by a qualified professional under the regulation. Once it is on file, owners’ EV charging requests follow the approval process set out in the Strata Property Act.',
}

// SAMPLE TESTIMONIALS: placeholders written for this demo build.
// Replace every entry with real, attributable client reviews before launch.
export const TESTIMONIALS = [
  {
    quote:
      'Our insurer gave us sixty days to deal with the knob-and-tube. They had the permit filed that week and the walls patched before the deadline.',
    name: 'Sarah W.',
    role: 'Homeowner, East Vancouver',
  },
  {
    quote:
      'They did the load calculation first and told us we didn’t need a service upgrade for the charger. That honesty saved us thousands.',
    name: 'Kevin T.',
    role: 'Homeowner, Richmond',
  },
  {
    quote:
      'Sixty-two units and not one complaint about the shutdown. The notices went up a week ahead and the power was back before lunch.',
    name: 'Angela M.',
    role: 'Strata manager, Burnaby',
  },
  {
    quote:
      'Our council finally understands our electrical room. The planning report was clear enough to vote on at the AGM.',
    name: 'Raj P.',
    role: 'Council treasurer, Surrey',
  },
  {
    quote:
      'Three tenant improvements on one property this year, each closed on schedule with the permit paperwork in my inbox.',
    name: 'Michelle D.',
    role: 'Commercial property manager',
  },
]

export const FAQS = [
  {
    q: 'Does my job need an electrical permit?',
    a: 'Most likely. In BC, installing, altering or extending wiring is regulated work and needs a permit unless it is specifically exempt. Even swapping a light fixture is covered. We take out the permit for every regulated job we do.',
  },
  {
    q: 'Who books the inspections?',
    a: 'We do. Depending on the job, there is a rough-in inspection before walls are closed and a final inspection at the end. You don’t need to be home for them unless you want to be.',
  },
  {
    q: 'Can my panel handle an EV charger or a heat pump?',
    a: 'Often, yes. We calculate your existing load before recommending anything. Many homes can add a charger without a service upgrade, and strata buildings can often use energy-managed charging to share existing capacity.',
  },
  {
    q: 'How does pricing work?',
    a: 'Projects get a free on-site assessment and a written, itemized fixed quote, with permit fees on their own line. Buildings can choose a service agreement: one annual rate covering planned maintenance and priority response.',
  },
  {
    q: 'Our strata needs an electrical planning report. Can you help?',
    a: 'Yes. Strata corporations with five or more lots need one, and the deadline in Metro Vancouver, the Fraser Valley and the CRD is December 31, 2026. We measure your building’s capacity and lay out options for EV charging and heat pumps.',
  },
  {
    q: 'Do you replace knob-and-tube and aluminum wiring?',
    a: 'Yes. We replace knob-and-tube and aluminum branch circuits with modern copper wiring, under permit, opening and patching as little wall as the job allows.',
  },
  {
    q: 'Which areas do you cover?',
    a: 'Vancouver, Richmond, Burnaby, New Westminster, North and West Vancouver, Coquitlam, Port Coquitlam, Port Moody, Surrey, Delta, Langley and White Rock.',
  },
]
