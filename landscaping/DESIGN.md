---
name: Landscaping Company
description: Cinematic, calendar-first landscape maintenance site for Metro Vancouver homes, stratas, and commercial properties.
colors:
  fern: "#2f6f3e"
  fern-hover: "#275d34"
  fern-soft: "#dcebd9"
  sprout: "#a6dbb0"
  linen-bg: "#f4f2ec"
  surface: "#ffffff"
  tone: "#ebe8df"
  tone-2: "#dfdbcf"
  ink: "#14201a"
  ink-2: "#46534c"
  ink-3: "#5f6b64"
  line: "rgba(20, 32, 26, 0.1)"
  line-strong: "rgba(20, 32, 26, 0.18)"
  forest-950: "#07110c"
  forest-900: "#0a1711"
  forest-800: "#0f2119"
  forest-700: "#163024"
  on-dark: "#f1f3ec"
  on-dark-2: "#b2c0b6"
  line-dark: "rgba(241, 243, 236, 0.14)"
  season-spring: "#eef1e1"
  season-summer: "#e6eedd"
  season-fall: "#f2e9da"
  season-winter: "#e7ecee"
typography:
  display:
    fontFamily: "Fraunces Variable, Fraunces, Georgia, serif"
    fontSize: "clamp(3rem, 6.6vw, 6rem)"
    fontWeight: 610
    lineHeight: 0.98
    letterSpacing: "-0.028em"
  headline:
    fontFamily: "Fraunces Variable, Fraunces, Georgia, serif"
    fontSize: "clamp(2.3rem, 4.8vw, 4.3rem)"
    fontWeight: 590
    lineHeight: 1.02
    letterSpacing: "-0.025em"
  statement:
    fontFamily: "Fraunces Variable, Fraunces, Georgia, serif"
    fontSize: "clamp(1.75rem, 3.6vw, 3.25rem)"
    fontWeight: 510
    lineHeight: 1.16
    letterSpacing: "-0.021em"
  title:
    fontFamily: "Fraunces Variable, Fraunces, Georgia, serif"
    fontSize: "clamp(2rem, 3.4vw, 3rem)"
    fontWeight: 590
    lineHeight: 1.05
    letterSpacing: "-0.025em"
  title-sm:
    fontFamily: "Fraunces Variable, Fraunces, Georgia, serif"
    fontSize: "1.3rem"
    fontWeight: 560
    letterSpacing: "-0.014em"
  numeric:
    fontFamily: "Fraunces Variable, Fraunces, Georgia, serif"
    fontSize: "1.35rem"
    fontWeight: 590
    letterSpacing: "-0.014em"
    fontFeature: "'tnum'"
  body:
    fontFamily: "Figtree Variable, Figtree, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  body-lead:
    fontFamily: "Figtree Variable, Figtree, system-ui, sans-serif"
    fontSize: "1.12rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Figtree Variable, Figtree, system-ui, sans-serif"
    fontSize: "0.88rem"
    fontWeight: 580
    letterSpacing: "normal"
rounded:
  sm: "12px"
  md: "18px"
  lg: "28px"
  pill: "999px"
spacing:
  gutter: "clamp(20px, 4vw, 48px)"
  section: "clamp(96px, 12vw, 176px)"
  card: "clamp(28px, 3.5vw, 48px)"
  container: "1360px"
components:
  button-primary:
    backgroundColor: "{colors.fern}"
    textColor: "{colors.surface}"
    rounded: "{rounded.pill}"
    padding: "8px 8px 8px 22px"
    height: "52px"
  button-primary-hover:
    backgroundColor: "{colors.fern-hover}"
  button-light:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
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
    rounded: "{rounded.pill}"
    padding: "8px 16px"
    height: "42px"
  chip-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.surface}"
  season-tab-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.surface}"
    rounded: "{rounded.pill}"
    height: "44px"
  metric-pill:
    backgroundColor: "{colors.fern-soft}"
    textColor: "{colors.fern}"
    typography: "{typography.numeric}"
    rounded: "{rounded.pill}"
    padding: "4px 12px"
  plan-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "{spacing.card}"
  plan-card-featured:
    backgroundColor: "{colors.forest-800}"
    textColor: "{colors.on-dark}"
    rounded: "{rounded.lg}"
    padding: "{spacing.card}"
