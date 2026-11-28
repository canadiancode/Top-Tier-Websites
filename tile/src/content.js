import { MEDIA } from './config'

export const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Layers', href: '#layers' },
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
  'White Rock',
  'Langley',
]

export const PROJECT_TYPES = [
  'Shower or tub surround',
  'Full bathroom',
  'Kitchen backsplash',
  'Floor tile',
  'Natural stone',
  'Fireplace or feature wall',
  'Commercial or strata common area',
  'Something else',
]

export const PROPERTY_TYPES = [
  'Detached house',
  'Townhouse',
  'Condo or apartment',
  'Strata common area',
  'Commercial space',
  'New build',
]

export const SIZES = ['Under 50 sq ft', '50–150 sq ft', '150–400 sq ft', 'Over 400 sq ft', 'Not sure yet']
export const TIMELINES = ['As soon as possible', 'Within 1–3 months', 'In 3–6 months', 'Still planning']
export const HEARD = ['Google search', 'A friend or neighbour', 'My designer or contractor', 'Social media', 'Other']
export const SUPPLY_OPTIONS = ['Supply & install', 'Install only', 'Not sure yet']
export const EXTRAS = [
  'Remove existing tile',
  'In-floor heating',
  'Niche or bench',
  'Curbless entry',
  'Stone sealing',
]

export const STANDARDS_STRIP = [
  { value: 'Free', label: 'In-home measure and samples' },
  { value: 'Itemized', label: 'Fixed quote, line by line' },
  { value: '24 h', label: 'Flood test on every shower' },
  { value: '95%', label: 'Mortar coverage in wet areas' },
]

export const INTRO = {
  statement:
    'Most tile that fails was set on a floor nobody flattened, over a seam nobody lapped, in mortar that touched half the tile. We give the layers you’ll never see the same attention as the pattern you picked, so grout stays whole, corners stay level, and water stays out of the subfloor.',
  points: [
    {
      title: 'Prep before pattern',
      body: 'Floors are checked with a straightedge and flattened before anything is set. Showers come down to the studs and go back up on backer board.',
    },
    {
      title: 'A layout you sign off on',
      body: 'Before the first tile is set we mark centre lines and show you where cuts will land, so slivers never end up at the doorway or beside the vanity.',
    },
    {
      title: 'A clean site, every day',
      body: 'Wet cutting with dust extraction, floor protection from the front door in, and a swept, tidy room when the crew leaves each afternoon.',
    },
  ],
}

export const SERVICES = [
  {
    id: 'showers',
    name: 'Showers & wet rooms',
    spec: '24 h',
    specLabel: 'Flood test on the waterproofed pan',
    body: 'Custom-sloped or pre-sloped pans, continuous membrane over walls, curbs and niches, then a full day of standing water before tile goes on. Curbless entries and linear drains when the framing allows.',
    media: MEDIA.shower,
  },
  {
    id: 'floors',
    name: 'Bathroom floors & heat',
    spec: '3×',
    specLabel: 'Heating cable tested before, during and after setting',
    body: 'Uncoupling membranes over wood subfloors, electric in-floor heat laid out around the vanity and toilet, and sensors placed between cable runs. Your electrician connects the thermostat; we leave the resistance readings with you.',
    media: MEDIA.bath,
  },
  {
    id: 'backsplash',
    name: 'Kitchen backsplashes',
    spec: '1/16″',
    specLabel: 'Joint width on rectified wall tile',
    body: 'Subway, zellige, mosaic, slab-look porcelain and stone. Layout starts from the centre of the range or sink, outlets get clean notched cuts, and edges finish in profiles or mitres rather than raw tile.',
    media: MEDIA.backsplash,
  },
  {
    id: 'large-format',
    name: 'Large-format porcelain',
    spec: '95%',
    specLabel: 'Mortar coverage, checked by lifting tiles',
    body: 'Panels up to 48 inches set with back-buttering, levelling clips and the right trowel notch. We lift tiles during the job to confirm full contact, because hollow spots are where big tile cracks.',
    media: MEDIA.porcelain,
  },
  {
    id: 'stone',
    name: 'Natural stone',
    spec: '100%',
    specLabel: 'Pieces dry-laid and blended before setting',
    body: 'Marble, travertine, slate and limestone, laid out dry first so veining and colour run evenly across the room. Set in white mortar where stone is translucent, then sealed, with a care sheet for your cleaner.',
    media: MEDIA.travertine,
  },
]

