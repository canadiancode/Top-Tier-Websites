import { MEDIA } from './config'

export const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'How it works', href: '#process' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Finish levels', href: '#light' },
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

export const PROJECT_TYPES = [
  'Repair or patch',
  'Popcorn ceiling removal',
  'Basement or suite finishing',
  'Renovation or addition',
  'New construction',
  'Level 5 skim coat',
  'Strata or multi-unit work',
  'Commercial or tenant improvement',
]

export const PROPERTY_TYPES = [
  'Detached house',
  'Townhouse',
  'Condo or strata unit',
  'Strata common areas',
  'Commercial or retail space',
  'Office',
  'New build (builder or GC)',
  'Other',
]

export const SIZES = [
  'One patch or a few repairs',
  'One room',
  'Up to 500 sq ft of wall and ceiling',
  '500 to 1,500 sq ft',
  '1,500 to 3,000 sq ft',
  'Over 3,000 sq ft',
  'Not sure yet',
]

export const TIMELINES = ['As soon as possible', 'Within a month', 'In 1 to 3 months', 'Just planning ahead']

export const HEARD = ['Search engine', 'Referral from a friend or neighbour', 'My builder, designer or painter', 'Strata or property manager', 'Saw a crew on site', 'Other']

export const PROOF = [
  { value: 'L0–L5', label: 'Finish level written into every quote' },
  { value: '3 coats', label: 'Minimum on every Level 4 joint' },
  { value: 'Pre-1990', label: 'Texture and mud tested before work' },
  { value: 'Contained', label: 'Poly, floor cover, vacuum sanders' },
]

export const INTRO = {
  statement:
    'Paint hides nothing. It shows every ridge, nail pop and lazy corner left underneath it. So we hang the board tight, bed every joint, feather each coat wider than the last, and check the whole room under a raking light before your painter ever opens a can.',
  points: [
    {
      title: 'The right board for the room',
      body: 'Fire-rated Type X where the code calls for a separation, moisture-resistant board in bathrooms and basements, and sound-rated assemblies between suites.',
    },
    {
      title: 'Coats, not shortcuts',
      body: 'Setting compound where depth is needed, a lighter topping to finish, and full drying time between coats. In damp months we bring heat and air movement so the schedule holds.',
    },
    {
      title: 'Built for occupied homes',
      body: 'Plastic on doorways and vents, protection on floors, vacuum-attached sanders and a daily sweep-up. Dust-controlled is a method, not a promise we make loosely.',
    },
  ],
}

// Each service carries the finish level it delivers (Gypsum Association GA-214, Levels 0–5).
// `level` drives the joint cross-section on the pinned stage.
export const SERVICES = [
  {
    id: 'hang',
    name: 'Board hanging',
    spec: 'L0',
    level: 0,
    specLabel: 'Board fastened, joints still open',
    body: 'Walls and ceilings boarded tight to the framing, with screws set just below the paper. Type X, moisture-resistant and sound board go exactly where the plans and the code put them.',
    media: MEDIA.hang,
  },
  {
    id: 'tape',
    name: 'Taping & mudding',
    spec: 'L1–3',
    level: 2,
    specLabel: 'Tape bedded, fasteners and corners coated',
    body: 'Paper tape bedded in compound on every flat joint, metal or paper-faced bead on outside corners, and a first and second coat over each screw. This is where a straight wall is made.',
    media: MEDIA.tape,
  },
  {
    id: 'finish',
    name: 'Sanding to Level 4',
    spec: 'L4',
    level: 4,
    specLabel: 'Three coats, feathered and sanded smooth',
    body: 'A third, wider coat feathered out past each joint, then sanded with vacuum-attached sanders and checked under a work light. Our standard finish for flat paint in homes and suites.',
    media: MEDIA.light,
  },
  {
    id: 'skim',
    name: 'Level 5 skim coat',
    spec: 'L5',
    level: 5,
    specLabel: 'A thin coat over the entire surface',
    body: 'Everything in Level 4, plus a skim coat across the whole wall so board paper and compound take paint the same way. For dark colours, sheen paint, tall windows and walls washed by pot lights.',
    media: MEDIA.skim,
  },
  {
    id: 'ceilings',
    name: 'Ceilings & popcorn removal',
    spec: 'Flat',
    level: 5,
    specLabel: 'Tested, then scraped or skimmed flat',
    body: 'Popcorn and stipple texture is sent for an asbestos test first. Once it comes back clear, we scrape or skim, finish the ceiling flat to Level 4 or 5, and leave it ready for primer.',
    media: MEDIA.ceiling,
  },
  {
    id: 'repair',
    name: 'Repairs & texture matching',
    spec: 'Match',
    level: 4,
    specLabel: 'Cut out, rebuilt and blended in',
    body: 'Holes, cracks, nail pops, settled corners and water damage cut back to sound board, rebuilt, and blended so the patch disappears. Orange peel and knockdown are matched to what is already there.',
    media: MEDIA.repair,
  },
]

