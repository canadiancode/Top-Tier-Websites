---
name: Electrical Company
description: Cinematic, compliance-first electrical contractor site for homes, stratas and commercial properties in Metro Vancouver.
colors:
  violet: "#6d28d9"
  violet-hover: "#5b21b6"
  violet-soft: "#ede5fd"
  violet-glow: "#b69cff"
  conductor: "#9a6040"
  conductor-live: "#d39466"
  paper-bg: "#f6f5f2"
  surface: "#ffffff"
  tone: "#eeece7"
  tone-2: "#e2dfd8"
  ink: "#15171a"
  ink-2: "#474b51"
  ink-3: "#62666d"
  line: "rgba(21, 23, 26, 0.1)"
  line-strong: "rgba(21, 23, 26, 0.18)"
  graphite-950: "#0c0d0f"
  graphite-900: "#111316"
  graphite-800: "#17191d"
  graphite-700: "#21252b"
  on-dark: "#f3f1ec"
  on-dark-2: "#b4b1aa"
  line-dark: "rgba(243, 241, 236, 0.14)"
  permit-paper: "#fffdf8"
typography:
  display:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontVariation: "'wdth' 112"
    fontSize: "clamp(3rem, 6.4vw, 5.8rem)"
    fontWeight: 780
    lineHeight: 0.98
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontVariation: "'wdth' 112"
    fontSize: "clamp(2.3rem, 4.8vw, 4.3rem)"
    fontWeight: 760
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  statement:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 3.6vw, 3.25rem)"
    fontWeight: 650
    lineHeight: 1.16
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "clamp(2rem, 3.4vw, 3rem)"
    fontWeight: 760
    lineHeight: 1.05
    letterSpacing: "-0.035em"
  stage-title:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.6rem, 2.6vw, 2.3rem)"
    fontWeight: 740
    letterSpacing: "-0.025em"
  numeric:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "1.35rem"
    fontWeight: 760
    fontFeature: "'tnum'"
  body:
    fontFamily: "Instrument Sans Variable, Instrument Sans, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Instrument Sans Variable, Instrument Sans, system-ui, sans-serif"
    fontSize: "0.88rem"
    fontWeight: 580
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
    backgroundColor: "{colors.violet}"
    textColor: "{colors.surface}"
    rounded: "{rounded.pill}"
    padding: "8px 8px 8px 22px"
    height: "52px"
  button-primary-hover:
    backgroundColor: "{colors.violet-hover}"
  button-light:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
  chip-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.surface}"
  spec-pill:
    backgroundColor: "{colors.violet-soft}"
    textColor: "{colors.violet}"
    typography: "{typography.numeric}"
    rounded: "{rounded.pill}"
  energize-card:
    backgroundColor: "{colors.graphite-900}"
    textColor: "{colors.on-dark}"
    rounded: "{rounded.lg}"
  permit-tag:
    backgroundColor: "{colors.permit-paper}"
    textColor: "{colors.ink}"
    rounded: "10px"
  plan-card-featured:
    backgroundColor: "{colors.graphite-800}"
    textColor: "{colors.on-dark}"
    rounded: "{rounded.lg}"
---

# Design System: Electrical Company

## Overview

**Creative North Star: "The Panel Directory"**

The category standard for a premium trade contractor, executed at full craft. Two grounds alternate: a warm paper-white day field with graphite ink, and graphite night sections, solid or as full-bleed video plates shaded from the left and bottom. One electric-violet accent, a nod to the colour of an arc flash, carries every action and every live value; on graphite it brightens to a violet glow rather than introducing a second hue. Copper appears only as metal: the bus bar and the conductors in the panel illustration.

Credibility comes from process shown as UI: the hero promise ("Wired right. Permitted. Passed."), spec readouts set as tabular display numerals (200 A, 48 A, 2700 K), a breaker panel that energizes as you scroll, a paper permit tag that collects its sign-offs, and a sample closeout report with before/after load bars. Archivo is set heavy and slightly expanded (wdth 112) so headings read like an equipment nameplate; Instrument Sans carries body copy. Hairline rules everywhere echo a panel directory.

Motion is settled and singular: Lenis smooth scroll, mask-line heading reveals, blur-to-sharp fade-ups, a scroll-linked word fill on the intro, the pinned services stage, and the energize sequence (the one authored moment). One exponential ease-out curve; under reduced motion, video falls back to posters and transforms stop.

**Key Characteristics:**
- Paper-white day sections alternating with graphite night sections and graphite-graded video.
- A single violet accent for action, live state and spec values; violet glow on dark. Copper only as conductor metal in the illustration.
- Archivo display at 740–790 weight, wdth 112, tracking no tighter than -0.035em; Instrument Sans body.
- Specs, amps, dates and times as tabular numerals, never adjectives.
- Pill controls, 28px slab containers, hairline rules, soft negative-spread shadows.
- Sample data always labelled "Sample".

## Colors

