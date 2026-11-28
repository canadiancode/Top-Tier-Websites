import { MEDIA } from './config'

export const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'How it works', href: '#process' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'The section', href: '#section' },
  { label: 'FAQ', href: '#faq' },
]

export const CITIES = [
  'Vancouver',
  'Burnaby',
  'Richmond',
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
  'Maple Ridge',
]

export const PROJECT_TYPES = [
  'New driveway',
  'Driveway replacement',
  'Parking lot or strata road',
  'Resurfacing (mill & overlay)',
  'Repairs & crack sealing',
  'Sealcoating & line painting',
  'Excavation & base only',
  'Other',
]

export const PROPERTY_TYPES = [
  'House / residential',
  'Strata / townhouse complex',
  'Commercial / retail',
  'Industrial / warehouse',
  'Institutional (school, church, clinic)',
  'Other',
]

export const AREA_OPTIONS = ['Under 50 m²', '50–250 m²', '250–1,000 m²', 'Over 1,000 m²', 'Not sure yet']
export const SURFACE_OPTIONS = ['Gravel', 'Old asphalt', 'Concrete', 'Bare ground']
export const TIMELINE_OPTIONS = ['As soon as possible', 'This season', 'Next season', 'Budgeting only']
export const HEARD_OPTIONS = ['Google search', 'Saw one of our crews', 'Referral', 'Property manager', 'Other']

export const PROOF = [
  { value: 'Free', label: 'Written estimates on site' },
  { value: '150 mm', label: 'Typical crushed base' },
  { value: '2 lifts', label: 'Binder + surface on lots' },
  { value: 'Apr–Oct', label: 'Main paving season' },
]

export const INTRO = {
  statement:
    'Asphalt rarely fails at the surface. It fails underneath, where the gravel was too thin, too wet or never properly compacted. So that’s where we start: a base that drains and carries weight, then asphalt that stays flat, tight and dry for years.',
  points: [
    {
      title: 'Equipment sized to the job',
      body: 'Mini excavators and skid steers for tight driveways, full pavers, tandem rollers and milling heads for lots, lanes and strata roads.',
    },
    {
      title: 'Drainage settled first',
      body: 'We set grades so water falls to a drain or the street before any asphalt arrives. Puddles are a design problem, and we solve them on paper.',
    },
    {
      title: 'A report when we leave',
      body: 'Depths, mix temperatures, photos and cure-care notes for every job, so a council, owner or buyer can see exactly what went in.',
    },
  ],
}

export const SERVICES = [
  {
    id: 'base',
    name: 'Excavation & base',
    spec: '150 mm',
    specLabel: 'Typical crushed base under a lot',
    body: 'Old surfaces removed, ground dug to depth, then crushed gravel placed and compacted in lifts. Every base is proof-rolled, and anything that moves gets dug out and replaced.',
    media: MEDIA.base,
  },
  {
    id: 'driveways',
    name: 'Driveways & private roads',
    spec: '50 mm',
    specLabel: 'Compacted surface lift on a driveway',
    body: 'New driveways, replacements and lanes, tied cleanly into garage slabs, walkways and the city crossing. Edges are rolled and sealed so they don’t crumble.',
    media: MEDIA.paving,
  },
  {
    id: 'lots',
    name: 'Parking lots & strata roads',
    spec: '2 lifts',
    specLabel: 'Binder course, then surface course',
    body: 'A coarse binder lift to carry the load and a fine surface lift to shed water, phased section by section so residents, tenants and customers keep their access.',
    media: MEDIA.commercial,
  },
  {
    id: 'overlay',
    name: 'Mill & overlay',
    spec: '40 mm',
    specLabel: 'Worn top milled off, new lift placed',
    body: 'When the base is still sound, we grind away the tired top layer and pave a fresh one at the same height, so curbs, drains and doorways still line up.',
    media: MEDIA.roller,
  },
  {
    id: 'care',
    name: 'Repairs, sealcoat & lines',
    spec: '2–3 yrs',
    specLabel: 'Typical reseal and restripe cycle',
    body: 'Crack sealing, saw-cut patches, sealcoating and crisp line painting for stalls, arrows, fire lanes and accessible parking. It keeps an older surface working for longer.',
    media: MEDIA.markings,
  },
]