---

# Design System: Landscaping Company

## Overview

**Creative North Star: "The Grounds Calendar"**

The category standard for a premium landscape maintenance brand, executed at full craft: BrightView-class composure with Stripe-level finish. Day sections sit on a warm linen ground with deep forest ink; night sections drop into graded forest green, either solid or as full-bleed footage shaded from the left and the bottom. One fern-green accent carries every action and every live value.

Credibility comes from the calendar rendered as type and UI: months and dates ("Apr–Oct", "May 1", "Dec–Feb") in Fraunces numerals, a 12-month season dial, a sample visit-notes card with a zone map. Fraunces (variable, optical sizing on) is set large at medium weight so headings read as editorial and established rather than loud; Figtree carries body copy. Controls are pill-shaped; containers are 28px slabs with soft, wide shadows.

Motion is slow and settled: Lenis smooth scroll, mask-line heading reveals, blur-to-sharp fade-ups, a scroll-linked word fill on the intro statement, a scroll-pinned services stage, and the season dial whose arc rotates the short way round the year. Everything eases on one exponential ease-out curve and goes static under reduced motion.

**Key Characteristics:**
- Linen day sections alternating with forest night sections and forest-graded footage.
- A single fern accent for action, live state, and calendar values; sprout green is the same role on dark.
- Fraunces display at 560–610 weight with gentle negative tracking; Figtree body.
- Months, dates, and measurements set as display numerals, never as adjectives.
- The page follows the real season: the hero's "Fall now" marker and the dial's opening season come from the visitor's date.

## Colors

Warm neutrals and forest greens do almost all the work; one saturated fern green is reserved for action and live signal.

### Primary
- **Fern** (fern): primary buttons, required markers, focus rings, selection, the open FAQ toggle, plan taglines, metric pills, the season arc, coverage dots, the "In season now" dot.
- **Pressed Fern** (fern-hover): primary button hover, with a fern glow shadow.
- **Fern Wash** (fern-soft): behind metric pills and checks, the "Now" chip on season tabs.
- **Sprout** (sprout): the accent on forest. Live season marker in the hero, focus on dark, process nodes, featured-plan tagline and checks, contact icons in the quote section.

### Neutral
- **Linen Ground** (linen-bg), **Surface** (surface), **Tone** and **Tone 2**: page, cards, tonal sections, light hovers, FAQ discs, the photo note in the form.
- **Forest Ink** (ink), **Moss Slate** (ink-2), **Lichen** (ink-3): primary, secondary, tertiary text.
- **Forest 950 / 900 / 800 / 700**: the night ramp (hero, quote, footer, menu, dark sections, featured plan).
- **Season tints** (season-spring/summer/fall/winter): ground tones for "The landscape year" only, crossfaded when the season changes. They are grounds, not accents.

### Named Rules
**The One Fern Rule.** Fern is the only accent hue. It marks action or live calendar state; on forest it becomes Sprout rather than a second colour.

**The Graded Plate Rule.** Footage never sits raw behind text. Every plate is shaded with forest-950 gradients so white text holds AA contrast.

**The Tint Is Ground Rule.** Seasonal tints only ever change the section background; type, accent, and controls stay constant across seasons.

## Typography

**Display Font:** Fraunces Variable (opsz + wght), self-hosted via @fontsource-variable
**Body Font:** Figtree Variable, self-hosted via @fontsource-variable

