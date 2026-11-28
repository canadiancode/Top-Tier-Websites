# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

React (Vite) with Framer Motion and Lenis, prerendered to static HTML. Static marketing site; the quote form posts nowhere yet (the owner will wire an email provider later; see `src/submitQuote.js`).

## Users

Three buyers across Metro Vancouver and the Lower Mainland:
- Homeowners replacing a cracked or gravel driveway, who worry about price, mess, and whether it will last.
- Strata councils and property managers responsible for internal roads, visitor parking and a depreciation-report budget, who need written scopes, phased access for residents, and a maintenance plan.
- Commercial and industrial owners with parking lots, drive aisles, loading areas and fire lanes, who need minimal downtime, clean line work and a defensible spec.

## Product Purpose

Asphalt & Paving Company builds and maintains asphalt surfaces: excavation and gravel base, driveway and parking-lot paving, mill-and-overlay resurfacing, patching, crack sealing, sealcoating and line painting. The site's job is to earn a quote request (form or phone call).

## Positioning

Built from the base up. Most asphalt failures start below the surface, in thin or wet base, so the business sells what's underneath: a written cross-section for every job (base depth, asphalt lifts, drainage slope), proof-rolled base before paving, and a paving report at handover. Priced as a fixed project quote, unit rates for large lots, or a multi-year pavement care plan for stratas.

## Operating Context

- Main paving season roughly April to October; hot mix goes down on dry days above about 5 °C. Repairs, crack sealing and estimates run year-round as weather allows.
- Typical sections shown on the site (illustrative, final depths depend on soils and loads): driveway 150 mm subbase, 100 mm crushed base, 50 mm surface; strata/car parking 200 mm subbase, 100 mm base, 50 mm binder, 40 mm surface; truck and fire lanes 300 mm subbase, 150 mm base, 60 mm binder, 40 mm surface.
- Permits pulled where work touches city property (driveway crossings, street use) and traffic control arranged for road-edge work.
- Sealcoat 6–12 months after new paving, then on a 2–3 year cycle.
- Service areas: Vancouver, Burnaby, Richmond, New Westminster, North Vancouver, West Vancouver, Coquitlam, Port Coquitlam, Port Moody, Surrey, Delta, Langley, White Rock, Maple Ridge.

## Capabilities and Constraints

- Quote form: first name, last name, email, phone (required); company/strata, address, city, property type, project type, approximate area, current surface, timeline, how they heard (optional); photo note; message. No backend yet.
- All copy is original. Researched companies (see `research.md`) are never named and their sentences are never reused.

## Brand Commitments

- Name: "Asphalt & Paving Company".
- Address: 3211 Grant McConachie Way, Richmond, BC V7B 0A4, Canada.
- Phone: 604-123-7669.
- Email: placeholder `hello@pavingcompany.ca` (to be replaced; kept in `src/config.js`).
- Visual direction: the category standard (premium service contractor), executed at full craft. Quality bar: BrightView and Yellowstone Landscape, with Stripe-level marketing polish. Chosen by the owner; not re-decided per site.

## Evidence on Hand

- No real testimonials, client logos, project photos, certifications, memberships, warranty terms or years in business exist. None are claimed.
- Testimonials are SAMPLE placeholders, marked in code and kept out of JSON-LD. The paving report card is labelled "Sample".
- Imagery: free Pexels footage, credited in `public/media/CREDITS.md`.

## Product Principles

1. Show what's underneath: depths, lifts and slopes as numbers, never adjectives.
2. Write it down: every quote is a spec the buyer can compare.
3. Keep people moving: phased work so residents, tenants and customers keep access.
4. Water is the enemy: grading and drainage come before the surface.

## Assumptions (made without asking)

- Business type is GeneralContractor in schema.org (HomeAndConstructionBusiness subtype), serving residential, strata and commercial clients.
- Pricing is shown as models, not dollar figures, since no real rates exist.
- Warranty length is not stated (no real terms exist); the FAQ says terms are written into each quote.
- Accent is line-paint yellow (#F4B400) on asphalt black and concrete grey.

## Accessibility & Inclusion

WCAG AA contrast (yellow is used as a fill behind dark text, and as a darker ochre #8A5F00 when it must be text on light grounds); respects `prefers-reduced-motion` (video autoplay, smooth scroll and scroll-linked motion degrade to static).
