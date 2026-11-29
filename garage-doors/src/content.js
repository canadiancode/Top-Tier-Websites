import { MEDIA } from './config'

export const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Inspection', href: '#inspection' },
  { label: 'Plans', href: '#plans' },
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
  'Maple Ridge',
]

export const PROPERTY_TYPES = [
  'Strata / condo parkade',
  'Warehouse / distribution',
  'Industrial / manufacturing',
  'Retail / commercial',
  'Auto dealer / service shop',
  'Office / mixed-use',
  'Municipal / institutional',
  'Other',
]

export const SERVICE_NEEDS = [
  'Emergency repair',
  'Planned maintenance',
  'Parkade gate or door',
  'Loading dock',
  'New door, gate or operator',
  'Not sure yet',
]

export const PROOF = [
  { value: '24/7', label: 'Emergency dispatch, every day' },
  { value: 'All makes', label: 'Doors, gates and operators' },
  { value: '7-point', label: 'Check on every planned visit' },
  { value: 'Photo report', label: 'Sent after each service' },
]

export const INTRO = {
  statement:
    'A commercial door is a machine that lifts several hundred kilograms on a pair of steel springs, sometimes hundreds of times a day. When it stops, trucks queue, residents can’t get out of the parkade, and the building sits open overnight. We keep that machine balanced, adjusted and documented, so it keeps working and quits only on a schedule you chose.',
  points: [
    {
      title: 'Doors, gates and the parts between',
      body: 'Sectional and rolling steel doors, parkade grilles, swing and slide gates, operators, fob readers and loop detectors. One crew looks after the whole opening, not just the panel.',
    },
    {
      title: 'Repairs that start with a cause',
      body: 'A snapped cable usually means a worn drum or a door out of balance. We fix the failure, find what caused it, and write both down so it doesn’t happen again next month.',
    },
    {
      title: 'Records your council can use',
      body: 'Every visit ends with a photo report: what we tested, what we adjusted, what is wearing out and roughly when it will need money. It gives you a maintenance history and a budget line.',
    },
  ],
}

export const SERVICES = [
  {
    id: 'repair',
    name: 'Emergency door repair',
    spec: '24/7',
    specLabel: 'Broken springs, snapped cables, doors off their tracks',
    body: 'A door stuck open is a security problem, and one stuck shut stops your operation. Our trucks carry common springs, cables, rollers and operator boards, so most failures are made safe and running on the first visit.',
    media: MEDIA.repair,
  },
  {
    id: 'parkade',
    name: 'Parkade doors & gates',
    spec: '300+',
    specLabel: 'Cycles a day at a busy strata parkade entrance',
    body: 'High-cycle springs, tuned closing speeds, and safety eyes and edges tested at every visit. We also look after fobs, remotes, loop detectors and the exit gate, so residents get in and the building stays closed behind them.',
    media: MEDIA.parkade,
  },
  {
    id: 'dock',
    name: 'Loading dock doors',
    spec: '50–100',
    specLabel: 'Openings a day on a working dock door',
    body: 'Sectional and rolling dock doors, seals, bumpers and levelers. We schedule maintenance around your shipping windows, and we straighten or replace struck sections and tracks before a bent rail becomes a jammed door.',
    media: MEDIA.dock,
  },
  {
    id: 'gates',
    name: 'Gates & steel fabrication',
    spec: 'Welded',
    specLabel: 'Steel gates, cages and fencing built to fit',
    body: 'Swing, slide and cantilever vehicle gates, parkade separation fencing, bike rooms and storage cages. We fabricate in steel, fit on site, and automate with operators that monitor their own safety sensors.',
    media: MEDIA.weld,
  },
  {
    id: 'install',
    name: 'New doors & operators',
    spec: 'UL 325',
    specLabel: 'Operators and gate systems built to the North American safety standard',
    body: 'Replacement sectional, rolling steel, high-speed and fire-rated doors, along with operator upgrades and access control. Each project gets a site measure and a fixed written quote first. Any new wiring is done under the proper electrical permit.',
    media: MEDIA.shop,
  },
]

