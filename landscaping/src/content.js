import { MEDIA } from './config'

export const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'How it works', href: '#process' },
  { label: 'Plans', href: '#plans' },
  { label: 'Seasons', href: '#seasons' },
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
]

export const PROPERTY_TYPES = [
  'Detached home',
  'Townhouse / strata complex',
  'Condo / apartment strata',
  'Commercial / retail',
  'Office or business park',
  'Industrial',
  'Other',
]

export const SERVICE_OPTIONS = [
  'Weekly maintenance',
  'Lawn care',
  'Garden beds & planting',
  'Pruning & hedges',
  'Irrigation',
  'Patio & hardscape',
  'Seasonal cleanup',
]

export const AREA_OPTIONS = [
  'Under 2,000 sq ft',
  '2,000–5,000 sq ft',
  '5,000–20,000 sq ft',
  '20,000 sq ft to 1 acre',
  'Over 1 acre',
  'Not sure',
]

export const TIMELINE_OPTIONS = ['As soon as possible', 'This season', 'Next season', 'Just planning']

export const HEARD_OPTIONS = ['Search engine', 'Referral from a neighbour', 'Saw a crew on site', 'Property manager', 'Social media', 'Other']

/* ---------- The landscape year (signature) ---------- */
// Months are 0-indexed (0 = January). Each season owns three months on the ring.
export const SEASONS = [
  {
    id: 'spring',
    name: 'Spring',
    months: 'March to May',
    startMonth: 2,
    tint: '#eef1e1',
    headline: 'Wake the site up.',
    body: 'Beds are cleared of winter debris, lawns get their first feed, and every irrigation zone is started, tested, and tuned before the watering rules begin on May 1.',
    tasks: [
      'Spring cleanup and crisp bed edges',
      'Aeration and first fertilizer',
      'Irrigation start-up and zone audit',
      'Fresh mulch on every bed',
      'Annual colour planted once frost risk passes',
    ],
    media: MEDIA.planting,
  },
  {
    id: 'summer',
    name: 'Summer',
    months: 'June to August',
    startMonth: 5,
    tint: '#e6eedd',
    headline: 'Keep it green on less water.',
    body: 'Mowing height goes up to shade the roots, controllers follow the regional watering schedule, and crews deadhead, weed, and watch for pests on every visit.',
    tasks: [
      'Weekly mowing at a taller summer height',
      'Controllers set to the Stage 1 schedule',
      'Deadheading and weeding on every visit',
      'Hedges shaped after a nest check',
      'Pest and drought-stress monitoring',
    ],
    media: MEDIA.sprinkler,
  },
  {
    id: 'fall',
    name: 'Fall',
    months: 'September to November',
    startMonth: 8,
    tint: '#f2e9da',
    headline: 'Get ahead of the rain.',
    body: 'September is the best window on the coast to repair a lawn. Then the leaves come down, the sprinklers are blown out, and drains are cleared before the long wet season.',
    tasks: [
      'Aeration and overseeding in September',
      'Leaf cleanup, repeated through the drop',
      'Irrigation blow-out after October 15',
      'Perennials cut back, bulbs planted',
      'Catch basins and drains cleared',
    ],
    media: MEDIA.frost,
  },
  {
    id: 'winter',
    name: 'Winter',
    months: 'December to February',
    startMonth: 11,
    tint: '#e7ecee',
    headline: 'Shape what grows next.',
    body: 'With the leaves off, structure is easy to see. Trees and shrubs are pruned while dormant, storm debris is cleared, and next year’s improvements are planned and priced.',
    tasks: [
      'Dormant pruning of trees and shrubs',
      'Storm and windfall cleanup',
      'Moss and drainage checks on lawns',
      'Visits every two weeks or monthly',
      'Next year’s enhancement plan and budget',
    ],
    media: MEDIA.pruning,
  },
]

export const TRIGGERS = [
  { value: 'Weekly', label: 'Same crew, April to October' },
  { value: '12 equal', label: 'Monthly payments, all year' },
  { value: 'May 1', label: 'Watering rules built into controllers' },
  { value: 'Photos', label: 'Visit notes after every visit' },
]

