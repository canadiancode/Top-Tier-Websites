---
name: Drywall & Mudding Company
description: Cinematic, specification-first drywall finishing contractor site for Metro Vancouver homes, strata buildings and commercial interiors.
colors:
  rose: "#b8235a"
  rose-hover: "#9c1c4b"
  rose-soft: "#f8dde7"
  rose-glow: "#f59ab8"
  gypsum-bg: "#f4f2ed"
  surface: "#ffffff"
  chalk: "#e9e6df"
  chalk-2: "#dcd8cf"
  ink: "#1a1618"
  ink-2: "#4f494c"
  ink-3: "#645d60"
  line: "rgba(26, 22, 24, 0.1)"
  line-strong: "rgba(26, 22, 24, 0.18)"
  night-950: "#0b0a0b"
  night-900: "#110f11"
  night-800: "#171416"
  night-700: "#221d20"
  on-dark: "#f3eff0"
  on-dark-2: "#b7aeb2"
  line-dark: "rgba(243, 239, 240, 0.14)"
typography:
  display:
    fontFamily: "Bricolage Grotesque Variable, Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "clamp(3rem, 6.6vw, 6rem)"
    fontWeight: 780
    fontStretch: "90%"
    lineHeight: 0.98
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Bricolage Grotesque Variable, Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "clamp(2.3rem, 4.8vw, 4.3rem)"
    fontWeight: 760
    fontStretch: "92%"
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  statement:
    fontFamily: "Bricolage Grotesque Variable, Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 3.6vw, 3.25rem)"
    fontWeight: 650
    lineHeight: 1.16
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Bricolage Grotesque Variable, Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "clamp(2rem, 3.4vw, 3rem)"
    fontWeight: 760
    lineHeight: 1.05
    letterSpacing: "-0.035em"
  title-sm:
    fontFamily: "Bricolage Grotesque Variable, Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "1.3rem"
    fontWeight: 720
    letterSpacing: "-0.02em"
  readout:
    fontFamily: "Bricolage Grotesque Variable, Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "clamp(2.8rem, 5vw, 4.4rem)"
    fontWeight: 760
    letterSpacing: "-0.04em"
    fontFeature: "'tnum'"
  body:
    fontFamily: "Hanken Grotesk Variable, Hanken Grotesk, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Hanken Grotesk Variable, Hanken Grotesk, system-ui, sans-serif"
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
    backgroundColor: "{colors.rose}"
    textColor: "{colors.surface}"
    rounded: "{rounded.pill}"
    padding: "8px 8px 8px 22px"
    height: "52px"
  button-primary-hover:
    backgroundColor: "{colors.rose-hover}"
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
    height: "42px"
  chip-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.surface}"
  spec-pill:
    backgroundColor: "{colors.rose-soft}"
    textColor: "{colors.rose}"
    rounded: "{rounded.pill}"
    padding: "4px 12px"
  plan-card-featured:
    backgroundColor: "{colors.night-800}"
    textColor: "{colors.on-dark}"
    rounded: "{rounded.lg}"
    padding: "{spacing.card}"
---

# Design System: Drywall & Mudding Company

## Overview

**Creative North Star: "Under the Raking Light"**

The category standard for a premium trade contractor, executed at full craft. Two grounds alternate. Day sections sit on a warm gypsum-white field (the colour of dried compound) with warm graphite ink; night sections drop into a near-black graphite with a faint plum warmth, either solid or as full-bleed footage graded dark from the left and the bottom. One raspberry accent carries every action and every live value. It comes from the trade: dust-control and patching compounds that go on pink and dry to white, so the accent marks "work in progress, about to disappear under paint". On night it lightens to a pale rose rather than introducing a second hue.

Credibility comes from the trade's own specification set as type: finish levels (L0–L5), coats, drying hours and test dates, shown in display numerals and in a joint cross-section that builds layer by layer. Documents are rendered as UI (a sample finish sign-off with a light-sweep wall map, rows and photo tiles). Bricolage Grotesque, slightly condensed and heavy, gives headlines a hand-finished warmth; Hanken Grotesk carries body copy calmly.

Motion is slow and settled: Lenis smooth scroll, mask-line heading reveals, blur-to-sharp fade-ups, a scroll-linked word fill on the intro statement, the pinned services stage whose footage, readout and joint diagram change with the active service, and a raking-light demo whose light swings down on first view. Everything eases on one exponential ease-out curve and degrades to static under reduced motion.

**Key Characteristics:**
- Gypsum-white day sections alternating with warm graphite night sections and dark-graded footage.
- A single raspberry accent for action, live state and finish-level values.
- Bricolage display at 720–780 weight, 90–92% width, negative tracking; Hanken body.
- Specs shown as numerals and diagrams, never as adjectives.
- Pill controls, 28px slab containers, hairline rules, soft negative-spread shadows.
- One easing curve, cubic-bezier(0.16, 1, 0.3, 1), on every transition and reveal.

## Colors