export const PROCESS = [
  {
    title: 'Call or request',
    body: 'Tell us what’s happening. If a door is stuck open, damaged or unsafe, it goes to the emergency queue right away. Anything else gets booked.',
  },
  {
    title: 'Make it safe',
    body: 'On site, the opening is secured first: power locked out, the door blocked or lowered under control, and the area kept clear around the springs.',
  },
  {
    title: 'Survey every opening',
    body: 'Each door and gate gets an ID, a photo and a cycle count, all logged on a door map we keep for your building.',
  },
  {
    title: 'Fixed written quote',
    body: 'You get the price before any work starts. If we find more, we send photos and a revised number for approval before touching it.',
  },
  {
    title: 'Report and reminder',
    body: 'After the work, a photo report goes out with readings and next-due items. We’ll remind you before the next visit is due.',
  },
]

// The seven-point planned-maintenance check shown in the rising-door section.
export const CHECKS = [
  {
    id: 'springs',
    title: 'Springs & shaft',
    body: 'Spring wind, wear and rust checked; door balance tested with the operator disconnected.',
  },
  {
    id: 'cables',
    title: 'Cables & drums',
    body: 'Lift cables checked for fraying, drums for grooving, and both sides for even tension.',
  },
  {
    id: 'rollers',
    title: 'Rollers & hinges',
    body: 'Worn rollers flagged, hinges tightened, and moving parts cleaned and lubricated.',
  },
  {
    id: 'tracks',
    title: 'Tracks & fasteners',
    body: 'Rails checked for bends and plumb, and anchors and brackets torqued back to spec.',
  },
  {
    id: 'eyes',
    title: 'Safety eyes & reversal',
    body: 'Photo eyes aligned, then a reversal test against an obstruction is recorded.',
  },
  {
    id: 'operator',
    title: 'Operator & limits',
    body: 'Open and close limits, force settings, brake and emergency release all tested.',
  },
  {
    id: 'seals',
    title: 'Seals & bottom edge',
    body: 'Weatherstrip and bottom seal checked for gaps that let in rain, debris and pests.',
  },
]

export const PLANS = [
  {
    id: 'annual',
    name: 'Annual Check',
    fit: 'Under 25 cycles a day',
    tagline: 'For low-traffic doors and back gates.',
    summary: 'One full seven-point inspection a year, timed before the wet season, with a photo report and a parts forecast.',
    features: [
      'One planned visit per door, per year',
      'Seven-point check and safety reversal test',
      'Priority booking for repairs',
      'Fixed per-door rate, quoted after a survey',
    ],
    cta: 'Quote annual',
  },
  {
    id: 'twice',
    name: 'Twice-Yearly',
    fit: '25 to 100 cycles a day',
    tagline: 'The usual fit for strata parkades and busy docks.',
    summary:
      'Spring and fall visits catch worn rollers, stretched cables and drifting limits before they turn into an emergency call.',
    features: [
      'Two planned visits per door, per year',
      'Everything in Annual Check',
      'Plan rates on any repair parts and labour',
      'Door map and service history for your building',
    ],
    cta: 'Quote twice-yearly',
    featured: true,
  },
  {
    id: 'quarterly',
    name: 'Quarterly Fleet',
    fit: 'Over 100 cycles a day',
    tagline: 'For high-cycle openings and multi-site portfolios.',
    summary:
      'Four visits a year, with wear parts swapped on a forecast rather than after they fail. One schedule and one invoice for every site.',
    features: [
      'Four planned visits per door, per year',
      'Everything in Twice-Yearly',
      'Scheduled replacement of springs and cables',
      'Portfolio reporting across all your sites',
    ],
    cta: 'Quote quarterly',
  },
]

