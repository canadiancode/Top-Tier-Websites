# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

React (Vite) with Framer Motion and Lenis, matching the reference build in this repo. Static marketing site, prerendered to HTML at build time; the quote form posts nowhere yet (the owner will wire an email provider later).

## Users

Homeowners across Metro Vancouver and the Lower Mainland whose roof is aging, leaking, or mossed over, plus strata councils and property managers running a townhouse or low-rise re-roof, and small commercial owners with flat roofs. They are anxious about a large, rarely made purchase, they can't see what they're paying for (it's on the roof, and most of it is under the shingles), and they judge a roofer on whether the quote is itemized, what's done to the deck and underlayment, how the crew handles rain and cleanup, and what the warranty actually covers.

## Product Purpose

Roofing & Siding Company replaces and repairs sloped and flat roofs and installs siding, soffit, fascia and gutters. The site's job is to earn a free inspection and quote request (form or phone call).

## Positioning

The roof you can't see, shown. Every job starts with a documented inspection (photos, measurements in squares, pitch, findings) and ends with an itemized, fixed written quote that lists every layer of the assembly: deck repairs, ice and water shield, synthetic underlayment, starter and drip edge, shingles, ventilation and flashing. Crews strip to the deck, open only what they can dry-in the same day in a West Coast rain season, and leave the site swept with a magnetic nail sweep.

## Operating Context

- Season: sloped re-roofs book heaviest April to October; repairs, leak response and inspections run year-round. Fall is busy with pre-storm inspections, moss treatment and gutter work.
- Rain is the main constraint: tear off only what can be covered the same day; tarp and dry-in overnight.
- Pricing: free inspection; itemized fixed quote priced on roof area (squares), pitch, complexity (valleys, dormers, skylights, chimneys), layers to strip, deck condition, access and disposal. Three paths after inspection: targeted repair, full replacement, or an annual roof care plan.
- Warranties: manufacturer material warranty registered on the homeowner's behalf, plus our own written workmanship warranty (length stated in the quote; placeholder, not claimed on the site as a number).
- Regulation: WorkSafeBC fall protection on every roof; BC Building Code and municipal by-laws for slope, underlayment, ventilation and flashing; permit requirements vary by city and are checked per job; strata approvals supported with council-ready documentation.
- Service areas: Vancouver, Richmond, Burnaby, New Westminster, North Vancouver, West Vancouver, Coquitlam, Port Coquitlam, Port Moody, Surrey, Delta, Langley.

## Capabilities and Constraints

- Quote form fields: first name, last name, email, phone (required); property address, city, property type, project type, roof size estimate, current roof material, timeline, areas of concern chips, how they heard about us, message (optional). Photo upload is a placeholder note (reply-by-email), not an upload control.
- Copy is original. Research sources are listed in `research.md` and are never quoted, named or paraphrased closely.
- No competitor names, logos, reviews or photos.

## Brand Commitments

- Name: "Roofing & Siding Company".
- Address: 3211 Grant McConachie Way, Richmond, BC V7B 0A4, Canada.
- Phone: 604-123-7669.
- Email: placeholder `hello@roofingcompany.ca` (to be replaced; kept in `src/config.js`).
- Visual direction: the category standard (premium exterior-services contractor), executed at full craft. Quality bar: premium service brands such as BrightView and Yellowstone Landscape, with Stripe-level marketing polish.

## Evidence on Hand

- No real testimonials, client logos, photos, certifications, memberships, awards or years in business. None are claimed.
- Testimonials are SAMPLE placeholders, marked in code, kept out of JSON-LD.
- The inspection report card is illustrative and visibly labelled "Sample".
- Imagery: free Pexels footage, credited in `public/media/CREDITS.md`.

## Product Principles

1. Show the layers: what is under the shingles is the product.
2. Itemized beats "competitive": every quote line is visible.
3. Respect the weather: dry-in daily, never leave a roof open overnight.
4. Leave it cleaner than we found it.

## Assumptions (decided unattended)

- Siding scope is vinyl and fibre-cement lap siding over a rainscreen gap, plus soffit, fascia and gutters; no stucco or masonry.
- Flat roofing is 2-ply SBS torch-on and TPO; no tar-and-gravel installs (removal only).
- Response standard for active leaks is "a call back the same business day and a tarp within 48 hours where safe", stated as our service promise, not as a credential.
- Workmanship warranty length is left for the owner to set; the site says "written workmanship warranty" without a number.
- Same 12 Lower Mainland cities as the sibling sites, minus UBC.

## Accessibility & Inclusion

WCAG AA contrast; respects `prefers-reduced-motion` (videos stop autoplaying, scroll-linked motion and the roof peel fall back to a static, fully labelled cutaway).
