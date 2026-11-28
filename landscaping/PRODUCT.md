# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

React (Vite) with Framer Motion and Lenis, copied from the reference build in this repo. Static marketing site, prerendered to HTML at build time; the quote form posts nowhere yet (the owner will wire an email provider later).

## Users

Three groups across Metro Vancouver and the Lower Mainland: homeowners with a yard they want looked after properly; strata councils and property managers responsible for townhouse and condo grounds; and commercial owners or managers of retail plazas, offices, and light industrial sites. All of them judge a landscaper on the same things: does the same crew show up when promised, does the site look cared for between visits, can they see what was done, and is the cost predictable enough to budget for.

## Product Purpose

Landscaping Company provides year-round landscape maintenance (lawns, beds, pruning, irrigation, cleanups) plus projects and installs (planting, lawn renovation, irrigation, paver patios and low walls). The site's job is to earn a request for a free site walk, by form or phone.

## Positioning

Care planned around the coast's growing calendar. Every property gets a written season-by-season scope, a fixed weekly crew and day, photo visit notes after every visit, and one fixed annual price paid in 12 equal monthly payments. Irrigation is programmed to Metro Vancouver's watering restrictions; hedge work in nesting season waits for a nest check; green waste goes to composting.

## Operating Context

- Weekly visits April to October; every two weeks (or monthly) December to March.
- Lower Mainland seasonality: spring start-up and cleanup, summer watering under Stage 1 restrictions (May 1 to Oct 15), September aeration and overseeding, October–November leaf drop and irrigation blow-out, December–February dormant pruning.
- Pricing models: Year-round care plan (fixed annual price, 12 equal monthly payments) and Projects & installs (itemized fixed-price written quote, plan drawing, written warranty terms). One-off cleanups quoted per visit.
- Service areas: Vancouver, Richmond, Burnaby, New Westminster, North Vancouver, West Vancouver, Coquitlam, Port Coquitlam, Port Moody, Surrey, White Rock, Delta, Langley.

## Capabilities and Constraints

- Quote form: first name, last name, email, phone (required); company/strata, address, city, property type, approximate landscaped area, how they heard, plan, services (chips), timeline (chips), message (optional); a note asks for photos by reply email. No backend yet.
- Copy is original. Research (research.md) informed the service mix only; no sentences, names, reviews, or photos from researched companies are used.

## Brand Commitments

- Name: "Landscaping Company".
- Address: 3211 Grant McConachie Way, Richmond, BC V7B 0A4, Canada.
- Phone: 604-123-7669.
- Email: placeholder `hello@landscapingcompany.ca` (kept in `src/config.js` and `index.html`).
- Visual direction (standing, chosen by the owner for every site in this repo): the category standard executed at full craft. Quality bar: premium service brands such as BrightView and Yellowstone Landscape, with Stripe-level marketing polish.

## Evidence on Hand

- No real testimonials, client logos, photos, certifications, memberships, insurance figures, or years in business. Testimonials are SAMPLE placeholders, marked in code and visibly on the page, and kept out of JSON-LD.
- The visit-notes card in "How it works" uses illustrative data and is labelled "Sample".
- Imagery: free Pexels footage, credited in `public/media/CREDITS.md`.

## Product Principles

1. Show the calendar, not adjectives: months, dates, and rules are the proof.
2. Same crew, same day, written down.
3. Predictable cost beats cheap cost.
4. Local rules are part of the job: watering restrictions, nesting season, noise hours.

## Assumptions (made unattended)

- Residential, strata, and commercial are all served; strata gets slightly more emphasis because that's where recurring contracts concentrate locally.
- Office hours Mon–Fri 7 a.m.–5 p.m., Saturday by appointment (placeholder).
- Winter ice clearing is not offered on this site; it is a separate trade with its own site in this repo.
- White Rock is added to the usual 12-city coverage list.
- schema.org has no LandscapingBusiness type; JSON-LD uses LocalBusiness + HomeAndConstructionBusiness.
- Seasons use meteorological boundaries (Mar–May, Jun–Aug, Sep–Nov, Dec–Feb).

## Accessibility & Inclusion

WCAG AA contrast; respects `prefers-reduced-motion` (videos stay on their posters, scroll motion and the dial rotation become static). The season picker is a keyboard-operable tablist (arrow keys, Home, End).