### Hierarchy
- **Display** (610, up to 6rem, 0.98): hero headline only, three short lines.
- **Headline** (590, clamp 2.3–4.3rem): section headings, revealed line by line from a mask.
- **Statement** (510, clamp 1.75–3.25rem): the intro statement with scroll-linked word fill.
- **Title** (590, clamp 2–3rem): service names, plan names; the season name in the dial runs 560 up to 3.4rem.
- **Title Small** (560, 1.3rem): steps, standards, intro points.
- **Numeric** (590, 1.35rem): proof-strip values and metric pills; the services readout scales it to clamp(3.5rem, 7vw, 6rem).
- **Body** (400, 1.0625rem, 1.6) and **Label** (580, 0.88rem, sentence case).

### Named Rules
**The Calendar Is Type Rule.** Months, dates, and measurements are set in display numerals. A season is shown with its months, never described as "busy".

**The Sentence Case Rule.** No uppercase tracked labels and no eyebrows above headings.

## Layout

Centered 1360px container, fluid gutter, section padding clamp(96–176px). Section heads are two-column grids (headline left, lead right). The hero is full-viewport and bottom-aligned with a 380px quote starter and a five-column proof strip led by the live season marker. Services pin a framed video stage beside ~68svh rows. "The landscape year" is a two-column grid: the dial and tablist on the left, the season's plate, headline, and two-column task list on the right.

Breakpoints: 1280px (nav links collapse to the burger), 1180px (process and standards reflow), 960px (grids stack, pinned stage becomes inline media), 640px (single-column forms, four-column season tabs with a dot for "Now", tighter hero type).

## Elevation & Depth

Tonal alternation first (linen, white, tone, forest), then soft negative-spread shadows: **Soft** for resting cards and the dial hub, **Lift** for the services frame, the season plate, and the featured plan, **Deep on night** for white panels on forest. Glass blur only over moving footage (nav, hero starter).

## Shapes

Pills for controls, chips, tabs, and badges; 12px inputs; 28px containers; circles for nodes, checks, avatars, the dial hub, and the today marker. The mark is a 13/48-radius tile holding a leaf cut by a single white diagonal: the midrib and a mower's first pass at once.

## Components

### Season Dial (signature)
A 400-unit SVG ring: 12 month ticks and initials (the active season's months set in ink at 700), a 10px fern arc covering the season's three months that rotates the short way when the season changes, a dashed "today" spoke and ink dot at the visitor's date, and a white hub with the season name and months. Below it, a pill tablist (Spring, Summer, Fall, Winter) with a "Now" chip on the current season; arrow keys, Home, and End move between tabs. Selecting a season re-tints the section ground, wipes the season's footage in from the right, and swaps its headline, body, and five tasks.

### Visit Notes (proof)
A white document card on forest: header with a "Sample" pill, a zone map of the property (completed zones in fern wash with solid fern edges, the pending zone dashed), a definition list of on-site times, work completed, irrigation, and next visit, two time-stamped photo tiles, a tone-filled note, and an emailed-at footnote.

### Buttons, chips, fields, nav, plans, FAQ
As the reference build: pill buttons with a trailing icon disc; ink-inverted selected chips; 52px fields with a fern focus halo; a floating pill nav that turns to white glass past the hero; 28px plan slabs with the featured plan on forest; FAQ rows with a rotating plus disc that fills fern when open.

## Do's and Don'ts

### Do:
- **Do** reserve fern (#2f6f3e) for actions and live calendar values; use sprout (#a6dbb0) for the same roles on forest.
- **Do** shade every video plate with forest-950 gradients before placing text on it.
- **Do** set months, dates, and measurements in Fraunces numerals.
- **Do** keep the current season visible: hero marker and dial both follow the visitor's date.
- **Do** label sample testimonials and the sample visit notes visibly.

### Don't:
- **Don't** add a second accent, green gradients, or gradient text.
- **Don't** use leaf clip art, icon-card grids, or stock "dream garden" imagery; use real crews and real work.
- **Don't** let a season tint touch type or controls.
- **Don't** use eyebrow labels above headings.
- **Don't** describe care with adjectives where a month, date, or visit record can be shown.
