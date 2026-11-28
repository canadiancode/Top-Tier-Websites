---
name: Asphalt & Paving Company
description: Cinematic, spec-first asphalt paving contractor site for Metro Vancouver homes, stratas and commercial properties.
colors:
  accent: "#f4b400"
  accent-hover: "#ffc52e"
  accent-soft: "#fbedc4"
  accent-glow: "#ffd25e"
  accent-ink: "#855c00"
  bg: "#f4f3f0"
  surface: "#ffffff"
  stone: "#eae8e3"
  stone-2: "#dfdcd5"
  ink: "#131416"
  ink-2: "#44464b"
  ink-3: "#5d5f64"
  line: "rgba(19, 20, 22, 0.1)"
  line-strong: "rgba(19, 20, 22, 0.2)"
  asphalt-950: "#0c0d0e"
  asphalt-900: "#111214"
  asphalt-800: "#17181b"
  asphalt-700: "#212226"
  on-dark: "#f2f1ee"
  on-dark-2: "#b3b0a9"
  line-dark: "rgba(242, 241, 238, 0.14)"
  mat-surface: "#1d1e21"
  mat-binder: "#36373c"
  mat-base: "#b4afa5"
  mat-subbase: "#918b80"
  mat-subgrade: "#6e5a49"
typography:
  display:
    fontFamily: "Overpass Variable, Overpass, system-ui, sans-serif"
    fontSize: "clamp(3rem, 6.6vw, 6rem)"
    fontWeight: 780
    lineHeight: 0.98
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Overpass Variable, Overpass, system-ui, sans-serif"
    fontSize: "clamp(2.3rem, 4.8vw, 4.3rem)"
    fontWeight: 760
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  statement:
    fontFamily: "Overpass Variable, Overpass, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 3.6vw, 3.25rem)"
    fontWeight: 650
    lineHeight: 1.16
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Overpass Variable, Overpass, system-ui, sans-serif"
    fontSize: "clamp(2rem, 3.4vw, 3rem)"
    fontWeight: 760
    lineHeight: 1.05
    letterSpacing: "-0.035em"
  title-sm:
    fontFamily: "Overpass Variable, Overpass, system-ui, sans-serif"
    fontSize: "1.3rem"
    fontWeight: 720
    letterSpacing: "-0.02em"
  numeric:
    fontFamily: "Overpass Variable, Overpass, system-ui, sans-serif"
    fontSize: "1.35rem"
    fontWeight: 760
    letterSpacing: "-0.02em"
    fontFeature: "'tnum'"
  body:
    fontFamily: "Public Sans Variable, Public Sans, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Public Sans Variable, Public Sans, system-ui, sans-serif"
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
    backgroundColor: "{colors.accent}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "8px 8px 8px 22px"
    height: "52px"
  button-dark:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.surface}"
    rounded: "{rounded.pill}"
    padding: "8px 8px 8px 22px"
    height: "52px"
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
  chip-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.surface}"
  spec-pill:
    backgroundColor: "{colors.accent-soft}"
    textColor: "{colors.accent-ink}"
    typography: "{typography.numeric}"
    rounded: "{rounded.pill}"
    padding: "4px 12px"
  plan-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "{spacing.card}"
  plan-card-featured:
    backgroundColor: "{colors.asphalt-800}"
    textColor: "{colors.on-dark}"
    rounded: "{rounded.lg}"
    padding: "{spacing.card}"
---

# Design System: Asphalt & Paving Company

## Overview

**Creative North Star: "The Section Drawing"**

The category standard for a premium service contractor, executed at full craft, with one idea carried everywhere: show what's underneath. Daylight sections sit on a warm concrete-grey ground with asphalt-black ink; night sections drop into asphalt black, either solid or as full-bleed paving footage shaded from the left and the bottom. One line-paint yellow accent does the work a painted stall line does on a lot: it marks action and direction, and nothing else.

Credibility comes from numbers set as type (150 mm, 2 lifts, 40 mm, 148 °C, 2% fall), from documents rendered as UI (a sample paving report with a drainage plan), and from the signature cross-section, where each layer is drawn in its own material texture at a constant millimetre scale. Type is Overpass (a highway-signage descendant) set heavy and tight for headings and readouts; Public Sans carries body copy.

