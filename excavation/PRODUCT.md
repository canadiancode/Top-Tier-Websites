# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

React (Vite) with Framer Motion and Lenis, prerendered to static HTML; same architecture as the repo's reference site. Static marketing site; the quote form posts nowhere yet (an email provider will be wired later).

## Users

Three groups across Metro Vancouver and the Lower Mainland:
- Custom-home, laneway-house and small multi-family builders and general contractors who need a dependable excavation sub: on time, cut to grade, no surprises with neighbours, inspectors or utilities.
- Homeowners with a defined project: a new basement or laneway house, failing perimeter drains, a garage or slab to remove, a service line to replace. They are anxious about cost overruns and damage to their lot.
- Strata managers and commercial owners with drainage, service-line and site work.

They judge an excavator on safety around utilities and neighbours, a written scope with no surprise extras, a clean site, and paperwork (locate tickets, load tickets) they can hand to an engineer, inspector or buyer.

## Product Purpose

Excavation Company digs, drains, demolishes and grades. The site's job is to earn a site-visit request (form or phone call).

## Positioning

The careful excavator: every dig starts with what's underneath. Locates filed before anything moves (BC 1 Call plus a private locator), walls made safe past 1.2 m, spoil kept back from the edge, backfill in 300 mm compacted lifts, every load of soil ticketed to an approved receiving site, and a dig report at handover. Pricing is a written fixed-scope quote (most jobs) or hourly machine-and-operator time (small or open-ended jobs). Unforeseen rock, water or buried tanks are priced in writing before work continues.

## Operating Context

- Season: digs run year-round but peak spring to fall; wet winters slow bulk earthworks; drainage and service-line repairs are year-round.
- Hours: Monday to Saturday, 7 a.m. to 6 p.m. (assumed).
- Equipment: mini excavators for side yards about 1 m wide, mid-size excavators, skid steers, compactors, tandem dump trucks, hydraulic hammer.
- Regulation phrased as process, never as a credential: BC 1 Call locates (three business days ahead), WorkSafeBC Part 20 practice (sloping, benching or shoring past 1.2 m; spoil set back; engineer's plan next to structures), municipal soil, tree-protection and street-use permits.
- Service areas: Vancouver, Richmond, Burnaby, New Westminster, North Vancouver, West Vancouver, Coquitlam, Port Coquitlam, Port Moody, Surrey, White Rock, Delta, Langley, Maple Ridge.

## Capabilities and Constraints

- Quote form: first and last name, email, phone (required); company, site address, city, project type, property type, approximate size, machine access, timeline, pricing preference, site notes (old foundation, trees, wet ground, possible oil tank, close neighbour), project details, how they heard. Photo upload is a note (reply to the confirmation email with photos). No backend yet.
- All copy is original; researched companies (see `research.md`) are never named, quoted or paraphrased.

## Brand Commitments

- Name: "Excavation Company".
- Address: 3211 Grant McConachie Way, Richmond, BC V7B 0A4, Canada.
- Phone: 604-123-7669.
- Email: placeholder `hello@excavationcompany.ca` (kept in `src/config.js`).
- Visual direction (standing, chosen by the owner for every site in this repo): the category standard executed at full craft. Quality bar: premium service brands such as BrightView and Yellowstone Landscape, with Stripe-level polish.

## Evidence on Hand

- No real testimonials, client logos, project photos, certifications, memberships or years in business. Testimonials are SAMPLE placeholders, marked `// SAMPLE` in `src/content.js`, and kept out of JSON-LD.
- The dig report in the Process section is labelled "Sample" and uses illustrative figures.
- Imagery: free Pexels stock video, credited in `public/media/CREDITS.md`.

## Product Principles

1. Show the ground, not adjectives: depths, sequences, tickets.
2. Safety is a process the visitor can see (locate, bench, shore), not a badge.
3. A written scope beats a cheap number.
4. Respect the neighbours: trees, footings, lanes and streets.

## Accessibility & Inclusion

WCAG AA contrast (lime is used as a fill or on dark grounds only; on light grounds accent text uses the darker `--vis-ink`); respects `prefers-reduced-motion` (videos stop, marquee halts, motion reduced; the scroll-driven dig still follows the user's own scroll). The dig's step text is available to screen readers at every size.

## Assumptions (decided unattended)

- Business hours Monday to Saturday, 7 a.m. to 6 p.m.; no 24/7 emergency line claimed.
- Hourly plan terms (half-day minimum, quarter-hour billing) and the "book a site visit within a week" promise are reasonable defaults for the owner to confirm.
- Schema type: `GeneralContractor` alongside `LocalBusiness` (schema.org has no excavation-specific type; `GeneralContractor` is the most specific fit under `HomeAndConstructionBusiness`).
- Typical depths shown per service (0.3 m strip, 2.4–3 m basements, 1–1.8 m service trenches) are typical ranges, not guarantees.
