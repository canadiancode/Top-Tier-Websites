import { MEDIA } from './config'

export const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Roof layers', href: '#layers' },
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
]

export const PROJECT_TYPES = [
  'Full roof replacement',
  'Roof repair or leak',
  'Flat or low-slope roof',
  'Siding',
  'Gutters, soffit & fascia',
  'Inspection only',
  'Not sure yet',
]

export const PROPERTY_TYPES = [
  'Detached house',
  'Townhouse / strata complex',
  'Low-rise condo or apartment',
  'Commercial building',
  'Other',
]

export const ROOF_SIZES = ['Under 1,500 sq ft', '1,500–2,500 sq ft', '2,500–4,000 sq ft', 'Over 4,000 sq ft', 'Not sure']
export const CURRENT_ROOFS = ['Asphalt shingles', 'Cedar shake', 'Metal', 'Flat / torch-on', 'Tile or slate', 'Not sure']
export const TIMELINES = ['As soon as possible', 'Within 3 months', 'This year', 'Just planning']
export const CONCERNS = ['Active leak', 'Moss or algae', 'Missing shingles', 'Overflowing gutters', 'Damaged siding', 'Roof is getting old']
export const HEARD_FROM = ['Google search', 'Neighbour or friend', 'Saw a crew nearby', 'Strata or property manager', 'Other']

export const PROOF = [
  { value: 'Free', label: 'Roof inspection, with photos' },
  { value: 'Itemized', label: 'Fixed written quote' },
  { value: 'To the deck', label: 'Every re-roof stripped' },
  { value: 'Dry by dusk', label: 'Sealed before crews leave' },
]

export const INTRO = {
  statement:
    'Most of a roof is hidden. The shingles you see from the street sit on four layers you never will, and that’s where leaks begin, where cheap jobs cut corners, and where a West Coast winter finds every gap. We open it up, show you what we found, then rebuild it one layer at a time.',
  points: [
    {
      title: 'Photos before prices',
      body: 'Every inspection includes photos of the slopes, valleys, flashings and vents, so you see the problem before you see a number.',
    },
    {
      title: 'One price, every line',
      body: 'Your quote lists each layer, the flashings, the ventilation and the cleanup. Rotten deck is priced per sheet in advance, so there’s no surprise bill.',
    },
    {
      title: 'Crews that watch the sky',
      body: 'We only tear off what we can seal the same day. If rain is coming, the roof is dried-in before anyone climbs down.',
    },
  ],
}

export const SERVICES = [
  {
    id: 'replace',
    name: 'Roof replacement',
    spec: '2–4 days',
    specLabel: 'A typical house, tear-off to cleanup',
    body: 'Full tear-off to the deck, soft sheathing replaced, then ice and water shield, synthetic underlayment, new flashings, balanced ventilation and architectural shingles. Cedar-shake conversions get new solid decking first.',
    media: MEDIA.replace,
  },
  {
    id: 'repair',
    name: 'Repairs & leak response',
    spec: '48 h',
    specLabel: 'To tarp an active leak, where it’s safe',
    body: 'We trace water back to where it actually gets in, which is rarely right above the stain. Lifted shingles, cracked vent boots, failed step flashing and moss damage are fixed and photographed.',
    media: MEDIA.repair,
  },
  {
    id: 'flat',
    name: 'Flat & low-slope roofs',
    spec: '2-ply',
    specLabel: 'SBS torch-on, or heat-welded TPO',
    body: 'Decks, garages, additions and commercial roofs. We rebuild the slope so water drains, detail every scupper and penetration, and choose SBS or TPO based on how the roof is used.',
    media: MEDIA.flat,
  },
  {
    id: 'siding',
    name: 'Siding & rainscreen',
    spec: '19 mm',
    specLabel: 'Drained air gap behind the cladding',
    body: 'Vinyl and fibre-cement lap siding over a ventilated rainscreen cavity, with windows and doors properly flashed, so any water that gets behind the cladding has a way back out.',
    media: MEDIA.siding,
  },
  {
    id: 'gutters',
    name: 'Gutters, soffit & fascia',
    spec: '5 in.',
    specLabel: 'Seamless aluminum, formed on site',
    body: 'Seamless gutters sized to the roof, downspouts placed where the water should go, vented soffit for attic airflow, and fascia wrapped so it stops rotting behind the gutter.',
    media: MEDIA.soffit,
  },
]