/* The signature section: the four layers of a tiled assembly, bottom to top. */
export const LAYERS = [
  {
    id: 'substrate',
    name: 'Substrate',
    spec: '1/8″ in 10 ft',
    specLabel: 'Flatness we bring the floor to before setting large tile',
    body: 'Concrete, plywood or backer board, sloped toward the drain in a shower at a quarter inch per foot. High spots are ground, low spots are filled with self-levelling underlayment.',
  },
  {
    id: 'membrane',
    name: 'Membrane',
    spec: '2″ laps',
    specLabel: 'Minimum overlap at every seam and corner',
    body: 'A continuous waterproof or uncoupling sheet. Seams are lapped and banded, pipe penetrations get collars, and shower pans are flood-tested for 24 hours before we go on.',
  },
  {
    id: 'bed',
    name: 'Setting bed',
    spec: '95%',
    specLabel: 'Mortar contact in showers, on exteriors and under big tile',
    body: 'Thinset combed in straight ridges with the right notch, back-buttered on large tile, then collapsed flat as each tile is pressed and slid into place.',
  },
  {
    id: 'tile',
    name: 'Tile',
    spec: '≤ 1/32″',
    specLabel: 'Lippage between neighbouring tiles at narrow joints',
    body: 'The only layer anyone sees. Joints are kept even, movement joints go at the perimeter and changes of plane, and grout is struck, cleaned and sealed where the material calls for it.',
  },
]

export const PROCESS = [
  {
    title: 'Measure & samples',
    body: 'A visit to measure, check the floor and walls you have now, and look at tile together. We bring samples if you haven’t chosen yet.',
  },
  {
    title: 'Itemized quote',
    body: 'Demo, prep, membrane, setting, grout and sealing on separate lines, with a fixed total and a start date you can plan around.',
  },
  {
    title: 'Layout approval',
    body: 'Centre lines and cut positions are marked on site or drawn up for you. Nothing is set until you’ve signed off.',
  },
  {
    title: 'Prep & waterproof',
    body: 'Demolition with dust control, flattening, backer board and membrane. Showers get their 24-hour flood test here.',
  },
  {
    title: 'Set, grout & hand over',
    body: 'Tile is set, grouted and cleaned, silicone goes at every change of plane, and you get a walkthrough plus a written care sheet.',
  },
]

export const PLANS = [
  {
    id: 'install',
    name: 'Install only',
    tagline: 'You’ve chosen the tile. We do the rest.',
    summary:
      'Bring tile from any showroom and we quote the labour and setting materials. We check your order quantities against the layout first, so you aren’t short a box halfway through.',
    features: [
      'Overage and box counts checked before you order',
      'Prep, membrane, mortar and grout itemized separately',
      'Fixed price for the scope on the quote',
      'Works for designer-specified and owner-supplied tile',
    ],
    cta: 'Quote install only',
  },
  {
    id: 'supply',
    name: 'Supply & install',
    tagline: 'One price from substrate to sealer.',
    summary:
      'We source tile and every setting material through trade suppliers, handle the order and delivery, and carry it all on one quote. If a tile arrives chipped or short, that’s our problem, not yours.',
    features: [
      'Samples brought to your home to see in your light',
      'Tile, membrane, mortar, grout and trims on one total',
      'Ordering, deliveries and returns handled for you',
      'One crew lead from measure to final walkthrough',
    ],
    cta: 'Quote supply & install',
    featured: true,
  },
]

