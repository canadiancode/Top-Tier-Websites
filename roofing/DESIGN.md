---
name: Roofing & Siding Company
description: Cinematic, show-the-layers roofing and exterior contractor site for Metro Vancouver homeowners, stratas and commercial owners.
colors:
  copper: "#ad4b22"
  copper-hover: "#943f1b"
  copper-soft: "#f6e4d8"
  copper-glow: "#ef9f6b"
  stone-bg: "#f5f2ec"
  surface: "#ffffff"
  stone: "#ece6dc"
  stone-2: "#e0d8cb"
  ink: "#16191c"
  ink-2: "#4a4f55"
  ink-3: "#61666c"
  line: "rgba(22, 25, 28, 0.1)"
  line-strong: "rgba(22, 25, 28, 0.2)"
  slate-950: "#0c0f12"
  slate-900: "#11151a"
  slate-800: "#171c22"
  slate-700: "#20262e"
  on-dark: "#f2eee8"
  on-dark-2: "#b3ada4"
  line-dark: "rgba(242, 238, 232, 0.14)"
typography:
  display:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "clamp(2.9rem, 6vw, 5.5rem)"
    fontWeight: 780
    fontStretch: "112%"
    lineHeight: 0.98
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "clamp(2.2rem, 4.4vw, 4rem)"
    fontWeight: 760
    fontStretch: "112%"
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  statement:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 3.6vw, 3.25rem)"
    fontWeight: 650
    fontStretch: "112%"
    lineHeight: 1.16
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "clamp(2rem, 3.4vw, 3rem)"
    fontWeight: 760
    fontStretch: "112%"
    lineHeight: 1.05
    letterSpacing: "-0.035em"
  title-sm:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "1.3rem"
    fontWeight: 720
    fontStretch: "112%"
    letterSpacing: "-0.02em"
  numeric:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "1.35rem"
    fontWeight: 760
    fontStretch: "112%"
    letterSpacing: "-0.02em"
    fontFeature: "'tnum'"
  body:
    fontFamily: "Instrument Sans Variable, Instrument Sans, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  body-lead:
    fontFamily: "Instrument Sans Variable, Instrument Sans, system-ui, sans-serif"
    fontSize: "1.12rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Instrument Sans Variable, Instrument Sans, system-ui, sans-serif"
    fontSize: "0.88rem"
    fontWeight: 580
    letterSpacing: "normal"
rounded:
  xs: "8px"
  sm: "12px"
  md: "16px"
  nav: "18px"
  lg: "24px"
spacing:
  gutter: "clamp(20px, 4vw, 48px)"
  section: "clamp(96px, 12vw, 176px)"
  card: "clamp(28px, 3.5vw, 48px)"
  container: "1360px"
components:
  button-primary:
    backgroundColor: "{colors.copper}"
    textColor: "{colors.surface}"
    rounded: "{rounded.sm}"
    padding: "8px 8px 8px 22px"
    height: "52px"
  button-primary-hover:
    backgroundColor: "{colors.copper-hover}"
  button-light:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "8px 8px 8px 22px"
    height: "52px"
  input-field:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "13px 16px"
    height: "52px"
  chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "8px 16px"
    height: "42px"
  chip-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.surface}"
  spec-pill:
    backgroundColor: "{colors.copper-soft}"
    textColor: "{colors.copper}"
    typography: "{typography.numeric}"
    rounded: "{rounded.xs}"
    padding: "3px 10px"
  plan-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "{spacing.card}"
  plan-card-featured:
    backgroundColor: "{colors.slate-800}"
    textColor: "{colors.on-dark}"
    rounded: "{rounded.lg}"
    padding: "{spacing.card}"
---

# Design System: Roofing & Siding Company

## Overview

**Creative North Star: "The Cutaway"**

The category standard for a premium exterior-services contractor, executed at full craft: BrightView-class composure with Stripe-level finish, tuned to roofing. The idea running through every section is that the valuable part of a roof is the part nobody sees, so the site keeps showing it: an aerial of a finished roof in the hero, a pinned services stage, a sample inspection report with a measured roof plan, and the signature cutaway that peels a roof back to its deck.