Motion is slow and settled: Lenis smooth scroll, mask-line heading reveals, blur-to-sharp fade-ups, a scroll-linked word fill on the intro statement, a pinned services stage whose plate and readout change per service, and a pinned cross-section that lays layers from the soil up. One exponential ease-out curve everywhere; static under reduced motion.

**Key Characteristics:**
- Concrete-grey day sections alternating with asphalt-black sections and graded video plates.
- Line-paint yellow as a fill for action and direction; dark ochre when it must be text on light.
- Overpass display at 720-800 with negative tracking; Public Sans body.
- Depths, lifts, slopes and temperatures as tabular display numerals.
- Pill controls, 28px slabs, hairline rules, soft negative-spread shadows.
- Pavement materials drawn as textures (aggregate dots, flecked black, hatched soil), never as icons.

## Colors

Warm, mineral neutrals do almost everything; yellow is the only saturated hue.

### Primary
- **Line Yellow** (accent): primary button fill, nav CTA, starter arrow tile, FAQ open toggle, success disc, coverage dots, yard marker, report drain and flow arrows, lane dashes in the logo and the stall paint on the cross-section. Always paired with ink text when it is a fill.
- **Bright Yellow** (accent-hover): primary hover.
- **Yellow Wash** (accent-soft): spec pills, plan checks, the chosen-pricing note in the form, the success halo.
- **Sodium Glow** (accent-glow): the accent as text and lines on asphalt (featured plan tagline and checks, process nodes, focus outlines on dark).
- **Ochre** (accent-ink): the accent as text on light grounds (spec pill numerals, plan taglines, required asterisks, link buttons, testimonial quote marks). 5:1 or better on white and concrete.

### Neutral
- **Concrete** (bg), **White** (surface), **Stone / Stone 2** (stone, stone-2): page ground, cards and inputs, tonal sections and the cross-section tab track.
- **Asphalt Ink** (ink), **Graphite** (ink-2), **Slate** (ink-3): headings, body, tertiary text.
- **Asphalt 950 / 900 / 800 / 700**: the dark ramp. 950 under hero, quote and footer; 900 mobile menu; 800 process section, featured plan and coverage map; 700 dark-button hover.
- **On-dark / On-dark 2**: primary and secondary text on asphalt.
- **Materials** (mat-surface, mat-binder, mat-base, mat-subbase, mat-subgrade): only inside the cross-section, its legend swatches and the report plan.

### Named Rules
**The Paint Rule.** Yellow is paint: it is laid down as a fill (button, dash, arrow, drain), never sprayed across text on light ground. When yellow must be read as text on light, it becomes Ochre.

**The Graded Plate Rule.** Video never sits raw behind text. Plates are shaded with asphalt-950 gradients so white text holds AA.

## Typography

**Display Font:** Overpass Variable (self-hosted via @fontsource-variable)
**Body Font:** Public Sans Variable (self-hosted via @fontsource-variable)

**Character:** Overpass descends from the lettering on North American highway signs, so headings and readouts feel like road-side information: plain, wide-open, legible at speed. Public Sans is a sober civic sans for long copy.

### Hierarchy
- **Display** (780, up to 6rem, 0.98): hero headline only, three short lines.
- **Headline** (760, 2.3-4.3rem): section headings, revealed line by line from a mask.
- **Statement** (650, 1.75-3.25rem): the intro statement with scroll-linked word fill.
- **Title** (760, 2-3rem): service names; plan names run up to 2.6rem.
- **Title Small** (720, 1.3rem): step, point and standard titles; cross-section legend names at 1rem.
- **Numeric** (760-780, tabular): proof strip values, spec pills, the services readout (up to 6rem) and the section-depth readout (up to 4rem).
- **Body** (400, 1.0625rem, 1.6); lead paragraphs 1.1-1.12rem; measures 40-62ch.
- **Label** (580, 0.88rem, sentence case): form labels and captions.

