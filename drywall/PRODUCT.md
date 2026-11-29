# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

React (Vite) with Framer Motion and Lenis, prerendered to static HTML, served by a Cloudflare Worker at `/drywall/`. The quote form posts nowhere yet (an email provider will be wired later).

## Users

Three groups across Metro Vancouver and the Lower Mainland:
- Homeowners and condo owners: repairs, basements and suites, renovations, popcorn ceiling removal, Level 5 walls for modern interiors.
- Strata managers and councils: multi-unit repairs after leaks, work in occupied buildings, scheduling around residents.
- Builders, general contractors and commercial project managers: new construction and tenant improvements, priced from drawings, fitted into a trade schedule.
They judge a drywall contractor on how flat the finished wall looks under paint and light, cleanliness in occupied spaces, a price that doesn't move, and timelines that account for drying.

## Product Purpose

Drywall & Mudding Company hangs, tapes, muds and finishes drywall (Level 0 to Level 5), removes popcorn and stipple ceilings, and repairs and texture-matches walls. The site's job is to earn a quote request (form or phone call).

## Positioning

Every quote names the finish level (Gypsum Association GA-214, Levels 0–5) room by room. Level 4 is the standard; Level 5 is recommended for sheen paint, dark colours and raking or critical light. Pre-1990 materials are tested before anything is disturbed. Work is contained and cleaned daily. Each room ends with a raking-light check and a written finish sign-off sent to the owner and painter.

## Operating Context

- Indoor trade, year-round. Drying time drives schedules; heat and air movement are used in the damp West Coast winter.
- Pricing: free estimates; fixed project quotes per square foot, itemised by board type, ceiling height and finish level; repairs priced as a set from photos, usually two short visits (fill, then finish and blend). Strata and commercial priced per unit or from drawings.
- Regulations reflected in copy: WorkSafeBC treats pre-1990 texture and joint compound as suspect; asbestos abatement must be done by a licensed contractor (licensing in force since 1 January 2024). Gypsum is banned from garbage in Metro Vancouver, so offcuts are recycled. Permits (e.g. Surrey basement finishing) are the owner's or GC's to confirm; copy never promises permit outcomes.
- Service areas: Vancouver, Richmond, Burnaby, New Westminster, North Vancouver, West Vancouver, Coquitlam, Port Coquitlam, Port Moody, Surrey, Delta, Langley, White Rock.

## Capabilities and Constraints

- Quote form: first name, last name, email, phone (required); project type, property type, address, city, approximate size, timeline, pricing (fixed project / repair visit), finish level, building age (pre-1990 or not), work needed (multi-select), how they heard about us, message, plus a photo note. No backend yet.
- All copy is original. Research (see `research.md`) informed the trade facts only; no competitor names, sentences, reviews, logos or photos are used.
- No certifications, memberships, awards, years in business, insurance amounts or review counts are claimed.

## Brand Commitments

- Name: "Drywall & Mudding Company".
- Address: 3211 Grant McConachie Way, Richmond, BC V7B 0A4, Canada. Phone: 604-123-7669.
- Email: placeholder `hello@drywallcompany.ca` (kept in `src/config.js`).
- Accent: raspberry #B8235A on light, pale rose #F59AB8 on dark (pink-to-white drying compound). Distinct from every sibling site's accent.
- Visual direction: the category standard (premium trade contractor) executed at full craft; quality bar BrightView / Yellowstone Landscape composure with Stripe-level polish. Chosen by the user as the standing direction for all sites; no direction rounds were run.

## Evidence on Hand

- No real testimonials, client logos, project photos or certifications. Testimonials are SAMPLE placeholders, marked in code and kept out of JSON-LD.
- The finish sign-off card is labelled "Sample".
- Imagery: free Pexels footage, credited in `public/media/CREDITS.md`, provenance embedded.

## Product Principles

1. Show the spec, not adjectives: finish levels, coats, drying, tests.
2. Respect the occupied home: containment and cleanup are part of the offer.
3. A price that doesn't move unless the scope does.
4. Hand the painter a wall they don't have to fix.

## Assumptions (made unattended)

- Office hours Mon–Fri 7:30 a.m. – 5 p.m., Saturday walkthroughs by appointment.
- The company does not hold an asbestos abatement licence; it arranges testing through a licensed surveyor and refers removal to licensed abatement firms.
- Coverage adds White Rock to the shared Lower Mainland city list.
- schema.org type: LocalBusiness + HomeAndConstructionBusiness (no drywall-specific type exists; GeneralContractor would misdescribe a finishing sub-trade).
- Pricing is described as a model (per square foot, set price from photos); no dollar figures are published.

## Accessibility & Inclusion

WCAG AA contrast; respects `prefers-reduced-motion` (videos stay on posters, the raking-light demo jumps straight to its end state, scroll motion is disabled). The raking-light demo is keyboard operable (range input plus radio buttons) and announces its verdict through a polite live region.