Two grounds alternate. Day sections sit on a warm limestone-paper field with wet-slate charcoal ink; night sections drop into slate, either solid or as full-bleed video plates graded from the left and the bottom. One copper accent, the colour of flashing, carries every action and live value.

Type is Archivo set wide (font-stretch 112%) and heavy for display, which reads as engineered and sturdy without going condensed-industrial; Instrument Sans carries body copy. Controls are squared-off 12px tiles, not pills, which separates this site from its sibling builds and suits a trade of straight lines. Containers are 24px slabs with diffuse shadows.

Motion is slow and settled: Lenis smooth scroll, mask-line heading reveals, blur-to-sharp fade-ups, a scroll-linked word fill on the intro statement, a pinned services stage, and the scroll-driven roof peel. One exponential ease-out curve everywhere; reduced motion drops video autoplay and turns the peel into a static, fully labelled cutaway.

**Key Characteristics:**
- Limestone day sections alternating with slate night sections and slate-graded video plates.
- One copper accent for action, live state and spec values.
- Archivo display at 720-780 weight, 112% width, negative tracking; Instrument Sans body.
- Specs and quantities (2–4 days, 48 h, 2-ply, 24.6 squares) set as display numerals in copper spec pills, never as adjectives.
- 12px controls, 8px inner tiles and pills, 24px slabs, hairline rules, soft negative-spread shadows.
- One easing curve, cubic-bezier(0.16, 1, 0.3, 1), on every transition and reveal.

## Colors

A warm, restrained palette: stone and slate neutrals do almost all the work, with one saturated copper reserved for action and signal.

### Primary
- **Flashing Copper** (copper): primary buttons, required markers, focus outlines, selection, active FAQ toggle, plan taglines, marquee separators, intro rules, spec pills, the active layer number and pin, finding pins on the report. Passes 5.5:1 against white.
- **Pressed Copper** (copper-hover): primary button hover, with a copper-tinted glow shadow.
- **Copper Wash** (copper-soft): tint behind spec pills and checks; hover fill of the hero Continue button; halo around coverage dots and the success icon.
- **Ember** (copper-glow): the accent on slate. Focus rings on dark sections, process nodes, featured-plan tagline and checks, contact icons in the quote band, the copper course in the dark logo tile.

### Neutral
- **Limestone** (stone-bg): page background and scrollbar track.
- **Surface** (surface): cards, inputs, marquee band, services and coverage sections, the quote panel, the cutaway stage.
- **Stone** and **Stone 2** (stone, stone-2): tonal fills (testimonials band, photo-note box, layer number tiles, FAQ toggles, light-button hover).
- **Wet Slate** (ink): headings, primary text, selected chips, logo tile.
- **Graphite** (ink-2) and **Weathered** (ink-3): body under headings; tertiary text. Both pass AA on limestone and white.
- **Hairline / Hairline Strong** (line, line-strong): rules and input borders.
- **Slate 950 / 900 / 800 / 700**: the night ramp. 950 under the hero, quote and footer; 900 for the mobile menu; 800 for dark sections, the services frame and the featured plan.
- **Chalk** and **Dusk Stone** (on-dark, on-dark-2): text on slate.

The cutaway illustration uses its own material colours (OSB tan, membrane charcoal, underlayment grey with copper print lines, shingle slate), all kept inside the SVG.

### Named Rules
**The One Copper Rule.** Copper is the only accent hue. It marks action or a live value; it never decorates. On slate it shifts to Ember rather than introducing a second colour.

**The Graded Plate Rule.** Video never sits raw behind text. Every plate is shaded with slate-950 gradients so white text holds AA contrast.

## Typography

**Display Font:** Archivo Variable (wdth + wght axes), self-hosted via @fontsource-variable, always at font-stretch 112%.
**Body Font:** Instrument Sans Variable, self-hosted via @fontsource-variable.

