# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

React (Vite) with Framer Motion and Lenis, prerendered to static HTML at build time, user-specified to mirror `../snow/`. Served at the domain root `https://toptierwebsites.ca/` by the Cloudflare Worker `toptierwebsites-home`. The project form posts nowhere yet (`src/submitProject.js` is a stub).

## Users

Owners and managers of local service businesses: trades and home services (electrical, roofing, landscaping, paving, snow removal and similar), plus clinics, salons, studios and professional firms. They are good at the work, busy, and usually invisible or dated online. They want more booked jobs without learning web jargon, and they judge an agency on whether it looks like it can make them look established.

## Product Purpose

Top Tier Websites is a two-person web studio in Vancouver, BC. It designs, builds and runs websites for service businesses, makes them findable on Google and in AI answers, and automates the follow-up that turns enquiries into booked work. The homepage's job is to earn a project enquiry (short brief form) or a discovery call.

## Positioning

A designer and a developer who build every site by hand as fast, prerendered code (not a page-builder template), with search and AI-answer visibility engineered in from the first line, and automations that keep working after launch. The proof is public: full concept sites for local trades, live on the same domain.

## Operating Context

- Services: custom website design and build; SEO and AI-search visibility (ChatGPT, Perplexity, Google AI answers); AI automations (lead follow-up, quote intake, booking, review requests); care plan (hosting, edits, monitoring, reports).
- Process: Call, Plan, Design, Build, Launch, Grow. No timeline is promised on the page.
- Pricing: not shown. Every project gets a fixed quote after a call.
- Primary action: project brief form; secondary: book a call (booking link to come; falls back to email).
- Contact (placeholders, in `src/config.js`): hello@toptierwebsites.ca, 604 placeholder phone.
- Based in Vancouver, BC, Canada. Legal/SEO name: "Top Tier Websites". No street address shown.

## Capabilities and Constraints

- SEO targets: Vancouver web design; trades and contractor web design; AI-search optimization; AI automation for small business.
- The root Worker owns `/`, `/robots.txt`, `/llms.txt`, `/favicon.ico` and the http/www canonical redirects; industry sites keep their own `/<slug>*` routes.
- Undecided: booking link, real phone, real inbox, form backend.

## Brand Commitments

- Name and wordmark: "Top Tier Websites". Own logo mark, favicon set and OG image (none existed before).
- Visual reference pinned by the user: match the design, feel and craft level of huehaus.design, without copying its copy, name, logo, imagery or case studies.
- Palette pinned by the user: cream ground, deep evergreen ink, signal orange and black slabs.
- Voice: bold and plain-spoken. Short confident lines, no jargon; talks like a busy owner talks.

## Evidence on Hand

- Founders:
  - Kevin, developer. Confirmed facts: worked at Shopify for 2 years; full-stack developer; 8 years building high-performing, SEO-optimized websites; now focused on AI-search optimization and AI automations.
  - Nick, designer. Role-only bio by the user's choice: no years, employers or credentials.
- The founders appear on the site as animated voxel characters (src/founderScene.js), drawn from their photos for likeness. Their real photos are not published, by the user's choice.
- Concept sites built by the studio for illustrative trade businesses: `/snow/` live; ten more in progress (electrical, drywall, excavation, tile, flooring, paving, landscaping, pressure-washing, garage-doors, roofing). They are concept builds, not client work, and must be labelled that way.
- Real reviews exist but are not handed over yet: the reviews section stays hidden until they are added to `src/content.js`.
- No client names, results, ROI figures, awards or counts may be invented.

## Product Principles

1. Show the work, label it honestly: concept builds are proof of craft, never posed as clients.
2. Plain words over agency jargon; every claim is one a visitor could check.
3. Found, chosen, booked: design, search and automation sell as one system.
4. Fixed quotes, no surprises: pricing honesty without publishing prices.
5. The site itself is the demo: fast, prerendered, accessible, crawlable.

## Accessibility & Inclusion

WCAG 2.2 AA: contrast, keyboard paths, visible focus, reduced-motion support (all scroll-scrubbed effects resolve to their end state).