### Primary
- **Arc Violet** (violet, #6d28d9): primary buttons, required markers, focus rings, selection, open FAQ toggle, plan taglines, spec pills, marquee separators, intro rules, coverage dots, report "after" bar, the logo handle. White on violet is 7.1:1; violet on paper is 6.5:1.
- **Pressed Violet** (violet-hover, #5b21b6): primary button hover, with a violet-tinted lift shadow.
- **Violet Wash** (violet-soft, #ede5fd): tint behind spec pills and checkmarks, focus halos (violet on wash is 5.8:1).
- **Violet Glow** (violet-glow, #b69cff): violet on graphite (7.7:1 on graphite-800). Process nodes, the energize rail and meter, energized breaker handles, services progress bar, featured plan tagline, dark logo handle variant (#a78bfa).
- **Conductor** (#9a6040) and **Live Conductor** (#d39466): metal only, for the bus bar and the new wires in the energize panel; never used for UI.

### Neutral
- **Paper** (paper-bg), **Surface** (white), **Tone** and **Tone 2**: page ground, cards, toned sections (testimonials), FAQ toggle discs, photo note in the form.
- **Graphite Ink** (ink), **Slate** (ink-2), **Mist** (ink-3): text ramp on light ground (all ≥ 4.5:1 on paper).
- **Graphite 950 / 900 / 800 / 700**: the night ramp. 950 under the hero, video band, quote and footer; 900 for the mobile menu and the energize card; 800 for the process section and the featured plan; 700 for the panel enclosure.
- **On Dark** and **On Dark 2**: primary and secondary text on graphite.
- **Permit Paper** (#fffdf8): the permit tag only.

### Named Rules
**The One Violet Rule.** Violet is the only accent hue. It marks action or live electrical state and never decorates. Copper in the panel illustration is material, not accent.

**The Graded Plate Rule.** Video never sits raw behind text; every plate is shaded with graphite-950 gradients.

## Typography

**Display:** Archivo Variable (wdth axis, set to 112), self-hosted via @fontsource-variable.
**Body:** Instrument Sans Variable, self-hosted via @fontsource-variable.

- **Display** (780, up to 5.8rem): the hero headline only, three short lines.
- **Headline** (760, clamp 2.3–4.3rem): section headings, revealed line by line from a mask.
- **Statement** (650): the intro statement with scroll-linked word fill.
- **Title** (760): service names; plan names run up to 2.6rem.
- **Stage title** (740): energize step titles; inactive steps dim to 50% on-dark.
- **Numeric** (760, tabular): proof strip values, spec pills; the services readout scales it to clamp(3.5rem, 7vw, 6rem).
- **Body** (400, 1.0625rem/1.6), **Label** (580, 0.88rem, sentence case).

**The Numbers Are Type Rule.** Amps, colour temperatures, dates and times are shown in tabular figures, not described.

## Layout

Centered container (1360px) with fluid gutter and generous section padding. Section heads are two-column (headline left, lede right). The services section pins a framed video stage beside a scrolling list (≥960px; inline media per service below). The process section pins the energize card beside the step list on every size; below 960px the card sticks under the nav with a compact panel. Breakpoints: 1180px (nav collapses), 960px (grids stack), 640px (single-column form, two-column proof strip, map labels hidden).

## Elevation & Depth

Tonal alternation first, then soft, wide, negative-spread shadows. Glass appears only over moving imagery (nav over hero, hero quote starter, strata caption).
- **Soft:** resting cards on light ground.
- **Lift:** services frame, featured plan.
- **Deep on night:** white panels over graphite (quote form, closeout report, energize card).
- **Permit tag:** a short contact shadow plus a long soft drop, slightly rotated, as a hung paper tag.

## Shapes

Pills for controls, 12px inputs, 28px slabs, 18px stacked service media, 10px permit tag. The mark is a 12/48-radius graphite tile with a pale breaker slot and a violet handle in the ON position.

## Components

### Energize sequence (signature)
A graphite card holding: a status line (stage count, current stage name, "Sample" pill), the panel illustration (main 200 A, a copper bus bar, eleven existing circuits, three new ones), the permit tag, a calculated-demand meter (148 A of 200 A) and a five-segment rail. Scrolling the steps advances the stage: load calculated → permit filed (tag hangs in) → rough-in inspected (new breakers appear and conductors draw out through the knockouts) → final passed → energized (main and new breakers flip on in violet glow, conductors brighten to live copper, tag reads Closed).

### Spec readouts
Services carry a violet-on-wash spec pill; the pinned stage shows the active spec huge over the graded plate with a violet-glow progress bar.

### Closeout report
White document card: header with "Sample", before/after load bars (91% → 46% at peak), rows for scope, rough-in, final and BC Hydro reconnection, two photo tiles, and an emailed-at footnote.

### Buttons, chips, fields
Primary violet pill with trailing icon disc; light variant on graphite. Chips are 42px pills that invert to graphite when selected. Inputs are 52px, 12px radius, violet focus halo; errors in red with a message below.

## Do's and Don'ts

### Do
- Reserve violet for action and live electrical state; use violet glow on graphite.
- Shade every video plate before placing text on it.
- Show specs and dates as tabular numerals.
- Label illustrative evidence "Sample".
- Pair every quote CTA with the click-to-call link.

### Don't
- No lightning-bolt clip art, hazard stripes, or yellow-and-black "danger" costume.
- No second accent hue, gradient text, eyebrow labels, or icon-card grids.
- No credential, award, or years-in-business claims; describe process instead.
- No glass blur over flat backgrounds.