// Spring ratings used by the cycle gauge. Ratings are industry norms; real life varies with door weight and upkeep.
export const SPRING_RATINGS = [10000, 25000, 50000, 100000]

export const STANDARDS = [
  {
    title: 'Safety first, then speed',
    body: 'Springs store a lot of energy, so every job starts with lockout and a controlled door. Getting there fast only matters if the crew works safely once they arrive.',
  },
  {
    title: 'No surprise invoices',
    body: 'The quoted price is the price. If we find more, you’ll get photos and a number to approve before we do it. Plan members get plan rates on any repair.',
  },
  {
    title: 'All makes, one crew',
    body: 'Doors, gates, operators and access control from different manufacturers, all looked after by one team, so you don’t have to coordinate three contractors.',
  },
  {
    title: 'A history for every door',
    body: 'Cycle counts, readings and photos are kept per opening, so the next tech, your council or your insurer can see what was done and when.',
  },
]

// SAMPLE TESTIMONIALS: placeholders written for this demo build.
// Replace every entry with real, attributable client reviews before launch.
export const TESTIMONIALS = [
  {
    quote:
      'Our parkade door broke a spring at 11 p.m. on a Friday. It was secured that night and running by morning, and the report explained why the spring had gone.',
    name: 'Grace W.',
    role: 'Strata manager, Burnaby',
  },
  {
    quote:
      'Twelve dock doors, and the tech works around our trailer schedule. We haven’t had a door down during a shipping window since we signed up.',
    name: 'Tom B.',
    role: 'Warehouse operations lead, Delta',
  },
  {
    quote:
      'The door map changed our budget meetings. Council can see which openings are wearing out and plan for them a year ahead.',
    name: 'Anita P.',
    role: 'Council treasurer, Richmond',
  },
  {
    quote:
      'They found the reason our gate kept reversing: a loop detector, not the operator. That saved us the replacement another company had quoted.',
    name: 'Kevin M.',
    role: 'Property manager, North Vancouver',
  },
  {
    quote:
      'They built and fitted the separation fencing and bike cage for our new building, then put the gates on the same maintenance plan.',
    name: 'Sandra L.',
    role: 'Building operator, Surrey',
  },
]

export const FAQS = [
  {
    q: 'Our door is stuck open. What should we do?',
    a: 'Keep people and vehicles clear of it and don’t force it with the operator. Call 604-123-7669. A door that won’t close is triaged as an emergency, and the crew’s first job is to secure the opening.',
  },
  {
    q: 'Is it safe to run a door with a broken spring?',
    a: 'No. Without the spring, the full weight of the door sits on the operator and cables, and it can drop suddenly. Leave it where it is, disconnect power if you safely can, and call us.',
  },
  {
    q: 'How often should a commercial door be serviced?',
    a: 'It depends on how often the door cycles. Under about 25 a day, once a year is usually enough. Busy parkade and dock doors do better twice a year, and anything over 100 cycles a day should be looked at quarterly.',
  },
  {
    q: 'What does a maintenance visit include?',
    a: 'Our seven-point check covers springs and shaft, cables and drums, rollers and hinges, tracks and fasteners, safety eyes and reversal, operator limits and force, and seals. You get a photo report afterwards.',
  },
  {
    q: 'Do you inspect and drop-test rolling fire doors?',
    a: 'Yes. Rolling fire doors need an inspection and drop test at least once a year. We test them, reset them and give you the record your fire inspector will ask for.',
  },
  {
    q: 'Which brands of doors, gates and operators do you service?',
    a: 'All the common commercial makes of sectional and rolling doors, gate operators and access control. If a part is obsolete, we’ll quote a compatible replacement or an upgrade.',
  },
  {
    q: 'How do I get a quote?',
    a: 'Use the form on this page or call 604-123-7669. Planned-maintenance and installation quotes start with a site survey, and you get a fixed written price before any work begins.',
  },
]
