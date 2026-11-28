import { MEDIA } from './config'

export const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'How it works', href: '#process' },
  { label: 'Plans', href: '#plans' },
  { label: 'Coverage', href: '#coverage' },
  { label: 'FAQ', href: '#faq' },
]

export const CITIES = [
  'Vancouver',
  'UBC',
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
]

export const PROPERTY_TYPES = [
  'Strata / condominium',
  'Townhouse complex',
  'Commercial / retail',
  'Office building',
  'Industrial / warehouse',
  'Rental apartment building',
  'Other',
]

export const TRIGGERS = [
  { value: '24/7', label: 'Storm dispatch, all season' },
  { value: '< 1 °C', label: 'Walkways pre-treated' },
  { value: '3 cm', label: 'Full clearing begins' },
  { value: 'GPS', label: 'Every visit logged' },
]

export const INTRO = {
  statement:
    'When the temperature drops overnight, the first person out the door shouldn’t be the one who finds the ice. Our crews arrive before your residents wake. They clear parking, sidewalks, entrances, and stairs, then treat every surface so it stays safe all day.',
  points: [
    {
      title: 'Equipment for every surface',
      body: 'Walk-behind snow blowers for entries and paths, ATVs for long runs of sidewalk, and push trucks and skid steers with pusher boxes for drive aisles and lots.',
    },
    {
      title: 'The right melt in the right place',
      body: 'Eco-friendly ice melt that’s gentler on pets and landscaping goes on walkways and entrances. Rock salt goes only on driveways and parking, where vehicles need traction.',
    },
    {
      title: 'A record of every visit',
      body: 'Each service is GPS-tracked and time-stamped, with photos ready whenever your council, owner, or insurer asks for them.',
    },
  ],
}

export const SERVICES = [
  {
    id: 'deice',
    name: 'Eco de-icing',
    trigger: '< 1 °C',
    triggerLabel: 'Forecast low within 24 hours, or snow on the way',
    body: 'Before the freeze sets in, we pre-treat walkways, stairs, and entrances with an environmentally conscious melt. We also use it to loosen packed ice ahead of removal. Dry, covered areas are skipped.',
    media: MEDIA.salt,
  },
  {
    id: 'light',
    name: 'Light snow clearing',
    trigger: '< 3 cm',
    triggerLabel: 'Light accumulation on the ground',
    body: 'Crews scrape thin snowfall off every pedestrian area, then reapply melt so the surface doesn’t refreeze into a glaze by morning.',
    media: MEDIA.shovel,
  },
  {
    id: 'full',
    name: 'Full snow removal',
    trigger: '3 cm+',
    triggerLabel: 'Measurable snowfall',
    body: 'Complete clearing of walkways, entrances, steps, and public sidewalks, followed by a fresh round of ice melt to hold the ground through the next freeze.',
    media: MEDIA.atv,
  },
  {
    id: 'salt',
    name: 'Road salting',
    trigger: '≤ 0 °C',
    triggerLabel: 'Freezing or snow in the overnight forecast',
    body: 'Driveways, drive aisles, and parking areas get rock salt so tires keep their grip and black ice never gets a chance to form.',
    media: MEDIA.lot,
  },
  {
    id: 'road',
    name: 'Driveway & lot plowing',
    trigger: '6 cm+',
    triggerLabel: 'Heavy accumulation',
    body: 'Push trucks clear driveways and parking lots of deep snow, and we salt right behind the blade so the cleared surface stays usable.',
    media: MEDIA.blower,
  },
]

export const PROCESS = [
  {
    title: 'Forecast watch',
    body: 'Our dispatch desk follows Environment Canada data and local weather stations neighbourhood by neighbourhood, from the North Shore slopes to Richmond’s low-lying lots.',
  },
  {
    title: 'Automatic dispatch',
    body: 'When a trigger is hit, your site joins a priority route. Nobody has to call, email, or submit a work order.',
  },
  {
    title: '“On the way” alert',
    body: 'Your on-site contact gets a text and a phone call as soon as the crew heads out.',
  },
  {
    title: 'Clear & treat',
    body: 'Overnight snow is cleared in time to meet municipal sidewalk bylaws. Daytime snowfall is handled within six hours.',
  },
  {
    title: 'Logged & reported',
    body: 'GPS logs and photos are kept for every visit and emailed on request. Invoices and special requests live in your client portal.',
  },
]

