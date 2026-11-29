---
name: Pressure Washing Company
description: Cinematic, method-first exterior-cleaning site for homes, stratas and commercial properties in Metro Vancouver.
colors:
  jet: "#12b5d6"
  jet-hover: "#3cc6e2"
  jet-deep: "#006c86"
  jet-soft: "#d3f1f7"
  jet-glow: "#6fdcf0"
  concrete-bg: "#f1f3f2"
  surface: "#ffffff"
  tone: "#e6eae9"
  tone-2: "#d8dfde"
  ink: "#0e171b"
  ink-2: "#3f4c52"
  ink-3: "#56636a"
  line: "rgba(14, 23, 27, 0.1)"
  line-strong: "rgba(14, 23, 27, 0.18)"
  slate-950: "#061014"
  slate-900: "#09161b"
  slate-800: "#0d1e24"
  slate-700: "#14292f"
  on-dark: "#edf4f5"
  on-dark-2: "#a3b6bb"
  line-dark: "rgba(237, 244, 245, 0.14)"
  moss: "#55603f"
typography:
  display:
    fontFamily: "Red Hat Display Variable, Red Hat Display, system-ui, sans-serif"
    fontSize: "clamp(3rem, 6.6vw, 6rem)"
    fontWeight: 780
    lineHeight: 0.98
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Red Hat Display Variable, Red Hat Display, system-ui, sans-serif"
    fontSize: "clamp(2.3rem, 4.8vw, 4.3rem)"
    fontWeight: 760
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  statement:
    fontFamily: "Red Hat Display Variable, Red Hat Display, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 3.6vw, 3.25rem)"
    fontWeight: 650
    lineHeight: 1.16
    letterSpacing: "-0.03em"
  readout:
    fontFamily: "Red Hat Display Variable, Red Hat Display, system-ui, sans-serif"
    fontSize: "clamp(3.4rem, 6.4vw, 5.6rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.04em"
    fontFeature: "'tnum'"
  title:
    fontFamily: "Red Hat Display Variable, Red Hat Display, system-ui, sans-serif"
    fontSize: "clamp(2rem, 3.4vw, 3rem)"
    fontWeight: 760
    lineHeight: 1.05
    letterSpacing: "-0.035em"
  body:
    fontFamily: "Red Hat Text Variable, Red Hat Text, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Red Hat Text Variable, Red Hat Text, system-ui, sans-serif"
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
    backgroundColor: "{colors.jet}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "8px 8px 8px 22px"
    height: "52px"
  button-primary-hover:
    backgroundColor: "{colors.jet-hover}"
  button-dark:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.surface}"
    rounded: "{rounded.pill}"
  pressure-chip:
    backgroundColor: "{colors.jet-soft}"
    textColor: "{colors.jet-deep}"
    rounded: "{rounded.pill}"
    padding: "4px 12px"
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

# Design System: Pressure Washing Company

## Overview

**Creative North Star: "The Clean Pass"**

The category standard for a premium exterior-cleaning brand, executed at full craft. Day sections sit on a cool rinsed-concrete grey with wet-slate ink; dark sections drop into deep slate, either solid or as full-bleed video plates shaded from the left and bottom. One jet-cyan accent carries every action, live value and the wet edge of the signature interaction. Moss olive is not a brand colour: it only appears as data (grime overlays, the growth calendar).

Credibility comes from method set as typography (pressure figures such as "< 500" and "4,000" PSI in tabular display numerals), from documents rendered as UI (a sample job report with a before/after split and rows), and from generous air between sections. Red Hat Display is set large, heavy and tightly tracked for headings; Red Hat Text carries body copy at 1.0625rem.

Motion is slow and settled: Lenis smooth scroll, mask-line heading reveals (with a scroll fallback so fast scrolls never skip them), blur-to-sharp fade-ups, a scroll-linked word fill on the intro statement, and the clean pass. Everything eases on cubic-bezier(0.16, 1, 0.3, 1) and degrades under reduced motion. The direction refuses before/after clip art, sparkles, cartoon droplets and "blast it clean" bravado.

**Key Characteristics:**
- Concrete-grey day sections alternating with slate sections and slate-graded video plates.
- One jet-cyan accent; ink text on cyan fills; #006C86 for cyan text on light ground.
- Pressure and method shown as numbers, never adjectives.
- Pill controls, 28px slab containers, hairline rules, soft negative-spread shadows.

## Colors

### Primary
- **Jet** (jet): primary button fill (with ink label), the wet edge and meter in the clean pass, selected month in the growth calendar, coverage-map lit dots and office pin, success icon, open FAQ toggle, marquee separators and intro rules.
- **Jet Hover** (jet-hover): primary button hover, with a cyan glow shadow.
- **Jet Deep** (jet-deep): cyan as text or outline on light ground (focus rings, required markers, plan taglines, pressure chips, icons in light panels). 5.4:1 on the ground.
- **Jet Soft** (jet-soft): fill behind pressure chips and checkmarks; halo around the success icon.
- **Jet Glow** (jet-glow): cyan on slate (readout method label, featured plan tagline and badge, step nodes, focus on dark).

