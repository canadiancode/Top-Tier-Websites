# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

React (Vite) with Framer Motion and Lenis, matching the repo's reference build. Static marketing site, prerendered at build time; the quote form posts nowhere yet (an email provider gets wired later).

## Users

Three overlapping buyers across Metro Vancouver and the Lower Mainland:
- Homeowners planning a panel or service upgrade, an EV charger, new lighting, a renovation, or replacing knob-and-tube or aluminum wiring (often because an insurer asked).
- Strata councils and property managers who need common-area and parkade work, EV charging for residents, a service agreement for the building, and an electrical planning report before the regulatory deadline.
- Commercial owners, operators and tenants who need tenant-improvement wiring, maintenance, and fast emergency response.
They judge an electrician on safety and compliance (is it permitted and inspected?), a quote that holds, clean and courteous crews in occupied homes and buildings, and documentation they can hand to an insurer, council or buyer.

## Product Purpose

Electrical Company does residential, strata and commercial electrical work. The site's job is to earn a quote request (form or phone call).

## Positioning

The paperwork is the product: every regulated job runs panel → permit → inspection, and the client gets the record. Load is calculated before anything is sold, the permit is pulled by us (with Technical Safety BC or the city that issues its own), rough-in and final inspections are booked for the client, BC Hydro reconnection is coordinated on service upgrades, and every job closes with a typed panel directory, photos, and the closed permit. Pricing is a written, itemized fixed quote for projects, or one annual rate for buildings on a service agreement.

## Operating Context

- Services: panel and service upgrades; EV charger installation (single-family and multi-unit, with load management); lighting design and installation (interior, exterior, landscape); rewiring and renovation wiring (knob-and-tube, aluminum branch circuits, suites, kitchens); strata and commercial service (maintenance, infrared scans, tenant improvements, 24/7 emergency line for agreement buildings); electrical planning reports for stratas.
- Permits: Technical Safety BC issues most permits; Vancouver, Burnaby, Surrey, North Vancouver and West Vancouver issue their own. Inspections at rough-in (before walls close) and final.
- Strata EPR deadline: December 31, 2026 for Metro Vancouver, Fraser Valley and CRD stratas with five or more lots; December 31, 2028 elsewhere.
- Service area: Vancouver, Richmond, Burnaby, New Westminster, North Vancouver, West Vancouver, Coquitlam, Port Coquitlam, Port Moody, Surrey, Delta, Langley, White Rock.

## Capabilities and Constraints

- Quote form: first name, last name, email, phone (required); property type, project type, city, property size, current panel size, pricing preference, timeline, add-ons, how they heard, message (optional); photo note (reply-by-email; no upload backend). No backend yet.
- All copy is original. Researched companies (see `research.md`) are never named and their wording is never reused.
- No credential, membership, award, years-in-business or review-count claims. Licensing is expressed as process ("permits pulled, inspections booked").

## Brand Commitments

- Name: "Electrical Company".
- Address: 3211 Grant McConachie Way, Richmond, BC V7B 0A4, Canada.
- Phone: 604-123-7669.
- Email: placeholder `hello@electricalcompany.ca` (kept in `src/config.js`).
- Visual direction: the standing direction for this repo, the category standard (premium service brand) executed at full craft. Quality bar: BrightView / Yellowstone Landscape composure with Stripe-level polish. Accent: electric violet #6D28D9 (#B69CFF on dark), chosen to stay distinct from the other sites in this repo.

## Evidence on Hand

- No real testimonials, photos, client lists or certifications. Testimonials are SAMPLE placeholders marked in code and kept out of JSON-LD.
- The closeout report and the panel in the "panel → permit → inspection" sequence are illustrative and labelled "Sample".
- Imagery: free stock video (Pexels, Mixkit), credited in `public/media/CREDITS.md`.

## Product Principles

1. Show the process, not adjectives: permit, inspection, closeout.
2. Calculate before you sell: load first, then the quote.
3. A quote is a promise: written, itemized, fixed unless the scope changes in writing.
4. Occupied spaces: outages scheduled and announced, sites left clean.

## Assumptions (made unattended)

- The business pulls permits as a licensed electrical contractor would; the site describes this as process only.
- A written workmanship warranty is offered on every job; no duration is stated until the owner confirms one.
- The 24/7 emergency line is described as available to buildings on a service agreement, not as a general promise.
- Free on-site estimates for projects; troubleshooting calls are quoted up front.
- Pricing figures are not published; only the pricing approach is.

## Accessibility & Inclusion

WCAG AA contrast; respects `prefers-reduced-motion` (videos fall back to posters, scroll motion becomes static).
