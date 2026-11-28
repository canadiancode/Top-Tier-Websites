import { MEDIA } from './config'

export const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Planner', href: '#planner' },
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

export const FLOOR_TYPES = [
  'Engineered hardwood',
  'Solid hardwood',
  'Laminate',
  'Luxury vinyl plank',
  'Sand & refinish existing',
  'Not sure yet',
]

export const PROPERTY_TYPES = ['House', 'Townhouse', 'Condo / strata unit', 'Commercial space', 'Other']

export const PROOF = [
  { value: 'Free', label: 'In-home measure and samples' },
  { value: '48–72 h', label: 'Acclimation before install' },
  { value: '3/16″', label: 'Max dip over 10 ft, fixed first' },
  { value: '% RH', label: 'Moisture logged on every job' },
]

export const INTRO = {
  statement:
    'A new floor is only as good as the ground it sits on. Before a single board goes down we test for moisture, check the subfloor for flat, and let the material settle into your home’s climate. Then one crew lays it, trims it, and cleans up, so what you walk on stays tight and quiet for years.',
  points: [
    {
      title: 'Supply and install, one team',
      body: 'Choose from engineered and solid hardwood, laminate, and luxury vinyl plank, then have the same people who quoted it put it down.',
    },
    {
      title: 'Prep you can see on paper',
      body: 'Moisture readings, flatness checks, and the levelling we did are written into your install report, not tucked into a line called “misc.”',
    },
    {
      title: 'Condo-ready from the start',
      body: 'We match the underlay to your strata’s sound rules, prepare the approval paperwork, and plan around elevator bookings and quiet hours.',
    },
  ],
}

export const SERVICES = [
  {
    id: 'hardwood',
    name: 'Engineered & solid hardwood',
    spec: '3–7 days',
    specLabel: 'Acclimation in your home before install',
    body: 'Wide-plank engineered oak for condos and slabs, solid hardwood nailed over plywood in houses. Glue-down, nail-down, or floating, chosen for your subfloor rather than for speed.',
    media: MEDIA.hardwood,
  },
  {
    id: 'plank',
    name: 'Laminate & vinyl plank',
    spec: '3/8″',
    specLabel: 'Expansion gap left at every wall',
    body: 'Click-lock laminate and rigid-core vinyl for kitchens, basements, and busy family rooms. Water-resistant, quick to install, and set over the right underlay for the room.',
    media: MEDIA.install,
  },
  {
    id: 'prep',
    name: 'Subfloor prep & levelling',
    spec: '3/16″',
    specLabel: 'Max dip over 10 ft before boards go down',
    body: 'We grind high spots, fill low ones with levelling compound, and re-screw squeaky plywood. Concrete gets a moisture test and a vapour barrier where it needs one.',
    media: MEDIA.prep,
  },
  {
    id: 'stairs',
    name: 'Stairs, trims & transitions',
    spec: 'Per step',
    specLabel: 'Treads, risers and nosings priced one by one',
    body: 'Matching treads and nosings, flush reducers at doorways, and baseboards scribed back to the new floor height, so every edge finishes as cleanly as the field.',
    media: MEDIA.stairs,
  },
  {
    id: 'refinish',
    name: 'Sand & refinish',
    spec: '2–3 coats',
    specLabel: 'Finish over bare, freshly sanded wood',
    body: 'Tired hardwood sanded back to clean timber with dust-contained equipment, stained if you like, then sealed with durable coats that cure hard underfoot.',
    media: MEDIA.refinish,
  },
]

export const PROCESS = [
  {
    title: 'Samples & showroom',
    body: 'Visit the showroom or borrow samples to see each plank in your own light, beside your cabinets and paint.',
  },
  {
    title: 'In-home measure',
    body: 'We measure every room, read moisture in the subfloor, and check it for flat with a long straightedge.',
  },
  {
    title: 'Itemized quote',
    body: 'Material, underlay, prep, labour, trims, and removal each get their own line. For condos we include the strata paperwork.',
  },
  {
    title: 'Delivery & acclimation',
    body: 'Boxes arrive early and rest in the rooms they’ll go in, with the heat on, until the wood matches your home.',
  },
  {
    title: 'Install & walkthrough',
    body: 'One crew lays, trims, and cleans up. We walk the floor with you and leave a care guide for the seasons ahead.',
  },
]