export const STANDARDS = [
  {
    title: 'Prep is never a line we cut',
    body: 'If the floor needs flattening or the wall needs new board, it’s on the quote from day one, not discovered as an extra halfway through.',
  },
  {
    title: 'A crew lead you can reach',
    body: 'The person who measures your job runs it. You have their number, and they answer questions before you have to chase.',
  },
  {
    title: 'Your home, protected',
    body: 'Floor runners from the door, wet saws with dust extraction, and a broom-clean room at the end of each day.',
  },
  {
    title: 'Records you can keep',
    body: 'Flood-test times, heating-cable readings and the products used, written down for you, your insurer, or the next owner.',
  },
]

// SAMPLE TESTIMONIALS: placeholders written for this demo build.
// Replace every entry with real, attributable client reviews before launch.
export const TESTIMONIALS = [
  {
    quote:
      'They spent most of the first day on a floor I thought was fine. Two years later the 24-by-48 porcelain is still dead flat and not one grout line has cracked.',
    name: 'Marisa D.',
    role: 'Homeowner, Burnaby',
  },
  {
    quote:
      'I watched them fill the shower pan and leave it overnight. Seeing the water line in the same spot the next morning sold me.',
    name: 'Kevin O.',
    role: 'Homeowner, North Vancouver',
  },
  {
    quote:
      'I send them my most fussy clients. The layout drawings come back before the job starts, and the vein matching on marble is exactly what I specified.',
    name: 'Anika P.',
    role: 'Interior designer, Vancouver',
  },
  {
    quote:
      'Our strata needed product data sheets and the underlay sound rating before approving new floors. They had the package ready the same week.',
    name: 'Derek W.',
    role: 'Strata council member, Richmond',
  },
  {
    quote:
      'The quote listed every step, and the final invoice matched it to the dollar. That never happens with renovations.',
    name: 'Lauren H.',
    role: 'Homeowner, Surrey',
  },
]

export const FAQS = [
  {
    q: 'How much does tile installation cost?',
    a: 'It depends on tile size, pattern, and how much prep the floor or walls need. Labour is usually figured per square foot for floors and per job for showers. After a free measure you get an itemized, fixed quote, so the number doesn’t move once work starts.',
  },
  {
    q: 'Do I need a permit for a bathroom or shower?',
    a: 'Replacing tile on its own usually doesn’t. Moving a drain, plumbing or a wall does in Vancouver and most Lower Mainland cities, and in-floor heat needs an electrician. When the layout changes, we coordinate with your plumber or electrician so the permit and inspections happen before we close anything in.',
  },
  {
    q: 'Can you tile over the tile I already have?',
    a: 'Sometimes on floors, if the old tile is solidly bonded, flat and the extra height works at doorways. We test it before recommending it. In showers we always remove the old tile and board so the waterproofing is new and continuous.',
  },
  {
    q: 'How long does a shower take?',
    a: 'Most showers take one to two weeks from demolition to grout: a day or two for demo and prep, about two days for the membrane and flood test, then setting, grouting and curing time before the first use.',
  },
  {
    q: 'I live in a condo. What will my strata need?',
    a: 'Usually a written alteration request, and for hard flooring many bylaws set a minimum sound rating for the underlay. We supply product data sheets and acoustic ratings for your application, and plan around elevator bookings and quiet hours.',
  },
  {
    q: 'Do you supply the tile, or do I?',
    a: 'Either works. Choose install only and bring tile from any showroom, or choose supply and install and we source everything on one price. We check quantities against the layout either way.',
  },
  {
    q: 'How do I look after natural stone?',
    a: 'Stone is sealed when we finish and should be resealed on a schedule that depends on the stone and how the room is used. Clean it with pH-neutral products only. Vinegar and many bathroom cleaners etch marble and travertine. Your care sheet lists the specifics.',
  },
]