export const PROCESS = [
  {
    title: 'Site walk & written spec',
    body: 'We measure, probe for soft ground and watch where the water runs. Your quote lists every layer, its depth and the slope.',
  },
  {
    title: 'Permits & a site plan',
    body: 'Where work touches city property we apply for the permits. Strata and commercial jobs get a phasing plan and resident notices.',
  },
  {
    title: 'Dig out & build the base',
    body: 'Excavate, grade, place crushed gravel in compacted lifts, then proof-roll. Soft spots are replaced, never paved over.',
  },
  {
    title: 'Pave & roll hot',
    body: 'Hot mix is checked at the screed and rolled while it’s workable. Joints at tie-ins are cut straight and sealed.',
  },
  {
    title: 'Lines, cleanup & handover',
    body: 'Markings painted, site swept, and a paving report with depths, photos and cure-care notes lands in your inbox.',
  },
]

export const PLANS = [
  {
    id: 'project',
    name: 'Fixed project quote',
    tagline: 'One price, every layer itemized.',
    summary:
      'For driveways and one-off jobs. You get a single price built from a written cross-section, so you can compare quotes like for like instead of just comparing totals.',
    features: [
      'Site visit and written cross-section',
      'Excavation, base, paving and cleanup in one price',
      'Any change priced in writing before work starts',
      'Paving report at handover',
    ],
    cta: 'Quote my project',
  },
  {
    id: 'unit',
    name: 'Unit-rate contract',
    tagline: 'Pay for what goes down.',
    summary:
      'For large lots and phased sites. Each layer has a rate per square metre, and quantities are measured and signed off together as each phase closes.',
    features: [
      'Rates per square metre for each layer',
      'Quantities measured and agreed on site',
      'Phasing that keeps the property open',
      'Works across several buildings or sites',
    ],
    cta: 'Quote unit rates',
  },
  {
    id: 'care',
    name: 'Pavement care plan',
    tagline: 'Budget asphalt the way you budget a roof.',
    summary:
      'For stratas and property portfolios. We survey the pavement, map every repair, and set a multi-year schedule with a fixed annual cost that fits your depreciation planning.',
    features: [
      'Condition survey with a mapped repair list',
      'Crack sealing, sealcoat and restriping on a set cycle',
      'A fixed annual cost your council can plan around',
      'Priority booking in the paving season',
    ],
    cta: 'Plan my maintenance',
    featured: true,
  },
]

export const STANDARDS = [
  {
    title: 'Base first, every time',
    body: 'We would rather dig out a soft patch than pave over it. Every base is proof-rolled with a loaded machine before asphalt goes down.',
  },
  {
    title: 'Water has somewhere to go',
    body: 'Surfaces are graded to fall toward a drain or the street, so rain doesn’t sit, freeze and open up cracks over the winter.',
  },
  {
    title: 'A spec you can compare',
    body: 'Every quote names the base depth, the asphalt lifts and the slope. No vague “standard driveway” line items.',
  },
  {
    title: 'Sites that stay open',
    body: 'Phased work, flaggers where traffic needs them, and clear notices so residents, tenants and customers can still get in and out.',
  },
]

/* ---------- Cross-section builder (signature) ----------
   Layers listed top to bottom. Depths are typical illustrative sections,
   not engineering for a specific site; final depths depend on soils and loads. */
export const LAYERS = {
  surface: {
    name: 'Surface course',
    material: 'Fine-graded hot mix asphalt',
    role: 'Takes the wear and sheds water. Tight, smooth and dense.',
  },
  binder: {
    name: 'Binder course',
    material: 'Coarse hot mix asphalt',
    role: 'Spreads heavy wheel loads so the surface lift can stay thin and true.',
  },
  base: {
    name: 'Crushed gravel base',
    material: '19 mm crushed granular, compacted in lifts',
    role: 'The real foundation. Graded to slope so water leaves the surface.',
  },
  subbase: {
    name: 'Granular subbase',
    material: 'Coarse crushed or pit-run gravel',
    role: 'Bridges soft native soil and lets water drain away from the base.',
  },
  subgrade: {
    name: 'Native subgrade',
    material: 'Existing soil, proof-rolled',
    role: 'Soft spots are dug out and replaced before anything goes on top.',
  },
}