### Neutral
- **Concrete Ground** (concrete-bg), **Surface** (surface), **Tone / Tone 2** (tone, tone-2): page, cards and inputs, tonal sections and hovers.
- **Ink / Ink 2 / Ink 3**: headings, body, tertiary.
- **Slate 950–700**: the dark ramp (hero, quote, footer on 950; mobile menu 900; dark sections, frames and featured plan 800).
- **On Dark / On Dark 2**, **Line / Line Strong / Line Dark**: text and hairlines.

### Data-only
- **Moss** (moss) and two lighter olives: growth-calendar bars and the "dirty" side of the logo strip. Grime overlays tint with warm olive at 42–45% under `mix-blend-mode: multiply`.

### Named Rules
**The One Jet Rule.** Cyan marks action, live state or water. It never decorates.
**The Ink-on-Cyan Rule.** Cyan fills always carry ink text (7.4:1); white on cyan is not used.

## Typography

**Display:** Red Hat Display Variable. **Body:** Red Hat Text Variable. Both self-hosted via @fontsource-variable.

- **Display** (780, up to 6rem, 0.98): hero headline only.
- **Headline** (760, 2.3–4.3rem, 1.02): section headings revealed line by line from a mask.
- **Statement** (650, 1.75–3.25rem): the intro statement with scroll-linked word fill.
- **Readout** (800, 3.4–5.6rem, tabular): the clean-pass pressure value; a small body-weight unit sits on its baseline.
- **Title** (760, 2–3rem): service names; plan names run 1.7–2.15rem.
- **Body** (400, 1.0625rem, 1.6); leads 1.12rem; measures 40–62ch.
- **Label** (580, 0.88rem, sentence case).

**The Numbers Are Type Rule.** PSI, times and phone numbers use tabular figures; the important ones in display weight.

## Layout

Centred 1360px container, fluid gutter, section padding clamp(96–176px). Section heads are two-column (headline left, lead right on its baseline). The hero is full-viewport and bottom-aligned with a 380px quote starter on the right and a four-column proof strip under a hairline. Services pin a framed stage (sticky at 104px) against six ~68svh rows. Plans are three columns. Breakpoints at 1180px (burger nav), 960px (stacking; the stage gives way to an inline clean pass per service), 640px (single-column form, six-column calendar grid).

## Elevation & Depth

Tonal alternation and graded video first; soft, wide, negative-spread shadows second (`0 12px 32px -12px` at 14% ink for resting cards; `0 32px 64px -24px` at 28% for the services frame and featured plan; `0 40–50px 80–100px -40px` black for white panels on slate). Glass only over moving imagery: the nav, the hero starter and the clean-pass meter.

## Shapes

Pills for buttons, nav, chips, badges and pressure chips; 12px for inputs and small tiles; 18px for mobile service media and captions; 28px for large containers. The logo is a rounded slate tile (12/48) holding a white wand, a cyan spray fan and a clean-white / dirty-olive ground strip.

## Components

### Buttons
Pills with a trailing icon disc. **Primary:** jet fill, ink label, translucent-ink disc; hover lightens to jet-hover with a cyan glow; press scales 0.98. **Dark:** ink fill, white label (non-featured plan CTAs). Focus: 2px jet-deep outline at 3px offset (jet-glow on dark).

### Chips
42px pills, white with a strong hairline; selected chips invert to ink. Native inputs cover the chip; focus outlines the chip.

### Inputs
52px, 12px radius, strong hairline, jet-deep caret; focus turns the border jet-deep with a 4px cyan halo; errors in red with a message below. A tone-filled note explains photo submissions.

### The Clean Pass (signature)
A sticky 28px video frame. Over the footage, a grime layer (soil film, runoff streaks or moss growth, rendered to WebP by `scripts/grime-textures.mjs`) is clipped from the left by `clip-path: inset()` as the wet edge (2px white line with a cyan drop-shadow glow and a faint sheen) crosses with scroll. Each service owns a slice of the section's scroll; inside it the pass runs from 10% to 80%. A glass meter counts the pass (0–100%) and the readout shows method, pressure and detail. Below 960px every service row gets its own inline pass driven by that row's scroll. The sample job report repeats the device as a before/after split.

### Growth Calendar
Twelve month buttons with olive bars by growth level (cyan when selected, aria-pressed), and a live panel with the month, a growth badge, what is happening and what we would book. Defaults to the visitor's current month after hydration.

### Coverage Map
Fourteen communities plotted from real coordinates on a slate dot field; dots within reach of the Richmond yard light up cyan through a radial mask, with dashed routes drawn from the yard.
