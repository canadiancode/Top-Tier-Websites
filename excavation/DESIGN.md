---
name: Excavation Company
description: Cinematic, ground-first excavation contractor site for Metro Vancouver builders, homeowners and stratas.
colors:
  vis: "#c6f220"
  vis-hover: "#d4fa4a"
  vis-soft: "#edf6cc"
  vis-ink: "#4b6600"
  bg: "#f2eee7"
  surface: "#fdfcfa"
  tone: "#e8e2d8"
  tone-2: "#dcd4c6"
  ink: "#1a1612"
  ink-2: "#4d453c"
  ink-3: "#685f54"
  line: "rgba(26, 22, 18, 0.1)"
  line-strong: "rgba(26, 22, 18, 0.2)"
  loam-950: "#0e0b09"
  loam-900: "#14100d"
  loam-800: "#1c1713"
  loam-700: "#29211b"
  on-dark: "#f3efe8"
  on-dark-2: "#bdb3a5"
  line-dark: "rgba(243, 239, 232, 0.14)"
  soil-top: "#3b2b1f"
  soil-clay: "#7b5c41"
  soil-till: "#9a8267"
  soil-gravel: "#b7a68d"
  concrete: "#b9b4ab"
  loc-gas: "#f2c200"
  loc-comms: "#ff7a1a"
  loc-water: "#2f8cff"
  loc-drain: "#34b36b"
typography:
  display:
    fontFamily: "Geologica Variable, Geologica, system-ui, sans-serif"
    fontSize: "clamp(3rem, 6.6vw, 6rem)"
    fontWeight: 780
    lineHeight: 0.98
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Geologica Variable, Geologica, system-ui, sans-serif"
    fontSize: "clamp(2.3rem, 4.8vw, 4.3rem)"
    fontWeight: 760
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  statement:
    fontFamily: "Geologica Variable, Geologica, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 3.6vw, 3.25rem)"
    fontWeight: 650
    lineHeight: 1.16
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Geologica Variable, Geologica, system-ui, sans-serif"
    fontSize: "clamp(2rem, 3.4vw, 3rem)"
    fontWeight: 760
    lineHeight: 1.05
    letterSpacing: "-0.035em"
  body:
    fontFamily: "Geist Variable, Geist, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  measure:
    fontFamily: "Geist Mono Variable, Geist Mono, ui-monospace, monospace"
    fontSize: "clamp(2rem, 3.4vw, 3rem)"
    fontWeight: 560
    letterSpacing: "-0.03em"
    fontFeature: "'tnum'"
  label:
    fontFamily: "Geist Variable, Geist, system-ui, sans-serif"
    fontSize: "0.88rem"
    fontWeight: 580
rounded:
  xs: "8px"
  sm: "10px"
  btn: "12px"
  md: "16px"
  nav: "18px"
  lg: "22px"
spacing:
  gutter: "clamp(20px, 4vw, 48px)"
  section: "clamp(96px, 12vw, 176px)"
  card: "clamp(28px, 3.5vw, 48px)"
  container: "1360px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "#ffffff"
    iconBackground: "{colors.vis}"
    rounded: "{rounded.btn}"
    padding: "8px 8px 8px 22px"
    height: "52px"
  button-light:
    backgroundColor: "#ffffff"
    textColor: "{colors.ink}"
    iconBackground: "{colors.tone}"
    rounded: "{rounded.btn}"
  depth-pill:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.vis}"
    typography: "Geist Mono 0.9rem / 560"
    rounded: "{rounded.xs}"
    padding: "4px 10px"
  chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    height: "42px"
  chip-selected:
    backgroundColor: "{colors.ink}"
    textColor: "#ffffff"
  plan-card-featured:
    backgroundColor: "{colors.loam-800}"
    textColor: "{colors.on-dark}"
    rounded: "{rounded.lg}"
---

# Design System: Excavation Company

## Overview

**Creative North Star: "What's Underneath"**

The category standard for a premium site-work contractor, executed at full craft. Two grounds alternate: daylight sections on a warm bone field with loam-black ink, and night sections in graded loam, either solid or as full-bleed earthworks video shaded from the left and bottom. One hi-vis lime accent, borrowed from safety vests and locate paint, carries every action, every live value and every depth reading.

Credibility comes from the ground itself rendered as UI: typical depths in mono pills, a dig report with a cross-section and load tickets, and the signature pinned "dig" where a basement is excavated layer by layer beside a neighbour's house. Geologica sets headings large, heavy and tight; Geist carries body copy; Geist Mono is reserved for measurements (depths, loads, lifts, gauge ticks).

Motion is slow and settled: Lenis smooth scroll, mask-line heading reveals that also check on scroll (so fast scrolling never strands a heading), blur-to-sharp fade-ups, a scroll-linked word fill on the intro statement, a pinned services stage, and the scroll-driven dig. Everything eases on one exponential ease-out curve and degrades under reduced motion. The direction refuses hard-hat clip art, hazard-stripe decoration, icon-card grids and "we move mountains" bravado.

