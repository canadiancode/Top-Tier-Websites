// All page copy lives here. Everything is factual: no invented clients, results or reviews.

export const HERO = {
  title: ['Websites that make you', 'the obvious call.'],
  lede: 'We design, build and run fast websites for service businesses. Built to show up on Google and in AI answers, and to turn visitors into booked jobs.',
  meta: ['Web design, search + AI automation', 'For service businesses', 'Vancouver, BC', '49.28° N  123.12° W'],
}

// The three-beat system: what every site we build has to do.
export const SYSTEM = [
  {
    word: 'Found',
    line: 'Show up when they search.',
    body: 'Rank on Google and get named in ChatGPT, Perplexity and Google’s AI answers. Clean code, real structured data, and pages written the way people actually search.',
  },
  {
    word: 'Chosen',
    line: 'Look like the safe pick.',
    body: 'People decide in seconds whether you look established. A site that looks the part makes you the obvious choice before you’ve said a word.',
  },
  {
    word: 'Booked',
    line: 'Turn visits into jobs.',
    body: 'Quote forms that ask the right questions, instant replies and follow-ups that never forget. Enquiries keep moving while you’re out on a job.',
  },
]

export const STATEMENT = 'You’re great at the work. Online, nobody can tell. We fix that part.'

export const ABOUT =
  'Top Tier Websites is a two-person studio in Vancouver: Nick designs, Kevin builds. Every site is designed for one business and coded by hand. No page builders and no account managers. You talk directly to the two people doing the work.'

export const SERVICES = [
  {
    id: 'websites',
    word: 'Websites',
    name: 'Web design + build',
    body: 'A custom site designed around how your customers choose: what you do, where you work, why you, and one clear way to ask for a quote.',
    includes: ['Custom design', 'Hand-coded, prerendered build', 'Copy for every page', 'Quote and booking forms', 'Tested on phones, tablets + desktop'],
    builtFor: 'Owners whose site is out of date, slow, or missing.',
    price: 'Fixed quote, set by your pages, copy and forms',
    tone: 'green',
  },
  {
    id: 'search',
    word: 'Search',
    name: 'SEO + AI-search visibility',
    body: 'We make your business easy for Google and AI assistants to read, trust and recommend, for the services and areas you actually want work in.',
    includes: ['Technical SEO + speed', 'Service and area pages', 'Structured data on every page', 'llms.txt + AI crawler access', 'Google Business Profile tune-up'],
    builtFor: 'Businesses that should be the first name in their area.',
    price: 'Fixed quote, set by your service areas and pages',
    tone: 'paper',
  },
  {
    id: 'automations',
    word: 'Automate',
    name: 'AI automations',
    body: 'Everything between a form fill and a booked job: fast replies, follow-ups, reminders and review requests that run on their own.',
    includes: ['Instant enquiry replies', 'Quote intake + lead routing', 'Booking + reminders', 'Review requests after a job', 'CRM, email + SMS hookups'],
    builtFor: 'Teams losing leads to slow replies and busy days.',
    price: 'Fixed quote, set by the workflows you need',
    tone: 'black',
  },
  {
    id: 'care',
    word: 'Care',
    name: 'Care plan: hosting + updates',
    body: 'Hosting, edits, monitoring and a plain-English monthly report on what’s working, so the site keeps earning instead of going stale.',
    includes: ['Hosting + SSL', 'Content edits', 'Speed + uptime monitoring', 'Search + AI visibility checks', 'Monthly report'],
    builtFor: 'Owners who want it handled, not another login.',
    price: 'Monthly, quoted up front',
    tone: 'orange',
  },
]

// Concept builds: complete sites for made-up businesses in real local trades.
// Set live: true (and add a capture with `node scripts/capture-work.mjs <slug>`) once a site is deployed.
export const WORK = [
  { slug: 'snow', name: 'Snow Removal Company', trade: 'Commercial + strata snow removal', live: true },
  { slug: 'electrical', name: 'Electrical Company', trade: 'Electrician', live: true },
  { slug: 'roofing', name: 'Roofing & Siding Company', trade: 'Roofing + siding', live: true },
  { slug: 'landscaping', name: 'Landscaping Company', trade: 'Landscaping', live: true },
  { slug: 'paving', name: 'Asphalt & Paving Company', trade: 'Asphalt + paving', live: true },
  { slug: 'drywall', name: 'Drywall & Mudding Company', trade: 'Drywall + finishing', live: false },
  { slug: 'excavation', name: 'Excavation Company', trade: 'Excavation', live: false },
  { slug: 'tile', name: 'Tile & Stone Company', trade: 'Tile + stone', live: false },
  { slug: 'flooring', name: 'Flooring Company', trade: 'Flooring', live: false },
  { slug: 'pressure-washing', name: 'Pressure Washing Company', trade: 'Pressure washing', live: false },
  { slug: 'garage-doors', name: 'Garage Door & Gate Company', trade: 'Garage doors + gates', live: false },
]