export const PLANS = [
  {
    id: 'supply-install',
    name: 'Supply & install',
    tagline: 'One quote, one crew, one warranty conversation.',
    summary:
      'You choose the floor from our range and we handle everything from moisture testing to the last baseboard. Priced per square foot with every item listed.',
    features: [
      'Free in-home measure and moisture readings',
      'Material, underlay, and trims at one price per room',
      'Old flooring removed and taken away',
      'Install report with readings and photos',
    ],
    cta: 'Quote supply & install',
    featured: true,
  },
  {
    id: 'install-only',
    name: 'Install only',
    tagline: 'Your material, our prep and craft.',
    summary:
      'Bought flooring elsewhere? We check it’s suited to the room, acclimate it, and install it to the maker’s instructions so its warranty stays intact.',
    features: [
      'Labour priced per square foot by install method',
      'Subfloor prep quoted separately and up front',
      'Underlay and trims supplied if you need them',
      'Same acclimation and flatness checks',
    ],
    cta: 'Quote install only',
  },
  {
    id: 'refinish',
    name: 'Sand & refinish',
    tagline: 'Bring back the hardwood you already have.',
    summary:
      'For solid hardwood and thick-wear engineered floors. We sand to bare wood, repair damaged boards, and finish in the sheen you choose.',
    features: [
      'Board repairs and replacements priced per board',
      'Stain samples on your floor before you decide',
      'Dust-contained sanding equipment',
      'Cure times and care plan in writing',
    ],
    cta: 'Quote a refinish',
  },
]

export const STANDARDS = [
  {
    title: 'Measured, not guessed',
    body: 'Square footage comes from a site measure, not a floor-plan PDF. Waste allowance is shown as its own line, so you never pay for a pallet you don’t need.',
  },
  {
    title: 'Prep comes first',
    body: 'If the subfloor is wet or wavy, we say so before you buy. Levelling and moisture barriers are quoted up front, never discovered halfway through.',
  },
  {
    title: 'Strata paperwork handled',
    body: 'Underlay sound data, install method, and room list are packaged for your council. Elevator bookings and quiet hours go into the schedule.',
  },
  {
    title: 'A clean site, daily',
    body: 'Floors and hallways protected, dust contained at the saw, offcuts and old flooring hauled away at the end of every day.',
  },
]

// The signature planner: switch species and format, then scroll to watch the room get laid row by row.
export const SPECIES = [
  { id: 'white-oak', label: 'White oak', tones: ['#d8bb92', '#cfae82', '#e0c49c', '#c9a679', '#d4b68b'] },
  { id: 'walnut', label: 'Walnut', tones: ['#6e4c35', '#5f412d', '#7a5640', '#664530', '#734f38'] },
  { id: 'smoked-oak', label: 'Smoked oak', tones: ['#8f6c4e', '#816146', '#9a785a', '#876649', '#94714f'] },
  { id: 'grey-lvp', label: 'Driftwood vinyl', tones: ['#b3aca3', '#a7a097', '#bdb7ae', '#aaa399', '#b8b1a8'] },
]

export const FORMATS = [
  { id: 'plank', label: '7″ plank', width: 7, length: 48, waste: 8 },
  { id: 'wide', label: '9″ wide plank', width: 9, length: 72, waste: 10 },
  { id: 'herringbone', label: 'Herringbone', width: 5, length: 24, waste: 15 },
]

