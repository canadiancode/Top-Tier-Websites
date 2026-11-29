# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

React (Vite) with Framer Motion and Lenis, prerendered to static HTML at build time. Same architecture as the repo's reference site. The quote form posts nowhere yet (`src/submitQuote.js` documents Formspree and EmailJS wiring).

## Users

Homeowners with moss on the roof and green on the siding, strata managers and councils who need buildings, walkways and parkades washed on a schedule with residents informed, and commercial operators (storefronts, offices, industrial) who need flatwork and parkades cleaned around opening hours. They worry about damage (gouged siding, stripped shingles), mess (runoff into gardens and drains), and whether the price will move.

## Product Purpose

Pressure Washing Company cleans exterior surfaces across Metro Vancouver and the Lower Mainland. The site's job is to earn a quote request (form or phone call).

## Positioning

The method is matched to the material: soft wash under 500 PSI for siding, stucco and roofs; hand-cleared moss and a garden-hose rinse on shingles; rotary surface cleaners around 3,500 PSI and hot water on concrete; low pressure plus brightener on wood; pure water for glass; up to 4,000 PSI hot water with water recovery in parkades. Wash water is kept out of storm drains. Every job ends with a photo report.

## Operating Context

- Crews out Monday to Saturday, year-round; spring and fall are peak season.
- Moss and algae grow hardest October–April; decks and sealing suit May–August; gutters after leaf fall.
- Plans: One-time clean; Twice-a-year care (spring wash, fall moss and gutters); Strata & commercial program.
- Service area: Vancouver, Richmond, Burnaby, New Westminster, North Vancouver, West Vancouver, Coquitlam, Port Coquitlam, Port Moody, Surrey, White Rock, Delta, Langley, Maple Ridge.

## Capabilities and Constraints

- Quote form: first/last name, email, phone required; address, city, property type, company, main surface, approximate size, timeline, how they heard about us, plan, add-ons, message optional. Photo upload is a note (reply to the confirmation email) until a backend exists.
- Copy is original; no researched company's names, wording, reviews or photos.

## Brand Commitments

- Name: "Pressure Washing Company". Address: 3211 Grant McConachie Way, Richmond, BC V7B 0A4. Phone: 604-123-7669. Email placeholder `hello@pressurewashingcompany.ca` (in `src/config.js` and `index.html`).
- Visual direction: the category standard (premium service brand), executed at full craft, as set in the reference site's PRODUCT.md.

## Evidence on Hand

- No real testimonials, certifications, insurance documents, client logos or photos. Testimonials are SAMPLE placeholders, kept out of JSON-LD. The job report card is labelled Sample.
- No claims of certifications, memberships, awards, years in business or review counts. Licensing and safety are phrased as process (WorkSafeBC fall-protection rules followed).

## Assumptions (made without asking)

- Pressure figures (under 500, about 800, about 3,500, up to 4,000 PSI) are typical trade values, presented as the method, not as guarantees.
- Hours "Monday to Saturday, year-round" (JSON-LD 07:00–19:00) are assumed.
- "Paperwork for council" promises scope, schedule, resident notice and photo report, not insurance certificates; the owner should add WorkSafeBC clearance and insurance wording once confirmed.
- Service area extended beyond the reference site's list with White Rock and Maple Ridge, both common for this trade.
- Water recovery and drain covering are described as standard practice; equipment must exist before launch.

## Product Principles

1. Method before muscle: show the pressure and method per surface.
2. Damage-averse: speak to the person who is afraid of gouged siding and stripped shingles.
3. Clean water, clean conscience: storm drains stay clean.
4. Timing matters on the wet coast.

## Accessibility & Inclusion

WCAG AA contrast (accent buttons use ink text on cyan; text accents use the darker #006C86), visible focus rings, `prefers-reduced-motion` respected (videos fall back to posters; Framer motion reduced), all controls keyboard-operable.