export const INTRO = {
  statement:
    'A good landscape isn’t finished on the day it’s planted. It’s kept. The lawn is cut at the right height for the month, the beds are edged before anyone notices they need it, and the sprinklers know it rained last night. That’s the work we do, week after week, at homes, stratas, and commercial sites.',
  points: [
    {
      title: 'One crew that knows the site',
      body: 'The same crew lead visits on the same day each week, so the little things, like the bed that floods or the shrub a resident loves, are remembered rather than rediscovered.',
    },
    {
      title: 'A plan written for the year',
      body: 'Every property gets a season-by-season scope: what happens each visit, when the big jobs land, and what it all costs, agreed in writing before the first mow.',
    },
    {
      title: 'Proof you don’t have to ask for',
      body: 'After each visit you get short notes with photos: what was done, what we noticed, and what comes next. Strata councils can forward them straight to owners.',
    },
  ],
}

export const SERVICES = [
  {
    id: 'lawn',
    name: 'Lawn care',
    metric: 'Apr–Oct',
    metricLabel: 'Weekly mowing season',
    tagline: 'Mowing, edging, aeration, overseeding, and feeding',
    body: 'Lawns are cut with sharp blades at a height set for the month, edged on every visit, aerated where the soil is compacted, and overseeded in early fall when coastal turf recovers fastest.',
    media: MEDIA.mowing,
  },
  {
    id: 'beds',
    name: 'Garden beds',
    metric: 'Mar–Nov',
    metricLabel: 'Active bed season',
    tagline: 'Weeding, mulch, planting, and seasonal colour',
    body: 'Beds are weeded by hand, topped with mulch to hold moisture, and refreshed with plants chosen for each spot’s sun, shade, and drainage, from new perennials to spring and fall colour.',
    media: MEDIA.planting,
  },
  {
    id: 'pruning',
    name: 'Pruning & hedges',
    metric: 'Dec–Feb',
    metricLabel: 'Dormant pruning window',
    tagline: 'Structural pruning, hedge shaping, and shrub care',
    body: 'Trees and shrubs are pruned for structure while dormant and shaped through the growing season. Before any summer hedge work, crews check for active nests, which BC law protects.',
    media: MEDIA.hedge,
  },
  {
    id: 'irrigation',
    name: 'Irrigation',
    metric: 'May 1',
    metricLabel: 'Watering restrictions begin',
    tagline: 'Start-up, audits, repairs, smart controllers, and blow-outs',
    body: 'Each spring every zone is started, inspected, and repaired. Controllers are programmed to the Metro Vancouver watering schedule, and in October lines are blown out before the first freeze.',
    media: MEDIA.sprinkler,
  },
  {
    id: 'hardscape',
    name: 'Patios & hardscape',
    metric: '150 mm',
    metricLabel: 'Compacted base under every patio',
    tagline: 'Paver patios, walkways, retaining walls, and steps',
    body: 'Patios, paths, and low walls are built from the ground up: excavated, laid on a compacted gravel base with drainage planned in, and finished with edging that keeps them square for years.',
    media: MEDIA.patio,
  },
  {
    id: 'cleanup',
    name: 'Seasonal cleanups',
    metric: 'Oct–Nov',
    metricLabel: 'Peak leaf drop on the coast',
    tagline: 'Spring and fall cleanups, leaves, and storm debris',
    body: 'Leaves are cleared in rounds as they fall, not once at the end, so lawns don’t smother and drains stay open. Green waste goes to a composting facility, not the landfill.',
    media: MEDIA.trimming,
  },
]

export const PROCESS = [
  {
    title: 'Site walk',
    body: 'A crew lead walks the property with you, maps the lawns, beds, hedges, and irrigation zones, and notes what isn’t working.',
  },
  {
    title: 'Written scope',
    body: 'You get a season-by-season plan: tasks per visit, timing for the big jobs, and one fixed price. Nothing starts until it’s agreed.',
  },
  {
    title: 'A fixed route',
    body: 'Your site joins a weekly route with the same crew and the same day, so residents and staff know when to expect us.',
  },
  {
    title: 'Visit notes',
    body: 'After each visit, short notes with photos are emailed to your contact: what was done, what we noticed, what’s next.',
  },
  {
    title: 'Season review',
    body: 'Every fall we walk the site again and propose next year’s improvements, priced in time for budgets and AGMs.',
  },
]