### Primary
- **Raspberry** (rose, #b8235a): primary buttons, required markers, focus outlines, selection, open FAQ toggle, plan taglines, marquee separators, intro rules, spec pills, the coverage office pin. White on it is 6.1:1; on the gypsum ground it is 5.5:1.
- **Pressed Raspberry** (rose-hover, #9c1c4b): hover of primary buttons, with a rose-tinted glow shadow.
- **Rose Wash** (rose-soft, #f8dde7): tint behind spec pills and checkmarks, starter-button hover, halos. Raspberry text on it is 4.9:1.
- **Pale Rose** (rose-glow, #f59ab8): the accent on night (8.7:1 on night-800): focus outlines, the skim layer and active "Skim" legend item in the joint diagram, featured-plan tagline and checks, the range thumb ring, contact icons in the quote band.

### Neutral
- **Gypsum** (gypsum-bg): page ground. **Surface** white: cards, inputs, marquee, services, coverage, quote panel.
- **Chalk / Chalk 2**: tonal section fill (raking light, testimonials), light-button hover, FAQ toggle discs, the form photo note.
- **Ink / Ink 2 / Ink 3**: headings; body and labels; tertiary notes. Ink 3 on gypsum is 5.4:1.
- **Night 950–700** (#0b0a0b, #110f11, #171416, #221d20): hero, quote and footer (950); mobile menu (900); process, featured plan, services frame, coverage map, raking-light slab (800).
- **On-dark / On-dark 2**: primary and secondary text on night.

### Named Rules
**The One Rose Rule.** Raspberry is the only accent hue. Error states use a burnt orange-red (#c2410c border, #a33a0b text) so they never read as the accent. It marks action or live spec; it never decorates.

**The Graded Plate Rule.** Footage never sits raw behind text. Hero, quote and why-us plates are shaded with night-950 gradients; framed plates fade to night at the bottom and carry readouts on a blurred night slab.

## Typography

**Display:** Bricolage Grotesque Variable (wdth + wght axes), self-hosted via @fontsource-variable. **Body:** Hanken Grotesk Variable.

- **Display** (780, up to 6rem, 90% width): hero headline only, three short lines.
- **Headline** (760, clamp 2.3–4.3rem, 92% width): section headings revealed line by line from a mask.
- **Statement** (650): the intro statement with scroll-linked word fill; one per page.
- **Title** (760): service names and plan names.
- **Readout** (760, tabular): the finish level on the pinned stage; the proof strip uses the same face at 1.35rem.
- **Body** (400, 1.0625rem, 1.6) with measures capped at 40–62ch. **Label** (580, 0.88rem, sentence case).

**The Spec Is Type Rule.** Levels, coats, hours, angles and phone numbers are set in tabular figures, the important ones in display weight.

**The Sentence Case Rule.** No uppercase tracked labels and no eyebrows above headings. A caption naming a value ("Finish level" over the readout) is a readout, not a heading label.

## Layout

Centered 1360px container, fluid gutter, section padding clamp(96–176px). Section heads are two-column (headline left, lead right). The hero is full-viewport and bottom-aligned with a 380px quote starter on the right and a four-column proof strip under a hairline. The services section pins a framed footage stage (sticky at 104px) against six scrolling service rows (about 68svh each). Breakpoints: 1180px (nav collapses to burger; process and standards reflow), 960px (two-column grids stack; the pinned stage gives way to inline footage per service), 640px (single-column forms, stacked plan header, column controls in the light demo).

## Elevation & Depth

Tonal alternation first, then soft, wide, negative-spread shadows: **Soft** for resting cards, **Lift** for the services frame, featured plan and raking-light slab, **Deep on night** for white panels over night (quote form, finish sign-off). Glass (18–20px blur) only where content floats over moving footage: nav over the hero, the hero starter card, the services readout.

## Shapes

Pills for buttons, nav, chips, spec pills, the Level 4/5 segmented control. 12px for inputs and small tiles; 18px for the wall inside the light demo and stacked mobile footage; 28px for slabs. The logo is a 12/48 rounded graphite tile holding two gypsum boards and a raspberry crown of compound over the seam.

## Components

### Signature: joint cross-section (pinned services stage)
A 400×46 SVG inside the stage readout: two tapered-edge boards meet at a seam with two screws. As the active service changes, layers fade and settle in: paper tape (L1), coat 1 filling the taper, coat 2 wider, coat 3 widest and feathered, then a pale-rose skim line across the whole surface (L5), like pink compound before it dries white. A six-item legend (Board, Tape, Coat 1–3, Skim) lights up in step; Skim lights in pale rose.

### Raking-light demo
A night slab holding a gypsum wall rendered in CSS: a warm light gradient from the left, three vertical joints and one horizontal joint drawn as highlight/shadow crowns, and a grid of screw spots. Two custom properties drive it: `--rake` (light angle) and `--show` (how much the joints cast, near zero at Level 5). Controls: a range input (Raking ↔ Straight on) and a Level 4 / Level 5 segmented radio group, plus a live verdict line. On first view the light swings from 60° to 14° on its own.

### Finish sign-off (sample)
A white document on night: header with a "Sample" pill, a wall elevation with joint lines, a light sweep and two touch-up flags, a definition list (spec, board, coats, drying, light check), two photo tiles, and a primer-ready footnote.

### Buttons, chips, inputs, nav
As in the token block: primary pill with a trailing icon disc that nudges on hover; light variant on night; chips invert to ink when selected; inputs 52px with a raspberry focus halo; floating pill nav that turns from night glass to white glass after the hero, collapsing to a burger and full-screen night menu below 1180px.

## Do's and Don'ts

### Do
- Reserve #b8235a for actions and live spec values; use #f59ab8 for the same roles on night.
- Show finish levels, coats and drying as numerals and diagrams.
- Shade every footage plate with night-950 before placing text on it.
- Pair every quote CTA with the click-to-call link.
- Label sample testimonials and the sample sign-off visibly.

### Don't
- Introduce a second accent, gradient text, or warm "construction orange" (orange-red is reserved for errors).
- Use hard-hat or hammer clip art, icon-card grids, or "quality craftsmanship" filler.
- Claim certifications, memberships, years in business, insurance amounts or asbestos abatement.
- Use hard offset shadows or glass over flat backgrounds.