export const SECTIONS = [
  {
    id: 'driveway',
    label: 'Driveway',
    use: 'Cars and light trucks at home',
    layers: [
      ['surface', 50],
      ['base', 100],
      ['subbase', 150],
    ],
  },
  {
    id: 'parking',
    label: 'Strata & car parking',
    use: 'Resident, visitor and customer parking',
    paint: true,
    layers: [
      ['surface', 40],
      ['binder', 50],
      ['base', 100],
      ['subbase', 200],
    ],
  },
  {
    id: 'heavy',
    label: 'Truck & fire lanes',
    use: 'Delivery trucks, garbage trucks and fire apparatus',
    paint: true,
    layers: [
      ['surface', 40],
      ['binder', 60],
      ['base', 150],
      ['subbase', 300],
    ],
  },
]

// SAMPLE TESTIMONIALS: placeholders written for this demo build.
// Replace every entry with real, attributable client reviews before launch.
export const TESTIMONIALS = [
  {
    quote:
      'Three companies quoted our driveway. Only one wrote down how deep the gravel would be. Two winters later it’s still dead flat.',
    name: 'Karen W.',
    role: 'Homeowner, North Vancouver',
  },
  {
    quote:
      'They paved our internal road in two halves so nobody was ever locked in, and every unit got a notice a week ahead.',
    name: 'Ahmed S.',
    role: 'Strata council treasurer, Surrey',
  },
  {
    quote:
      'The care plan gave us one number for asphalt in the depreciation report. Council approved it in a single meeting.',
    name: 'Lisa M.',
    role: 'Property manager, Burnaby',
  },
  {
    quote:
      'Our loading bay used to pond after every rain. They regraded it to a new catch basin and it drains in minutes now.',
    name: 'Tom R.',
    role: 'Warehouse operations, Delta',
  },
  {
    quote:
      'Mill, overlay and a full restripe over one long weekend. The store opened Monday morning with fresh lines.',
    name: 'Grace L.',
    role: 'Retail centre manager, Richmond',
  },
]

export const FAQS = [
  {
    q: 'How long before I can drive on new asphalt?',
    a: 'Walking on it is fine the next day. Give cars about 72 hours, longer in a heat wave, and for the first few weeks avoid turning the wheel while parked or resting kickstands and trailer jacks on it.',
  },
  {
    q: 'Why does the base depth matter so much?',
    a: 'Asphalt spreads the load, but the gravel base carries it. A thin or wet base is the most common reason driveways rut, crack and pothole, which is why every quote lists the base depth in writing.',
  },
  {
    q: 'Can you pave over my old asphalt?',
    a: 'Sometimes. If the old surface is sound and the base under it is solid, we mill the top and place a new lift. If it’s alligator-cracked or sinking, the base has failed and an overlay would only copy the cracks.',
  },
  {
    q: 'When is paving season?',
    a: 'Mainly April through October. Hot mix needs dry ground and temperatures above about 5 °C, so we book paving through spring and summer and keep estimates and repairs going year-round.',
  },
  {
    q: 'How does pricing work?',
    a: 'Driveways and one-off jobs get a fixed project price. Large lots can be priced per square metre for each layer, and stratas can spread maintenance across a multi-year pavement care plan.',
  },
  {
    q: 'Do you handle permits?',
    a: 'Yes. If the work touches city property, like a driveway crossing or the boulevard, we apply for the permits and arrange traffic control where it’s needed. Warranty terms are written into each quote.',
  },
  {
    q: 'How often should asphalt be sealcoated?',
    a: 'About 6 to 12 months after new paving, then every two to three years. Sealing slows the sun’s oxidation and keeps water out of hairline cracks before they grow.',
  },
  {
    q: 'Which areas do you serve?',
    a: 'Vancouver, Burnaby, Richmond, New Westminster, North and West Vancouver, Coquitlam, Port Coquitlam, Port Moody, Surrey, Delta, Langley, White Rock and Maple Ridge.',
  },
]