export const PROCESS = [
  {
    title: 'Walkthrough & measure',
    body: 'We look at the framing or the damage, measure walls and ceilings, check heights and access, and ask what paint and lighting the room will get.',
  },
  {
    title: 'Quote by finish level',
    body: 'A written, itemised price that names the board, the finish level for each room, and what is excluded. It doesn’t move unless the scope does.',
  },
  {
    title: 'Test & protect',
    body: 'In homes built before 1990, a licensed surveyor samples texture and mud before anything is disturbed. Then floors, doorways and vents get covered.',
  },
  {
    title: 'Hang, tape, coat',
    body: 'Board, tape and three or more coats, each one left to dry fully. You’ll get a day-by-day plan so you know when the crew is in and when the walls are just drying.',
  },
  {
    title: 'Light check & handover',
    body: 'Every wall gets a raking-light inspection. We fix what it finds, clean up, and walk the space with you before calling it primer-ready.',
  },
]

export const PLANS = [
  {
    id: 'project',
    name: 'Fixed project quote',
    tagline: 'Priced per square foot. Fixed before we start.',
    summary:
      'For basements, renovations, additions, new builds and popcorn removal. One written price that spells out the board, the finish level room by room, and everything the crew will do.',
    features: [
      'Itemised by board type, ceiling height and finish level',
      'Protection, daily cleanup and offcut recycling included',
      'Changes only by written change order, never by surprise',
      'Strata and commercial work quoted per unit or from drawings',
    ],
    cta: 'Get a project quote',
    featured: true,
  },
  {
    id: 'repair',
    name: 'Repair visit',
    tagline: 'Small jobs, done properly.',
    summary:
      'For holes, cracks, nail pops and water damage. Send photos and we’ll quote a set price for the lot, then come back once the fill has dried to finish and blend it.',
    features: [
      'A set price from photos for most repairs',
      'Two short visits: fill and bed, then finish and blend',
      'Existing texture matched as closely as the wall allows',
      'Primer-ready, or primed on request',
    ],
    cta: 'Book a repair',
  },
]

export const STANDARDS = [
  {
    title: 'The level is in writing',
    body: 'Every quote names the finish level for each wall and ceiling, so “smooth” means the same thing to you, us and your painter.',
  },
  {
    title: 'Tested before it’s touched',
    body: 'Pre-1990 texture and joint compound go to a lab first. If a result comes back positive, removal goes to a licensed abatement firm and is priced separately.',
  },
  {
    title: 'Contained, then cleaned',
    body: 'Zip walls and poly around the work area, covered returns, vacuum sanders, and a sweep and vacuum at the end of every day.',
  },
  {
    title: 'One crew, start to finish',
    body: 'The people who hang your board are the people who tape it and sign it off. Nobody inherits another crew’s shortcuts.',
  },
]