export const PROCESS = [
  {
    title: 'Inspection',
    body: 'We walk the roof, or fly a drone over it if it’s steep, measure every slope, check the attic for daylight and damp, and photograph what we find.',
  },
  {
    title: 'Itemized quote',
    body: 'A fixed written quote listing each layer, the flashings, ventilation and cleanup, plus a per-sheet price for any deck that has to be replaced.',
  },
  {
    title: 'Approvals & booking',
    body: 'We check permit requirements with your city, prepare what a strata council needs to vote, then book the job into a dry weather window.',
  },
  {
    title: 'Tear-off & rebuild',
    body: 'Old roofing comes off one section at a time, the deck is repaired, and every section is sealed before the crew leaves for the day.',
  },
  {
    title: 'Sweep & sign-off',
    body: 'A magnetic sweep of the yard and driveway, a walk-through with you, then warranty registration and your full photo record.',
  },
]

export const PLANS = [
  {
    id: 'repair',
    name: 'Targeted repair',
    tagline: 'Fix what’s failing. Keep what isn’t.',
    summary:
      'For roofs that still have years left. Each repair is priced line by line, and every fix is photographed so you can see it was done.',
    features: [
      'Fixed price for each repair, quoted upfront',
      'Before-and-after photos of every fix',
      'Leak tracing included with the repair',
      'Written workmanship warranty on the work',
    ],
    cta: 'Quote a repair',
  },
  {
    id: 'replace',
    name: 'Full replacement',
    tagline: 'A new roof, every layer itemized.',
    summary:
      'Tear-off to the deck and a complete new roof assembly, for one fixed price. Any rotten deck is priced per sheet before we start.',
    features: [
      'Every layer of the roof listed on the quote',
      'Deck repairs priced per sheet in advance',
      'Manufacturer warranty registered for you',
      'Daily cleanup and a magnetic nail sweep',
    ],
    cta: 'Quote a replacement',
    featured: true,
  },
  {
    id: 'care',
    name: 'Roof care plan',
    tagline: 'One visit a year, before the rain.',
    summary:
      'An annual fall visit for roofs you want to last longer: inspection, gutter clearing, moss treatment and small fixes, for one flat yearly price.',
    features: [
      'Fall inspection with a photo report',
      'Gutters and downspouts cleared',
      'Moss treatment on shaded slopes',
      'Small repairs done on the same visit',
    ],
    cta: 'Ask about the plan',
  },
]

export const STANDARDS = [
  {
    title: 'Nothing hidden',
    body: 'You get photos of the deck, flashings and attic before and after. The quote and the finished roof match line for line.',
  },
  {
    title: 'Built for the rain',
    body: 'Eave and valley protection, sealed penetrations, and a roof that’s dried-in every night. Our wet season runs most of the year, and we build for it.',
  },
  {
    title: 'Safe on every roof',
    body: 'A WorkSafeBC fall-protection plan on every job, with anchors and guardrails in place before the first bundle goes up.',
  },
  {
    title: 'A clean finish',
    body: 'Tarps over gardens, a disposal bin that leaves the day we finish, and a magnetic sweep so nails don’t end up in your tires.',
  },
]

