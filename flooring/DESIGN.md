---
name: Flooring Company
description: Warm, prep-first flooring supply and install site for Metro Vancouver homes and strata condos.
colors:
  indigo: "#3a3c9c"
  indigo-hover: "#30327f"
  indigo-soft: "#e4e4f5"
  indigo-glow: "#b3b5f5"
  oak: "#d8bb92"
  linen-bg: "#f6f3ee"
  surface: "#ffffff"
  tone: "#eee8df"
  tone-2: "#e3dbcf"
  ink: "#1b1714"
  ink-2: "#4d4640"
  ink-3: "#655d56"
  line: "rgba(27, 23, 20, 0.1)"
  line-strong: "rgba(27, 23, 20, 0.18)"
  walnut-950: "#0f0c0a"
  walnut-900: "#15110e"
  walnut-800: "#1d1814"
  walnut-700: "#28211b"
  on-dark: "#f4efe8"
  on-dark-2: "#bdb2a6"
  line-dark: "rgba(244, 239, 232, 0.14)"
typography:
  display:
    fontFamily: "Schibsted Grotesk Variable, Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "clamp(3rem, 6.6vw, 6rem)"
    fontWeight: 780
    lineHeight: 0.98
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Schibsted Grotesk Variable, Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "clamp(2.3rem, 4.8vw, 4.3rem)"
    fontWeight: 760
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  statement:
    fontFamily: "Schibsted Grotesk Variable, Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 3.6vw, 3.25rem)"
    fontWeight: 650
    lineHeight: 1.16
    letterSpacing: "-0.03em"
  numeric:
    fontFamily: "Schibsted Grotesk Variable, Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "1.3rem"
    fontWeight: 740
    fontFeature: "'tnum'"
  body:
    fontFamily: "Albert Sans Variable, Albert Sans, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Albert Sans Variable, Albert Sans, system-ui, sans-serif"
    fontSize: "0.88rem"
    fontWeight: 580
rounded:
  sm: "10px"
  md: "16px"
  lg: "24px"
  pill: "999px"
spacing:
  gutter: "clamp(20px, 4vw, 48px)"
  section: "clamp(96px, 12vw, 176px)"
  card: "clamp(28px, 3.5vw, 48px)"
  container: "1360px"
components:
  button-primary:
    backgroundColor: "{colors.indigo}"
    textColor: "{colors.surface}"
    rounded: "{rounded.pill}"
    height: "52px"
  button-light:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
  chip-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.surface}"
  spec-pill:
    backgroundColor: "{colors.indigo-soft}"
    textColor: "{colors.indigo}"
    rounded: "{rounded.pill}"
  plan-card-featured:
    backgroundColor: "{colors.walnut-800}"
    textColor: "{colors.on-dark}"
    rounded: "{rounded.lg}"
---

# Design System: Flooring Company

## Overview

**Creative North Star: "The Site Measure"**

The category standard for a premium home-service brand, executed at full craft. The page alternates a warm linen ground and pale oak-tone sections with espresso-walnut night sections and full-bleed interiors graded to espresso from the left and bottom. One ink-indigo accent carries every action and every live value, a cool counterpoint to the warm wood that never competes with the floors themselves.

Credibility comes from the numbers a good installer actually checks (3/16″ over 10 ft, 48–72 h acclimation, % RH, 3/8″ expansion gap), set as tabular display type; from documents rendered as UI (a sample install report with a floor plan and marked levelling spots); and from the room planner, which does the order maths in front of the visitor. Schibsted Grotesk is set heavy and tight for headings; Albert Sans carries body copy.

Motion is slow and settled: Lenis smooth scroll, mask-line heading reveals (with a scroll-position fallback so fast scrolls never leave a heading hidden), blur-to-sharp fade-ups, a scroll-linked word fill on the intro statement, a pinned services stage that wipes in each plate left to right like a plank sliding into place, and the pinned room planner. Everything eases on cubic-bezier(0.16, 1, 0.3, 1) and degrades to static under reduced motion.