export const PLANNER_STAGES = [
  { id: 'subfloor', title: 'Subfloor checked', body: 'Moisture read and flatness mapped. Two low spots get levelling compound.' },
  { id: 'underlay', title: 'Underlay rolled', body: 'Seams taped, edges run up the wall, acoustic rating matched to the building.' },
  { id: 'rows', title: 'Rows laid', body: 'Joints staggered at least 6″ row to row, with a 3/8″ gap hidden at every wall.' },
  { id: 'trim', title: 'Trimmed & finished', body: 'Baseboards scribed back, a flush transition at the doorway, the room swept clean.' },
]

// SAMPLE TESTIMONIALS: placeholders written for this demo build.
// Replace every entry with real, attributable client reviews before launch.
export const TESTIMONIALS = [
  {
    quote:
      'They found a soft spot near the patio door during the measure and fixed it before the oak went in. Two winters later, not a single squeak.',
    name: 'Leanne W.',
    role: 'Homeowner, North Vancouver',
  },
  {
    quote:
      'Our strata needed the underlay test data and a signed install method. It arrived as one tidy package and council approved it the same week.',
    name: 'Tomás R.',
    role: 'Condo owner, Burnaby',
  },
  {
    quote:
      'The quote listed every line, including levelling. The final invoice matched it to the dollar, which has never happened to us before.',
    name: 'Grace H.',
    role: 'Homeowner, Richmond',
  },
  {
    quote:
      'Vinyl plank through the whole basement, stairs included, in three days. The crew cleaned up so well we moved the couch back the same night.',
    name: 'Devin P.',
    role: 'Homeowner, Surrey',
  },
  {
    quote:
      'We refinished the original fir floors instead of replacing them. They sanded, filled, and sealed them, and they look better than the day we moved in.',
    name: 'Mira K.',
    role: 'Homeowner, East Vancouver',
  },
]

export const FAQS = [
  {
    q: 'Why does the flooring need to sit in my home before install?',
    a: 'Wood and wood-based floors swell or shrink until they match the temperature and humidity of the room. We deliver early and let laminate rest around 48 hours and hardwood three to seven days, with the heat on, so the boards don’t gap or cup after they’re down.',
  },
  {
    q: 'Can you install over my existing floor?',
    a: 'Often, yes. Laminate, vinyl plank, and floating engineered floors can go over flat, well-fastened vinyl or tile. Carpet and anything loose or uneven comes out first. We’ll tell you which applies during the measure.',
  },
  {
    q: 'What does my strata need from me?',
    a: 'Most buildings want written approval before a hard floor goes in, along with the underlay’s sound rating and the install method. We prepare that package for your council, then book the work around elevator reservations and quiet hours.',
  },
  {
    q: 'My home was built before 1990. Is that a problem?',
    a: 'Older sheet vinyl, vinyl tile, and the adhesive under them can contain asbestos. WorkSafeBC requires those materials to be tested before they’re disturbed. If tests come back positive, removal is done by a licensed abatement contractor before our crew starts.',
  },
  {
    q: 'How long does an install take?',
    a: 'Most rooms of laminate or vinyl plank take one to two days. Hardwood homes usually run a week or so from delivery to walkthrough once acclimation is included. Stairs, herringbone, and heavy levelling add time, and your quote will say how much.',
  },
  {
    q: 'How is the price worked out?',
    a: 'By the square foot, from a site measure. Your quote lists material, underlay, subfloor prep, labour by install method, stairs per step, trims, and removal separately, plus a waste allowance that suits the layout you’ve picked.',
  },
  {
    q: 'Which areas do you serve?',
    a: 'Vancouver, Richmond, Burnaby, New Westminster, North and West Vancouver, Coquitlam, Port Coquitlam, Port Moody, Surrey, Delta, Langley, and White Rock, from our showroom in Richmond.',
  },
  {
    q: 'How do I get a quote?',
    a: 'Send the form on this page or call 604-123-7669. We’ll book a free in-home measure, bring samples if you’d like them, and send an itemized quote after the visit.',
  },
]
