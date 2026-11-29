# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

React (Vite) with Framer Motion and Lenis, prerendered to static HTML, served by a Cloudflare Worker at https://toptierwebsites.ca/garage-doors/. The service request form posts nowhere yet (an email provider will be wired later; see `src/submitQuote.js`).

## Users

Strata property managers and councils (parkade overhead doors and gates are common property the strata must maintain), warehouse and distribution operations leads (loading-dock doors), facility and building operators for retail, office, industrial, auto-dealer and institutional sites across Metro Vancouver and the Lower Mainland. They judge a door contractor on response when something breaks, honest pricing, safety, and records they can show a council, owner or insurer.

## Product Purpose

Garage Door & Gate Company repairs, maintains and installs commercial overhead doors, rolling steel and fire doors, parkade gates, vehicle gates, operators and access control, and loading-dock equipment. The site's job is to earn a service request (form or phone call), either an emergency call or a planned-maintenance/installation quote.

## Positioning

Doors are machines that wear out by cycles. The company services each opening on a schedule matched to its traffic (annual, twice-yearly, quarterly), runs a seven-point check every visit (springs and shaft, cables and drums, rollers and hinges, tracks and fasteners, safety eyes and reversal, operator and limits, seals and bottom edge), and leaves a photo report and door map so the client has a maintenance history and a budget forecast. Emergency service is 24/7. Every job is quoted in writing before work starts; extra findings are photographed and re-quoted for approval.

## Operating Context

- Year-round demand; Lower Mainland rain drives corrosion and debris in tracks; cold snaps raise spring failures.
- Typical traffic: busy strata parkade doors 300+ cycles a day; dock doors 50–100; back gates 10 or fewer.
- Spring ratings: standard 10,000 cycles, high-cycle 25,000 to 100,000.
- Safety and compliance context (phrased as process, never as credentials): ANSI/CAN/UL 325 for operators and gate systems (monitored entrapment protection); electrical work for new operators under the appropriate Technical Safety BC permit; annual inspection and drop test for rolling fire doors (BC Fire Code / NFPA 80); WorkSafeBC lockout practice around springs and operators.
- Service area: Vancouver, Richmond, Burnaby, New Westminster, North and West Vancouver, Coquitlam, Port Coquitlam, Port Moody, Surrey, Delta, Langley, Maple Ridge. Shop and dispatch in Richmond.

## Capabilities and Constraints

- Quote form: first/last name, email, phone (required); company, address, city, property type, service needed, door and gate types, number of openings, timeline, maintenance plan, how they heard, message; photo note (photos requested after first reply, since there is no upload backend). Honeypot field; client-side validation.
- Copy is original. Research (`research.md`) informed the offering; no competitor sentences, names, reviews, logos or photos are used.

## Brand Commitments

- Name: "Garage Door & Gate Company". Address: 3211 Grant McConachie Way, Richmond, BC V7B 0A4, Canada. Phone: 604-123-7669. Email placeholder `hello@garagedoorcompany.ca` (kept in `src/config.js`, `index.html`, `public/llms.txt`).
- Direction: the category standard, executed at full craft (premium service brands such as BrightView and Yellowstone Landscape, with Stripe-level polish), recorded as the standing direction for every site in this repo.
- Accent: signal red #C8102E (safety-stop red), lifted to #FF5A6A on dark.

## Evidence on Hand

- No real testimonials, client logos, photos, certifications, memberships, awards, years in business or review counts. Testimonials are SAMPLE placeholders, marked in code, and kept out of JSON-LD.
- The service report in "From the first call to the final report" is illustrative and labelled "Sample".
- Imagery is free Pexels stock video, credited in `public/media/CREDITS.md`.

## Assumptions (made unattended)

- Office hours shown as Mon–Fri 7 a.m. to 5 p.m. with 24/7 emergency dispatch; confirm real hours.
- "Within one business day" reply promise on the form success state; confirm.
- Maple Ridge added to the service area as a natural Fraser Valley extension for a commercial door contractor; remove if not served.
- Plan names (Annual Check, Twice-Yearly, Quarterly Fleet) and the cycle thresholds (25 and 100 a day) are our recommendation framework, not prices. No dollar figures are published.
- Schema type: `LocalBusiness` + `HomeAndConstructionBusiness` (schema.org has no garage-door-contractor type; `GeneralContractor` would overstate scope and `Locksmith` is the wrong trade).

## Product Principles

1. Show the machine: cycles, springs, safety tests.
2. Records are the product: every visit leaves a report.
3. Price before work, always.
4. Safety first, then speed.

## Accessibility & Inclusion

WCAG AA contrast; respects `prefers-reduced-motion` (video autoplay off, marquee and part pulse stopped; scroll-linked door still follows the user's own scrolling). Keyboard focus is themed; the range input has a value text; the checklist is real list markup in the prerendered HTML.