**Key Characteristics:**
- Bone day sections alternating with loam night sections and warm-graded video plates.
- Lime only as fill or on dark; on light grounds accent text uses `--vis-ink`.
- Measurements in mono, set as data, never as costume.
- Squarer controls (10–12 px) than a consumer brand; slabs at 22 px.

## Colors

### Primary
- **Hi-vis lime** `#c6f220`: primary-button icon wells, depth pills (on ink), the starter's Continue icon, gauge and readouts, active dig step, success check, hero proof values, process line. Never as text on bone.
- **Lime ink** `#4b6600`: accent text and focus rings on light grounds (plan taglines, field asterisks, link buttons, marquee dots). 5.7:1 on bone.

### Neutral
- **Bone** `#f2eee7` page ground; **surface** `#fdfcfa` for cards and the services/coverage bands; **tone** `#e8e2d8` and **tone-2** for quiet fills (icon wells, report hole, photo note).
- **Ink** `#1a1612`, **ink-2** `#4d453c`, **ink-3** `#685f54` (5.1:1 on bone).
- **Loam** 950–700 for dark sections, the hero and quote bands, the footer and the dig panel; **on-dark** `#f3efe8`, **on-dark-2** `#bdb3a5`.

### Ground and locate palette (dig section only)
Topsoil `#3b2b1f`, silty clay `#7b5c41`, glacial till `#9a8267`, dense gravel `#b7a68d`, concrete `#b9b4ab`; locate paint gas yellow, comms orange, water blue, drain green, following common one-call colour practice.

### Named Rules
- **The Vest Rule:** lime is something you'd see on a site at dawn: fills and marks on dark, never body text on light.
- **The Ground Rule:** earth colours live in drawings and video, not in UI chrome.

## Typography

**Display:** Geologica Variable. **Body:** Geist Variable. **Measure:** Geist Mono Variable.

### Hierarchy
- Hero h1 up to 6rem, weight 780, tracking −0.04em, three short lines.
- Section h2 up to 4.3rem, weight 760, balanced.
- Service names up to 3rem; dig steps 1.15–1.4rem.
- Body 1.0625rem / 1.6; leads 1.12rem in `ink-2` or `on-dark-2`.
- Readouts: Geist Mono, tabular numerals, lime on loam.

### Named Rules
- **Measure in mono, talk in sans.** Only numbers you could read off a tape or a ticket go in mono.

## Layout

1360 px container, `clamp(20px, 4vw, 48px)` gutters, `clamp(96px, 12vw, 176px)` section rhythm. Section heads are a two-column split (headline left, lead right) that stacks under 960 px. The services and dig sections pin a stage while copy scrolls; under 960 px the services stage becomes inline video per service, and the dig keeps its pin with a single active step under the drawing.

## Elevation & Depth

### Shadow Vocabulary
- `--shadow-soft`: offset, diffuse, low-contrast for cards and chips.
- `--shadow-lift`: deeper for the services stage and featured plan.
- Dark slabs (dig panel, report on dark) use a long, soft black drop.

### Named Rules
- No zero-offset glows; no hard offset block shadows.

## Shapes

Controls 10–12 px (buttons, chips, nav links, icon wells 8 px), nav 18 px, slabs 22 px, depth pills 8 px. The mark is a 12 px-radius tile.

## Components

### Buttons
Primary is ink with a lime icon well; light is white with a tone icon well; the icon nudges up-right on hover and the button presses to 0.98.

### Chips
Radio and checkbox chips for access, timeline, pricing and site notes; selected chips invert to ink.

### Cards / Containers
Plan cards (featured in loam), testimonial cards, the coverage map slab, the quote panel. No nested cards.

### Inputs / Fields
52 px fields, 10 px radius, lime-ink focus ring on light, lime ring on dark.

### Navigation
Floating 18 px-radius bar: translucent loam over the hero, frosted bone once scrolled; burger morphs to an X and opens a full-screen loam menu with staggered mask reveals.

### Depth readouts (signature)
Mono depth pills beside each service; a large "Typical depth" readout and a vertical lime progress rule on the pinned services stage.

### The dig (signature)
Pinned cross-section (1000×600 viewBox, 100 units = 1 m): strata bands, utilities seen end-on with locate flags, a neighbour's house and footing, an excavator whose two-link arm is solved by inverse kinematics to follow the bucket, the benched and shored cut, a 1.2 m safety line, the foundation with drain tile, and backfill rising in 300 mm lifts. A gauge aligned to the drawing (0 m at the grade line, 3 m at y 470) and a mono readout show depth or fill level, loads out and lifts placed.

### Dig report (sample)
White document card on loam: a small section drawing with the depth dimension, four data rows, two photos, and a load-ticket footer. Labelled "Sample".

## Do's and Don'ts

### Do:
- Show depths, sequences and tickets instead of adjectives.
- Keep lime on dark or as a fill; use lime ink for text on bone.
- Phrase regulation as process ("we file the locate request"), never as a credential.

### Don't:
- Don't use hazard stripes, hard-hat icons or construction clip art.
- Don't add eyebrow labels, gradient text or icon-card grids.
- Don't claim certifications, memberships, awards or years in business.