export const VALUES = [
  {
    title: 'Look established on day one',
    body: 'Customers compare a few tabs before they call. Your site should be the one that looks like it has been around for years, even if you started last spring.',
    tone: 'orange',
    glyph: ['...##...', '..####..', '.######.', '########', '#.#..#.#', '#.#..#.#', '#.#oo#.#', '########'],
  },
  {
    title: 'Built to be found',
    body: 'Prerendered pages, structured data and the files AI crawlers look for. The unglamorous details that decide who gets recommended.',
    tone: 'black',
    glyph: ['..####..', '.######.', '##.oo.##', '##.oo.##', '.######.', '..####..', '...##...', '...##...'],
  },
  {
    title: 'Fixed quotes, no surprises',
    body: 'One price, agreed before we start, for exactly what’s in the plan. If the plan changes, the quote is agreed again before any extra work.',
    tone: 'green',
    glyph: ['########', '#......#', '#.####.#', '#......#', '#.####.#', '#......#', '#..oo..#', '########'],
  },
  {
    title: 'Talk to the people doing the work',
    body: 'Nick designs your site and Kevin builds it. You deal with them directly, start to finish, not with a ticket queue.',
    tone: 'fog',
    glyph: ['######..', '#....#..', '######..', '.#......', '..oooooo', '..o....o', '..oooooo', '......o.'],
  },
]

export const PROCESS = [
  { step: 'Call', body: 'A short call about what you do, who you do it for, and what isn’t working online.' },
  { step: 'Plan', body: 'A written plan: pages, search targets, automations, a fixed quote and a launch date.' },
  { step: 'Design', body: 'Nick designs the site around how your customers choose. You review real pages, not mood boards.' },
  { step: 'Build', body: 'Kevin codes it by hand: fast, prerendered, and tested on every major browser, phone and tablet.' },
  { step: 'Launch', body: 'We connect your domain, set up Google’s search tools and AI-crawler access, and switch it on.' },
  { step: 'Grow', body: 'Care plan, automations, and a monthly look at calls, form fills and rankings.' },
]

export const FOUNDERS = [
  {
    id: 'nick',
    name: 'Nick',
    role: 'Designer',
    photo: 'nick',
    bio: 'Nick designs every site we ship: the brand, the layout and the interface, down to the last button. Each design starts from one question: what does your customer need to see before they pick up the phone?',
    knowsAbout: ['Web design', 'Brand identity', 'UI design'],
  },
  {
    id: 'kevin',
    name: 'Kevin',
    role: 'Developer',
    photo: 'kevin',
    bio: 'Kevin is a full-stack developer who has spent eight years building fast, search-optimized websites, including two years at Shopify. Today he focuses on getting businesses found in AI search, and on the automations that turn enquiries into booked work.',
    knowsAbout: ['Full-stack web development', 'Search engine optimization', 'AI-search optimization', 'AI automation'],
  },
]

// Real, attributable reviews only. Add objects like:
// { quote: '…', name: 'First L.', business: 'Business name', url: 'https://…' }
// The section stays hidden while this list is empty.
export const REVIEWS = []

export const FAQS = [
  {
    q: 'How much does a website cost?',
    a: 'Every project gets a fixed quote after a short call. The price depends on how many pages you need, whether we write the copy, and which automations you want. You see the full number in your plan before any work starts.',
  },
  {
    q: 'How long does a project take?',
    a: 'It depends on the scope and on how quickly we get your content and photos. Your plan includes a launch date, and we work back from it.',
  },
  {
    q: 'What is AI-search optimization?',
    a: 'More people now ask ChatGPT, Perplexity or Google’s AI answers who to hire. Those tools recommend businesses they can read and trust. We make your site easy for them: clear service pages, structured data, fast prerendered HTML, an llms.txt file and open access for AI crawlers.',
  },
  {
    q: 'What can you automate?',
    a: 'The repetitive steps between an enquiry and a booked job: instant replies to form fills, quote intake that sorts and routes leads, booking and reminder messages, review requests after a job, and sending leads into your CRM or inbox.',
  },
  {
    q: 'What kinds of businesses do you work with?',
    a: 'Local service businesses: trades and home services such as electricians, roofers, landscapers and pavers, plus clinics, salons, studios and professional firms. We’re based in Vancouver, BC, and can work with you remotely.',
  },
  {
    q: 'Are the sites in your work section real clients?',
    a: 'No. They’re concept builds: complete sites we designed and coded for made-up businesses in real local trades, so you can judge our work before you hire us. The names, phone numbers and addresses on them are placeholders.',
  },
  {
    q: 'What happens after launch?',
    a: 'That’s up to you. On a care plan we host the site, make your edits, watch speed and uptime, and send a plain-English report each month on what’s working.',
  },
]

export const BUSINESS_TYPES = ['Trades or home services', 'Health or wellness clinic', 'Salon, spa or studio', 'Professional services', 'Something else']
export const NEEDS = ['New website', 'SEO + AI search', 'AI automations', 'Care plan', 'Not sure yet']