export const PLANS = [
  {
    id: 'care-plan',
    name: 'Year-round care plan',
    tagline: 'One plan, one price, every season.',
    summary:
      'Weekly visits through the growing season and regular winter visits, all built into a fixed annual price and split into 12 equal monthly payments.',
    features: [
      'Weekly visits April to October, every two weeks in winter',
      'Spring and fall cleanups, pruning, and bed care included',
      'Irrigation start-up and fall blow-out included',
      'Photo visit notes and a yearly season review',
    ],
    cta: 'Quote a care plan',
    featured: true,
  },
  {
    id: 'projects',
    name: 'Projects & installs',
    tagline: 'A fixed quote before the first shovel.',
    summary:
      'New planting, lawn renovation, irrigation installs, and patios are quoted as a project, itemized line by line so you can see exactly what you’re paying for.',
    features: [
      'Itemized, fixed-price written quote',
      'A simple plan drawing before work begins',
      'Plant and workmanship warranty terms written into the quote',
      'One-off spring or fall cleanups quoted per visit',
    ],
    cta: 'Quote a project',
  },
]

export const STANDARDS = [
  {
    title: 'Same crew, same day',
    body: 'Fixed weekly routes mean familiar faces and a predictable schedule. If weather moves a visit, your contact hears about it before the day.',
  },
  {
    title: 'Watering by the rules',
    body: 'Controllers are set to the regional lawn-watering schedule from May 1 to October 15 and adjusted when restrictions change stage.',
  },
  {
    title: 'Quiet where it counts',
    body: 'Battery-powered blowers and trimmers are used where bylaws or residents ask for quiet, and noisy work keeps to permitted hours.',
  },
  {
    title: 'Green waste, handled',
    body: 'Clippings, leaves, and prunings are hauled to composting facilities. Nothing is left in bags by the curb.',
  },
]

// SAMPLE TESTIMONIALS: placeholders written for this demo build.
// Replace every entry with real, attributable client reviews before launch.
export const TESTIMONIALS = [
  {
    quote:
      'The visit notes changed our council meetings. Instead of arguing about whether the hedges were done, we just look at the photos.',
    name: 'Anita W.',
    role: 'Strata council treasurer, Burnaby',
  },
  {
    quote:
      'Our lawn came back after one September overseed. They told us why it was thin, fixed the drainage, and it’s held up since.',
    name: 'Graham P.',
    role: 'Homeowner, North Vancouver',
  },
  {
    quote:
      'Twelve equal payments made the landscaping line the easiest part of our annual budget to approve.',
    name: 'Leah M.',
    role: 'Property manager, Surrey',
  },
  {
    quote:
      'Same crew every Thursday for two years. Our tenants know them by name, and the entrance planters always look fresh.',
    name: 'Victor C.',
    role: 'Retail plaza owner, Richmond',
  },
  {
    quote:
      'They caught a broken irrigation head during start-up that had been flooding a bed for a season. That alone covered the visit.',
    name: 'Sandra K.',
    role: 'Townhouse complex manager, Coquitlam',
  },
]

export const FAQS = [
  {
    q: 'What happens on a regular maintenance visit?',
    a: 'Lawns are mowed, edged, and trimmed; beds are weeded; paths and patios are blown clean; and the crew checks irrigation, plant health, and anything that needs attention. Seasonal work such as pruning, aeration, and cleanups is added on the dates in your plan.',
  },
  {
    q: 'How often will a crew visit?',
    a: 'Weekly from April to October while the grass is growing, then every two weeks through the winter months. Smaller residential properties can choose a bi-weekly summer schedule instead.',
  },
  {
    q: 'How does pricing work?',
    a: 'Year-round care plans have one fixed annual price, paid in 12 equal monthly payments. Projects such as new planting, patios, or irrigation installs get an itemized, fixed-price written quote before any work starts.',
  },
  {
    q: 'Do you follow Metro Vancouver watering restrictions?',
    a: 'Yes. From May 1 to October 15, irrigation controllers are programmed to the regional lawn-watering schedule, and we reprogram them if the restriction stage changes. Rain sensors are recommended on every system.',
  },
  {
    q: 'When is the best time to repair a lawn?',
    a: 'Early fall. In September the soil is still warm and the rain is returning, so aeration and overseeding take hold quickly. Spring is the second-best window.',
  },
  {
    q: 'Do you trim hedges during nesting season?',
    a: 'Only after a nest check. Active bird nests are protected under BC law, so crews look before cutting between spring and late summer and leave any occupied section until the nest is empty. Heavy pruning is scheduled for late summer or winter.',
  },
  {
    q: 'Which areas do you service?',
    a: 'Vancouver, Richmond, Burnaby, New Westminster, North and West Vancouver, Coquitlam, Port Coquitlam, Port Moody, Surrey, White Rock, Delta, and Langley.',
  },
  {
    q: 'How do I get a quote?',
    a: 'Fill in the quote form on this page or call 604-123-7669. We’ll book a free site walk, then send a written scope and a fixed price.',
  },
]