**Key Characteristics:**
- Linen and oak-tone day sections alternating with walnut night sections and graded video plates.
- A single indigo accent for action and live values; Indigo Glow (#b3b5f5) for the same roles on walnut.
- Schibsted Grotesk display at 720–780 with negative tracking; Albert Sans body.
- Tolerances and times as tabular numerals, never adjectives.
- Pill controls, 24px slab containers, hairline rules, soft negative-spread shadows.

## Colors

- **Ink Indigo** (indigo): primary buttons, required markers, focus outlines, selection, active FAQ toggle, plan taglines, spec pills, planner active stage and progress, levelling spots in the plans, the starter's Continue icon.
- **Indigo Glow**: the accent on walnut: focus on dark sections, process step rings, featured-plan checks, quote contact icons, the logo's accent plank.
- **Oak** (#d8bb92): the process progress line and the white-oak planks; a material colour, not a second accent.
- **Linen / Surface / Tone / Tone 2**: page ground, cards and inputs, the planner section and FAQ toggles.
- **Ink / Ink 2 / Ink 3**: headings, body, tertiary text.
- **Walnut 950–700**: hero, quote and footer ground (950), mobile menu (900), dark sections, featured plan and map (800).

**The One Indigo Rule.** Indigo is the only saturated hue in the UI. Wood tones appear only as material (planks, plates), never as interface colour.

**The Graded Plate Rule.** Video never sits raw behind text: every plate is shaded with walnut-950 gradients so white text holds AA contrast.

## Typography

Schibsted Grotesk Variable (display) and Albert Sans Variable (body), self-hosted via @fontsource-variable. Display: hero only, three lines, max 13ch. Headline: section headings revealed line by line. Statement: the intro fill paragraph. Numeric: proof strip, spec pills, services readout (scaled to clamp 3.5–6rem), planner readouts.

**The Numbers Are Type Rule.** Tolerances, times, areas and phone numbers are tabular; key ones in display weight. **The Sentence Case Rule.** No uppercase tracked labels or eyebrows above headings.

## Layout

Centered 1360px container, fluid gutter, section padding clamp(96–176px). Section heads are two-column (headline left, lead right). Breakpoints: 1180px (nav to burger, process to three columns), 960px (stacks; services stage becomes inline media; planner stacks plan over a compact panel with numbered stage dots), 640px (single-column form, two-column proof strip, compact planner chips).

## Elevation & Depth

Tonal alternation first, then diffuse shadows: Soft (cards), Lift (services frame, featured plan, planner plan card), Deep on night (white panels on walnut). Glass blur only over moving imagery (nav over hero, quote starter).

## Shapes

Pills for buttons, nav, chips and pills; 10px inputs; 24px large containers; 16px stacked mobile media. Circles for numbered process nodes, planner stage numbers, FAQ toggles, avatars. The logo is a 12/48 rounded espresso tile with three plank rows and staggered joints.

## Components

- **Buttons**: pill with trailing icon disc; primary indigo, light white; hover darkens with an indigo glow shadow.
- **Chips**: 42px pills (form) and 38px pills (planner, with wood swatches); selected inverts to ink.
- **Services stage (signature)**: sticky framed plate; the active plate wipes in left to right; readout shows the service's spec and its caption with a progress bar.
- **Install report (signature)**: white document card on walnut with a "Sample" tag, a planked floor plan with dashed levelling spots, rows of readings, two photo tiles, and a footnote.
- **Room planner (signature)**: a pinned 18 × 13 ft plan. Scroll lays it in crew order: slab with flatness spots and a 10 ft straightedge → underlay strips → planks row by row (joints staggered from a fixed sequence, at least 6″ apart) → baseboard and an indigo doorway transition. Species and format chips re-lay the room; readouts show floor area, waste allowance, square feet and boxes to order, and rows laid. Reduced motion shows the finished room.

## Do's and Don'ts

- **Do** reserve indigo for action and live values; use Indigo Glow on walnut.
- **Do** shade every video plate before placing text on it.
- **Do** pair every quote CTA with the click-to-call link.
- **Do** label sample testimonials and the sample install report.
- **Don't** add a second accent, wood-grain textures as decoration, or catalogue swatch grids.
- **Don't** use eyebrow labels, gradient text, card-in-card, or emoji icons.
- **Don't** describe quality with adjectives where a tolerance, reading or line item can be shown.
