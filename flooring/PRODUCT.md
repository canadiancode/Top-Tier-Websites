# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

React (Vite) with Framer Motion and Lenis, copied from the repo's reference site. Static marketing site, prerendered; the quote form posts nowhere yet (an email provider will be wired later).

## Users

Homeowners (houses and townhomes), condo owners in strata buildings, and small commercial tenants across Metro Vancouver and the Lower Mainland who are replacing carpet or tired floors, finishing a basement, or refinishing hardwood. They compare showrooms on looks and price, but what they fear is a floor that gaps, cups, squeaks, or fails strata approval. Strata owners also answer to a council and to the neighbour below.

## Product Purpose

Flooring Company supplies and installs engineered and solid hardwood, laminate, and luxury vinyl plank, with subfloor prep, stairs and trims, and hardwood sand-and-refinish. The site's job is to book a free in-home measure (form or phone call).

## Positioning

Prep-first and measured: moisture readings, a flatness standard (within 3/16 in over 10 ft), and acclimation (about 48 h for laminate, 3–7 days for hardwood) happen before any board goes down, and are written into an install report. Quotes are per square foot and itemized line by line, with the waste allowance shown. Condo installs come with the strata approval package and sound-rated underlay.

## Operating Context

- Process: samples/showroom → in-home measure (moisture, flatness, takeoff) → itemized quote (+ strata paperwork) → delivery and acclimation → install, cleanup, walkthrough with care guide.
- Install methods: floating click-lock, glue-down, nail-down; 3/8 in expansion gap; staggered joints at least 6 in.
- Pricing models: Supply & install, Install only (customer's material), Sand & refinish. All per square foot from a site measure; stairs per step; board repairs per board.
- Strata: written council approval, sound-rated underlay, elevator bookings and quiet hours.
- Older homes (pre-1990): sheet vinyl, vinyl tile and mastic tested for asbestos per WorkSafeBC before removal; licensed abatement if positive.
- Service areas: Vancouver, Richmond, Burnaby, New Westminster, North Vancouver, West Vancouver, Coquitlam, Port Coquitlam, Port Moody, Surrey, Delta, Langley, White Rock.

## Capabilities and Constraints

- Quote form: first name, last name, email, phone (required); address, city, property type, floor type, approximate area, current floor, type of job, rooms, timeline, how they heard, message (optional); photo note; honeypot. No backend yet.
- Copy is original. Research (`research.md`) drew on several real Lower Mainland flooring companies; none of their names, sentences, reviews, logos or photos are used.

## Brand Commitments

- Name: "Flooring Company".
- Address: 3211 Grant McConachie Way, Richmond, BC V7B 0A4, Canada (presented as showroom and head office).
- Phone: 604-123-7669.
- Email: placeholder `hello@flooringcompany.ca` (to be replaced; kept in `src/config.js`).
- Visual direction: the category standard (premium home-service brand), executed at full craft; quality bar BrightView / Yellowstone-class service brands with Stripe-level polish.

## Evidence on Hand

- No real testimonials, project photos, certifications, memberships or warranty terms exist. Testimonials are SAMPLE placeholders, marked in code and kept out of JSON-LD. The install report is labelled "Sample".
- No claims of certifications (Red Seal, NFCA), awards, years in business, review counts, or warranty lengths.
- Imagery: free stock video from Pexels and Mixkit, credited in `public/media/CREDITS.md`. No free footage of laminate or hardwood actually being laid was found, so the service plates use finished interiors, board fitting, sanding, and trowelled compound.

## Assumptions (decided without asking)

- Showroom hours "Mon–Sat, 9 a.m. to 5 p.m." (placeholder, in config and JSON-LD).
- The Richmond address is the showroom and head office.
- Carpet is not offered (the research showed it is common, but it is left out to keep the offer focused; easy to add to `FLOOR_TYPES`).
- Planner maths uses typical industry figures: waste 8% straight plank, 10% wide plank, 15% herringbone; box coverage 20/24/15 sq ft. These are illustrative.
- Schema type: LocalBusiness + HomeAndConstructionBusiness + HomeGoodsStore (schema.org has no flooring-specific type; HomeGoodsStore covers the supply side).

## Product Principles

1. Prep is the product: show the readings and tolerances, not adjectives.
2. Itemized beats cheap: every line visible, waste allowance included.
3. Condo-aware: speak to strata rules, sound ratings and neighbours.
4. Local: Lower Mainland humidity, winter heating, older housing stock.

## Accessibility & Inclusion

WCAG AA contrast; respects `prefers-reduced-motion` (videos stay on posters, the planner shows the finished room, scroll motion is removed).