### Named Rules
**The Numbers Are Type Rule.** Depths, lifts, slopes and temperatures are shown as numerals in Overpass, never described with adjectives.

**The Sentence Case Rule.** All labels, badges and captions are sentence case at normal tracking; no eyebrow labels above headings.

## Layout

Centered container (max 1360px) with a fluid gutter and generous section padding. Section heads are two-column (headline left, lead right, baseline aligned). The hero is full-viewport and bottom-aligned with a 380px quote starter on the right and a four-column proof strip under a hairline. The services section pins a framed video stage (sticky at 104px) beside a scrolling service list. The cross-section section is a 300vh track whose inner frame is sticky for the full viewport on wide screens: controls, readout and legend on the left, the drawing on the right.

Breakpoints at 1180px (nav collapses to the burger, plans stack, process reflows), 960px (two-column grids stack, pinned stages give way to inline media; the cross-section re-orders to tabs, readout, drawing, legend and builds once in view), and 640px (single-column forms, three-column tab grid, smaller mm scale).

## Elevation & Depth

Tonal alternation first (concrete, white, asphalt, graded video), then soft wide shadows: **Soft** for resting cards (plans, testimonials, map labels, current legend row), **Lift** for framed objects (services stage, cross-section stage, featured plan), **Deep on night** for white panels on asphalt (quote panel, paving report). Glass blur only over moving video (nav over hero, hero starter, intro media tag).

## Shapes

Pills (999px) for buttons, nav, chips, tabs and spec pills; 12px for inputs and small tiles; 14-18px for the report plan and stacked mobile media; 28px for slabs (plans, testimonials, frames, cross-section stage, quote panel, map). The logo is an 11/48 rounded tile.

## Components

### Buttons
Pills with a trailing icon disc. **Primary**: Line Yellow fill, ink label, translucent-ink disc; hover brightens and adds a yellow glow. **Dark**: ink fill, white label (non-featured plan CTAs). **Light**: white fill on asphalt (nav CTA over the hero). Press scales to 0.98. Focus: 2px ink outline (Sodium Glow on dark).

### Quote starter and form
The hero starter asks two questions (project type, city) and prefills the full form. The form adds trade fields: property type, project, approximate area, current surface (multi-select chips), timeline (single-select chips), how they heard, and a photo note pointing to the confirmation email. Validation names the problem and the fix; a honeypot field catches bots.

### Spec readouts
Each service carries a yellow-wash pill with its governing number; the pinned stage shows the active number in a huge white readout over the graded plate, with a 2px progress bar.

### Cross-section builder (signature)
Three pressed-state tabs (Driveway, Strata & car parking, Truck & fire lanes). A 0-600 mm ruler, a dashed level line with a dark depth pill, and layers stacked from native soil up, each in its own texture, labelled with name and depth. Layers animate their height (0.9s ease-out); the yellow stall paint appears on the surface course for lot sections. The legend lists layers top-down with material and role; unplaced rows dim, the newest placed row lifts onto a white card.

### Paving report (sample)
White document card on asphalt: header with a "Sample" pill, a drainage plan with animated flow arrows to a trench drain, a definition list of the as-built section, proof-roll result, mix temperature and area, two photo tiles with time pills, and an emailed-at footnote.

## Do's and Don'ts

### Do:
- **Do** use Line Yellow as a fill with ink text, and Ochre when the accent must be text on light.
- **Do** show depths, lifts, slopes and temperatures as tabular numerals.
- **Do** draw pavement layers as their materials, at a constant mm scale.
- **Do** shade every video plate before placing text on it.
- **Do** pair quote CTAs with the click-to-call link.
- **Do** label sample testimonials and the sample report as samples.

### Don't:
- **Don't** add a second accent (no safety orange, no cone stripes, no hazard chevrons).
- **Don't** use icon-card grids, hard-hat stock imagery or "under construction" tropes.
- **Don't** use eyebrow labels, gradient text or colored side borders.
- **Don't** claim warranties, certifications, years in business or review counts that don't exist.
- **Don't** put glass blur over flat backgrounds.
