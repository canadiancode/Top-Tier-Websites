# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

React (Vite) with Framer Motion and Lenis, prerendered to static HTML. Same architecture as the reference site in this repo. The quote form posts nowhere yet (`src/submitQuote.js` documents how to connect Formspree or EmailJS).

## Users

Homeowners renovating a bathroom, shower, kitchen or floor in Metro Vancouver and the Lower Mainland; interior designers and general contractors who need a tile sub they can trust with a specification; condo owners and strata councils who need approvals handled; a smaller share of commercial and strata common-area work. They judge a tile setter on what they can't see (waterproofing, flatness, coverage), on finish quality up close, on a price that doesn't move, and on a clean, respectful site.

## Product Purpose

Tile & Stone Company installs tile and natural stone. The site's job is to earn a request for a free in-home measure and quote (form or phone call).

## Positioning

"Beautiful on top. Watertight underneath." The company sells the layers under the tile as much as the tile: substrate flattened to 1/8 in over 10 ft for large tile, continuous membrane with 2 in seam laps and a 24-hour flood test on every shower, 95% mortar coverage in wet areas checked by lifting tiles, lippage at or under 1/32 in. Every job is quoted as an itemized fixed price after a free measure, layout is approved before setting, and each job ends with a written job report and care sheet.

## Operating Context

- Interior work year-round; exterior stone and balcony work April to October.
- Services: showers and wet rooms, bathroom floors and in-floor heat, kitchen backsplashes, large-format porcelain, natural stone; also fireplaces and feature walls, commercial and strata common areas, removal, niches and benches, curbless entries, sealing.
- Pricing approach: Install only (customer supplies tile) or Supply & install (we source everything on one price). Every quote itemizes demolition, prep, membrane and flood test, setting materials, labour, and grout, silicone and sealer.
- Permits: tile alone rarely needs one; moving drains, plumbing or walls does, and heating mats need an electrician. Condo strata approvals and acoustic underlay ratings are handled with product data sheets. All of this is phrased as process, never as a credential.
- Service areas: Vancouver, Richmond, Burnaby, New Westminster, North Vancouver, West Vancouver, Coquitlam, Port Coquitlam, Port Moody, Surrey, Delta, White Rock, Langley.

## Capabilities and Constraints

- Quote form: first name, last name, email, phone (required); project address, city, main project, property type, approximate area, timeline, who supplies the tile, extras in scope, message, how they heard (optional); a note asking for photos by email reply (no upload backend yet).
- Copy is original. Research notes are in `research.md`; no researched company's name, wording, staff, reviews or photos are used.

## Brand Commitments

- Name: "Tile & Stone Company".
- Address: 3211 Grant McConachie Way, Richmond, BC V7B 0A4, Canada. Phone: 604-123-7669.
- Email: placeholder `hello@tilecompany.ca` (kept in `src/config.js` and `index.html`).
- Visual direction: the category standard at full craft (premium service brands such as BrightView and Yellowstone Landscape, with Stripe-level polish), chosen by the owner for all sites in this repo. Run unattended; no direction rounds.

## Evidence on Hand

- No real testimonials, client logos, photos, certifications, memberships, awards or years in business. Testimonials are SAMPLE placeholders marked `// SAMPLE` in `src/content.js` and kept out of JSON-LD. The job report in the Process section is visibly labelled "Sample".
- Imagery: free Pexels footage, credited in `public/media/CREDITS.md` with provenance embedded.

## Assumptions (made without the owner, to confirm)

- Office hours Mon–Fri 7:30 a.m.–5:30 p.m., Saturday by appointment (in config, JSON-LD and llms.txt).
- The Richmond address doubles as an "office & sample room".
- The standards quoted (1/8 in in 10 ft, 2 in laps, 24 h flood test, 95% coverage, ≤ 1/32 in lippage, 1/16 in joints, heat cable tested 3×) are industry norms the business commits to; confirm they match real practice.
- "We call within one business day" in the form success message.
- No warranty term is stated anywhere; add one if the business offers it.
- Schema type: `LocalBusiness` + `GeneralContractor` (schema.org has no tile-specific type; GeneralContractor is the closest HomeAndConstructionBusiness subtype).

## Product Principles

1. Show the layers, not adjectives: every claim is a number someone can check.
2. The price doesn't move: itemized, fixed, explained.
3. You approve the layout before we set a tile.
4. Respect the home: dust control, protection, a clean room every day.

## Accessibility & Inclusion

WCAG AA contrast; respects `prefers-reduced-motion` (no video autoplay, motion collapses to static states); keyboard focus themed; the signature cutaway has a live text readout and plain-text layer list so it isn't visual-only.