/* The roof assembly, top layer first. The signature section peels these back one at a time. */
export const LAYERS = [
  {
    id: 'shingles',
    name: 'Architectural shingles',
    role: 'The weather surface',
    body: 'Laminated shingles nailed to the manufacturer’s pattern, finished with a sealed ridge cap over a ridge vent. It’s the only layer you’ll ever see from the street.',
    check: 'Nail placement, exposure, sealed tabs',
  },
  {
    id: 'starter',
    name: 'Starter course & drip edge',
    role: 'The edges that take the wind',
    body: 'A factory starter strip seals the first row against wind lift, and metal drip edge carries water past the fascia instead of letting it run behind the gutter.',
    check: 'Overhang, lapped joints, fascia condition',
  },
  {
    id: 'underlayment',
    name: 'Synthetic underlayment',
    role: 'The second line of defence',
    body: 'A tear-resistant sheet over the whole deck, lapped and fastened so wind-driven rain that slips past a shingle still runs off the roof.',
    check: 'Laps, fastener spacing, no wrinkles',
  },
  {
    id: 'ice',
    name: 'Ice & water shield',
    role: 'A self-sealing membrane where leaks start',
    body: 'Self-adhered membrane at the eaves, in every valley, and around chimneys, skylights and vents. It seals itself around each nail driven through it.',
    check: 'Eaves, valleys, every penetration',
  },
  {
    id: 'deck',
    name: 'Roof deck',
    role: 'The structure it all depends on',
    body: 'Plywood or OSB sheathing. After tear-off we walk every sheet, re-nail anything loose and replace anything soft, at the per-sheet price written on your quote.',
    check: 'Soft spots, delamination, nailing',
  },
]

// SAMPLE TESTIMONIALS: placeholders written for this demo build.
// Replace every entry with real, attributable client reviews before launch. Keep them out of JSON-LD.
export const TESTIMONIALS = [
  {
    quote:
      'They sent photos of our deck before giving us a price. Two sheets were soft, the quote already said what that would cost, and the final bill matched it to the dollar.',
    name: 'Aaron W.',
    role: 'Homeowner, Burnaby',
  },
  {
    quote:
      'Our council approved a 32-unit re-roof in one meeting, because the package answered every question before anyone asked it.',
    name: 'Linda C.',
    role: 'Strata council treasurer, Surrey',
  },
  {
    quote:
      'It poured on day two. They’d only opened the back slope, it was sealed by dinner, and not a drop came through the ceiling.',
    name: 'Ravi P.',
    role: 'Homeowner, North Vancouver',
  },
  {
    quote:
      'The new rainscreen siding fixed a damp wall that two other contractors had told us was a plumbing problem.',
    name: 'Mei T.',
    role: 'Homeowner, Richmond',
  },
  {
    quote:
      'They found and fixed a leak over our office in one afternoon, and the photos were in my inbox before I thought to ask.',
    name: 'Greg H.',
    role: 'Building owner, Coquitlam',
  },
]

export const FAQS = [
  {
    q: 'Should I repair my roof or replace it?',
    a: 'It depends on the roof’s age, how many problems there are, and whether they’re in one spot or spread across every slope. We’ll show you the photos and give you both prices whenever both make sense.',
  },
  {
    q: 'How long does a new roof last in the Lower Mainland?',
    a: 'Architectural asphalt shingles commonly last 20 to 30 years here, and less on shaded, mossy slopes. Good ventilation, a proper underlayment and regular gutter care all make a real difference.',
  },
  {
    q: 'What changes the price of a roof?',
    a: 'Roof area, pitch, the number of valleys, skylights and chimneys, how many old layers come off, the condition of the deck, and access. Each of those is its own line on your quote.',
  },
  {
    q: 'Can you work when it rains?',
    a: 'Repairs and inspections often go ahead. For re-roofs we watch the forecast, strip only what we can seal the same day, and tarp and dry-in the roof before we leave.',
  },
  {
    q: 'Do I need a permit or strata approval?',
    a: 'Permit rules for re-roofing vary by municipality, so we check with your city and pull permits where they’re required. For stratas, we prepare the scope, photos and quote your council needs to vote.',
  },
  {
    q: 'What warranty do I get?',
    a: 'Two: the shingle manufacturer’s material warranty, which we register for you, and our own written workmanship warranty. Both are spelled out in your quote before you sign anything.',
  },
  {
    q: 'How do I book an inspection?',
    a: 'Fill in the form on this page or call us at 604-123-7669. Inspections are free, and there’s no obligation to book the work.',
  },
]