export const LIGHT = {
  body: 'Light grazing across a wall stretches every tiny ridge into a long shadow. A Level 4 finish looks perfect under a ceiling light and can still show its joints when low sun or a wall washer rakes across it. Level 5 skims the entire surface, so there is nothing left for that light to find.',
  needs: [
    'Eggshell, satin or semi-gloss paint',
    'Deep or dark colours',
    'Floor-to-ceiling windows or skylights',
    'Pot lights or wall washers close to the wall',
    'Long hallways and tall stairwells',
  ],
  note: 'Not sure which you need? Tell us the paint sheen and the lighting plan, and we’ll recommend a level room by room. Many homes mix both: Level 4 in bedrooms, Level 5 in the great room.',
}

// SAMPLE TESTIMONIALS: placeholders written for this demo build.
// Replace every entry with real, attributable client reviews before launch. Keep them out of JSON-LD.
export const TESTIMONIALS = [
  {
    quote:
      'Our living room has west windows that made the old walls look like corduroy at sunset. After the skim coat, the evening light just slides across.',
    name: 'Natalie W.',
    role: 'Homeowner, Kitsilano',
  },
  {
    quote:
      'They tested the popcorn before quoting, told us what it would cost either way, and had the ceilings flat and primed in five working days.',
    name: 'Arjun P.',
    role: 'Condo owner, Burnaby',
  },
  {
    quote:
      'Basement suite, three weeks from board to paint. My painter said it was the first job in a while where he didn’t have to fix anyone’s corners.',
    name: 'Kevin L.',
    role: 'Homeowner, Surrey',
  },
  {
    quote:
      'We had water damage in four units after a riser leak. One crew, one schedule, and every resident got a heads-up before they arrived.',
    name: 'Sandra M.',
    role: 'Strata manager, Richmond',
  },
  {
    quote:
      'Clean sites and a finish level on every room in the quote. That makes them easy to put on a tight tenant-improvement schedule.',
    name: 'Tom H.',
    role: 'Project manager, commercial interiors',
  },
]

export const FAQS = [
  {
    q: 'What’s the difference between Level 4 and Level 5?',
    a: 'Level 4 is three coats on the joints and fasteners, sanded smooth, and suits flat paint under normal lighting. Level 5 adds a thin skim coat over the entire surface, which you want for sheen paint, dark colours, big windows or lights that graze the wall.',
  },
  {
    q: 'How long does a typical job take?',
    a: 'Most of the calendar is drying time. A repair usually needs two short visits a day or two apart. A basement or a set of popcorn ceilings often runs four to seven working days, and your quote includes a day-by-day plan.',
  },
  {
    q: 'How do you keep the dust down?',
    a: 'We seal doorways and returns with plastic, cover floors, sand with vacuum-attached sanders where we can, and clean up at the end of every day. Sanding still makes some fine dust, so we’ll tell you which rooms to clear first.',
  },
  {
    q: 'Does my ceiling or wall need an asbestos test?',
    a: 'If the building is from before 1990, yes. WorkSafeBC treats texture and joint compound from that era as suspect until tested. We arrange sampling through a licensed surveyor, and any positive result is removed by a licensed abatement firm before we start.',
  },
  {
    q: 'Can you match my existing texture?',
    a: 'Usually, yes. We match orange peel, knockdown and light stipple on repairs, and test the pattern on a scrap first. On large ceilings it is often cleaner to remove the texture and finish everything flat.',
  },
  {
    q: 'How does pricing work?',
    a: 'Projects are quoted per square foot and fixed in writing, itemised by board, ceiling height and finish level. Repairs get a set price from photos. Estimates are free, and the price only changes if the scope does.',
  },
  {
    q: 'Do you work in strata buildings and commercial spaces?',
    a: 'Yes. We schedule around residents and building rules, give notice before noisy work, and quote multi-unit repairs per unit. For tenant improvements we price from drawings and fit into the general contractor’s schedule.',
  },
  {
    q: 'How do I get a quote?',
    a: 'Use the quote form on this page or call 604-123-7669. Photos and rough measurements help, and we’ll book a walkthrough for anything bigger than a few repairs.',
  },
]