### Hierarchy
- **Display** (780, clamp up to 5.5rem, 0.98): hero headline only, three short lines, capped at 13ch.
- **Headline** (760, clamp 2.2-4rem, 1.02): section headings, revealed line by line from a mask.
- **Statement** (650, clamp 1.75-3.25rem, 1.16): the intro statement with scroll-linked word fill.
- **Title** (760, clamp 2-3rem): service names in the pinned sequence; plan names run 1.7-2.2rem.
- **Title Small** (720, 1.3rem): step, standard and point titles; layer names 1.1-1.35rem.
- **Numeric** (760, tabular): proof strip values, spec pills; the services readout scales it to clamp(3.5rem, 7vw, 6rem).
- **Body** (400, 1.0625rem, 1.6); leads 1.12rem; measures capped 40-62ch.
- **Label** (580, 0.88rem, sentence case).

### Named Rules
**The Specs Are Type Rule.** Quantities and durations are shown in display numerals, never described.

**The Sentence Case Rule.** No uppercase tracked labels and no eyebrows above headings.

## Layout

Centered container (max 1360px), fluid gutter, generous section padding. Section heads are two-column (headline left, lead right on the baseline). Content beneath is asymmetric: sticky media against a scrolling list (services), sticky stage against a layer list (cutaway), sticky aside against a form (quote), or even rows (three intro points, five process steps, four standards, three plans).

Breakpoints: 1180px (nav links collapse; process and standards reflow), 1100px (plans stack), 960px (two-column grids stack; services become inline media per service; the cutaway stacks stage over the active layer only), 640px (single-column forms, two-column proof strip). Anchor scrolling is offset by 96px for the floating nav.

## Elevation & Depth

Depth comes first from tonal alternation and graded video, second from soft, wide, negative-spread shadows.

- **Soft**: resting cards on light ground (plans, testimonials, office card).
- **Lift**: the services video frame, the featured plan, the cutaway stage.
- **Deep on night**: white panels on slate (quote panel, inspection report).
- **Copper glow**: primary button hover only.
- **Focus halo**: copper (or Ember on slate) 4px ring on inputs.

Glass (backdrop blur) appears only where content floats over video: the nav over the hero and the hero quote starter.

## Shapes

Squared, not pill: 12px for buttons, inputs, chips, nav links' parent and the burger; 8px for inner icon tiles, spec pills, badges, layer numbers; 18px for the floating nav; 24px for slabs (plans, testimonials, services frame, cutaway stage, report, quote panel, map). Circles only for nodes, avatars, FAQ toggles and pins.

## Components

### Buttons
Copper fill with a white label and a trailing 36px icon tile (8px radius) holding an arrow-up-right or phone icon. Hover darkens to Pressed Copper with a copper glow and nudges the tile; press scales to 0.98. Light variant on slate. Every quote CTA pairs with the click-to-call number.

### Roof cutaway (signature)
A white stage with a faint measurement grid holds an SVG roof plane drawn flat and projected with one affine matrix. Five layers (shingles with ridge cap, starter course and drip edge, synthetic underlayment, ice and water shield, OSB deck) each have their own pattern texture. As the visitor scrolls the 460svh track, each layer's cut edge slides back to a stepped resting point with a soft cast shadow and a lifted-edge highlight, until the deck is exposed. Numbered pins mark each exposed layer (active pin in copper); the list beside it expands the active layer's role, description and "What we check" line. Reduced motion shows the finished stepped cutaway and every layer expanded.

### Pinned services stage
A sticky 24px-radius video frame; the plate swaps per service with a clip-path wipe, and a huge white spec readout (2–4 days, 48 h, 2-ply, 19 mm, 5 in.) changes with its caption. Below 960px each service gets inline framed media.

### Inspection report (sample)
White document card on slate: header with a "Sample" tag, a measured hip-roof plan with three copper finding pins, a definition list (area in squares, pitch, current roof, age), the numbered findings, two time-stamped photo tiles, and a sent-with-quote footnote.

## Do's and Don'ts

### Do:
- Reserve copper (#ad4b22) for actions and live values; Ember (#ef9f6b) on slate.
- Grade every video plate with slate-950 gradients before placing text on it.
- Set specs, quantities and phone numbers in tabular figures.
- Keep controls at 12px, inner tiles at 8px, slabs at 24px.
- Label sample testimonials and the sample report visibly.

### Don't:
- Introduce a second accent hue or gradient text.
- Use house clip art, hammer icons, icon-card grids or storm-damage urgency theatrics.
- Use uppercase tracked labels or eyebrows above headings.
- Claim certifications, memberships, awards, years in business or review counts.