export const PLANS = [
  {
    id: 'per-visit',
    name: 'Pay per Visit',
    tagline: 'Pay only for the winter you actually get.',
    summary:
      'Each visit type has a fixed price, quoted upfront. A mild season costs less, and you’ll always know what a visit will cost.',
    features: [
      'Fixed, upfront price for every visit type',
      'Lock your rates for three seasons: 2026–27 to 2028–29',
      'Same automatic dispatch, alerts, and GPS reporting',
      'Visits on Dec 24, 25, 26, 31 and Jan 1 are billed at 1.5×',
    ],
    cta: 'Quote per visit',
  },
  {
    id: 'flat-rate',
    name: 'Seasonal Flat Rate',
    tagline: 'One price for the whole winter.',
    summary:
      'Everything in Pay per Visit, combined into one seasonal total and split into 12 equal monthly payments. Councils can set the budget once and stop worrying about it.',
    features: [
      'No caps on the number of visits',
      'No overage fees or storm surcharges',
      'The same total whether it snows twice or twenty times',
      '12 equal monthly payments, year-round',
    ],
    cta: 'Quote flat rate',
    featured: true,
  },
]

export const STANDARDS = [
  {
    title: 'Faster response',
    body: 'Short, dense priority routes clear overnight snow before bylaw deadlines, and daytime snowfall within six hours. Your contact hears from us before the crew arrives.',
  },
  {
    title: 'Transparent billing',
    body: 'Fixed per-visit quotes or one flat seasonal total. Invoices, visit history, and special requests all sit in one client portal.',
  },
  {
    title: 'Local coverage',
    body: 'Crews are stationed across the Lower Mainland and run seven days a week through the season. Each one knows its neighbourhood’s microclimate.',
  },
  {
    title: 'Professional standards',
    body: 'Crews are trained in current snow and ice management practices and follow a documented safety procedure on every site, every visit.',
  },
]

export const ECO = {
  title: 'Safer underfoot. Easier on everything else.',
  body: 'Conventional rock salt can scorch lawns and shrubs, wash into storm drains and streams, corrode railings and cars, and irritate pets’ paws. On every walkway and entrance we use a premium, environmentally conscious ice melt instead.',
  points: [
    'Gentler on grass, trees, shrubs, and planters',
    'Safer for children, dogs, and cats',
    'Leaves a protective film that helps shield concrete, wood, and metal',
    'Less tracking and residue in lobbies when applied correctly',
  ],
  note: 'A note on labels: “pet-safe” and “eco-friendly” aren’t the same thing. Some products protect paws but still harm soil and waterways. We choose for both.',
}

// SAMPLE TESTIMONIALS: placeholders written for this demo build.
// Replace every entry with real, attributable client reviews before launch.
export const TESTIMONIALS = [
  {
    quote:
      'The December cold snap hit at two in the morning. By six our walkways were salted and the parkade ramp was clear, and I didn’t have to make a single call.',
    name: 'Daniel R.',
    role: 'Strata manager, Burnaby',
  },
  {
    quote:
      'Our council finally has a winter budget that doesn’t move. The flat rate took snow removal off the agenda entirely.',
    name: 'Priya S.',
    role: 'Council president, Richmond',
  },
  {
    quote:
      'When an insurer asked for proof of service after a slip claim, we had GPS logs and photos within the hour.',
    name: 'Marc L.',
    role: 'Property manager, North Vancouver',
  },
  {
    quote:
      'They text before they arrive, they’re courteous with residents, and they’ve never missed a storm in three seasons.',
    name: 'Helen T.',
    role: 'Building operator, Coquitlam',
  },
  {
    quote:
      'We manage eleven sites across Surrey and Langley. One contractor, one portal, one invoice. It just works.',
    name: 'Jordan K.',
    role: 'Commercial portfolio manager',
  },
]

export const FAQS = [
  {
    q: 'What sets off a de-icing visit?',
    a: 'Nothing on your end. A crew is sent out automatically whenever the forecast calls for temperatures under 1 °C within the next 24 hours, or ahead of any predicted snowfall.',
  },
  {
    q: 'At what point do you clear snow?',
    a: 'As soon as it accumulates. Under 3 cm gets a light clearing, and 3 cm or more gets full removal. Once it reaches 6 cm, push trucks clear driveways and lots and we salt behind them.',
  },
  {
    q: 'How does pricing work?',
    a: 'Choose Pay per Visit, a fixed upfront price for each type of visit, or the Seasonal Flat Rate: one all-inclusive winter total split into 12 equal monthly payments, with no visit limits or overage fees.',
  },
  {
    q: 'Can we lock in our rates?',
    a: 'Yes. Per-visit pricing can be locked for three full seasons, from 2026–27 through 2028–29. Flat-rate plans are fixed for the season by design.',
  },
  {
    q: 'How will we know a visit actually happened?',
    a: 'Your on-site contact gets a text and a phone call when the crew is on the way. Every visit is GPS-logged and photographed, and we’ll email the records whenever you ask.',
  },
  {
    q: 'Which areas do you service?',
    a: 'Vancouver (including UBC), Richmond, Burnaby, New Westminster, North and West Vancouver, Coquitlam, Port Coquitlam, Port Moody, Surrey, Delta, and Langley.',
  },
  {
    q: 'How do I get a quote?',
    a: 'Fill in the quote form on this page or call us at 604-123-7669. Existing clients can send a special service request through the client portal at any time.',
  },
]
