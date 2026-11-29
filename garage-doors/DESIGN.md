---
name: Garage Door & Gate Company
description: Machined, operations-first commercial door and gate contractor site for Metro Vancouver stratas, warehouses and commercial buildings.
colors:
  red: "#c8102e"
  red-hover: "#a90d27"
  red-soft: "#f8dde1"
  red-glow: "#ff5a6a"
  steel-bg: "#eef0f1"
  surface: "#ffffff"
  tone: "#e3e6e8"
  tone-2: "#d6dade"
  steel: "#d5dadd"
  steel-2: "#b9c0c5"
  ink: "#121518"
  ink-2: "#434a51"
  ink-3: "#575f66"
  line: "rgba(18, 21, 24, 0.1)"
  line-strong: "rgba(18, 21, 24, 0.2)"
  graphite-950: "#0a0c0e"
  graphite-900: "#101316"
  graphite-800: "#161a1e"
  graphite-700: "#1f252a"
  graphite-600: "#2b3238"
  on-dark: "#eef0f1"
  on-dark-2: "#aab2b9"
  line-dark: "rgba(238, 240, 241, 0.13)"
typography:
  display:
    fontFamily: "Mona Sans Variable, Mona Sans, system-ui, sans-serif"
    fontSize: "clamp(2.9rem, 6.3vw, 5.8rem)"
    fontWeight: 760
    fontStretch: "116%"
    lineHeight: 0.98
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Mona Sans Variable, Mona Sans, system-ui, sans-serif"
    fontSize: "clamp(2.2rem, 4.6vw, 4.1rem)"
    fontWeight: 720
    fontStretch: "112%"
    lineHeight: 1.02
    letterSpacing: "-0.034em"
  statement:
    fontFamily: "Mona Sans Variable, Mona Sans, system-ui, sans-serif"
    fontSize: "clamp(1.7rem, 3.4vw, 3.05rem)"
    fontWeight: 600
    fontStretch: "106%"
    lineHeight: 1.17
    letterSpacing: "-0.028em"
  title:
    fontFamily: "Mona Sans Variable, Mona Sans, system-ui, sans-serif"
    fontSize: "clamp(1.9rem, 3.2vw, 2.8rem)"
    fontWeight: 720
    fontStretch: "110%"
    lineHeight: 1.06
    letterSpacing: "-0.035em"
  readout:
    fontFamily: "Mona Sans Variable, Mona Sans, system-ui, sans-serif"
    fontSize: "clamp(3.2rem, 6.4vw, 5.6rem)"
    fontWeight: 740
    fontStretch: "118%"
    letterSpacing: "-0.045em"
    fontFeature: "'tnum'"
  body:
    fontFamily: "IBM Plex Sans Variable, IBM Plex Sans, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  control: "9px"
  button: "11px"
  icon-cell: "7px"
  panel: "18px"
  chip: "8px"
  tag: "6px"
spacing:
  gutter: "clamp(20px, 4vw, 48px)"
  section: "clamp(96px, 12vw, 172px)"
  container: "1360px"
---

# Design System: Garage Door & Gate Company

## Overview

The category standard (premium commercial-service contractor) executed at full craft, in a world taken from the product itself: galvanized steel, graphite plant rooms, and the one thing on a commercial door that is always red, the safety-eye beam across the threshold. The page is cinematic and video-led like its siblings, but its geometry is machined rather than soft: squared-off 9–18 px radii, square icon cells inside buttons, stacked panel-joint rules, and type set semi-expanded so headings read like stencilled plant signage without becoming a costume.

The page persuades a strata manager, building operator or warehouse lead that this contractor understands the machine (springs, cables, cycles) and documents everything. Proof is shown as working instruments: a spring-life gauge, a door map in a sample service report, and the rising-door inspection sequence.

## Colors

### Primary
- **Signal red `#c8102e`**: the only accent on light ground. Primary buttons, the starter CTA, active plan border, checked boxes, coverage dots, the office pin. White text on it passes AA (5.9:1).
- **Red glow `#ff5a6a`**: the same hue lifted for dark ground (6.2:1 on graphite-900). Progress bars, step numbers, the "now checking" readout, active door parts.
- **Red soft `#f8dde1`**: tinted chips for service specs and plan check marks.

### Neutral
- **Steel ground `#eef0f1`** for the page, **white** for raised sections (services, coverage), **tone `#e3e6e8`** for the testimonials band.
- **Graphite `#0a0c0e` to `#2b3238`** for dark bays: hero, process, gauge, standards band, inspection, quote and footer. No navy, no warm cream: the neutrals are cool metal.
- **Ink `#121518`**, **ink-2 `#434a51`** (body secondary, 8:1), **ink-3 `#575f66`** (meta, 5.6:1 on steel ground).

### Named Rules
- **One red, one job.** Red marks action or live state. It never decorates a heading or fills a large surface.
- **The beam rule.** Red lines are thin and horizontal (marquee separators, intro rules, the report's door beam, the logo's threshold bar), echoing the photo-eye beam.

## Typography

**Mona Sans** (variable weight and width) for display, set at 106–118 % width so headings feel engineered and wide; **IBM Plex Sans** for body, forms and data. Plex's tabular numerals carry cycle counts, percentages and phone numbers.

### Hierarchy
- Display (hero h1): up to 5.8rem, 760, 116 % width, -0.04em.
- Headline (h2): up to 4.1rem, 720, 112 % width, balanced.
- Statement (intro word fill): up to 3.05rem, 600.
- Title (service names, proof title): up to 2.8rem.
- Readouts (services duty, gauge value): up to 5.6rem, 118 % width, tabular.
- Body: 1.0625rem / 1.6, measure held to 42–54ch.

### Named Rules
- Headings never carry an eyebrow label; masked lines rise like panels out of a floor channel.
- Numerals that change (cycles, %, years) are always tabular.

## Layout

12-column feeling without a grid framework: split heads (heading left, intro right, aligned to baseline), sticky media left with scrolling list right (services), full-bleed video bands, and a pinned 380svh inspection run. Container 1360 px, gutter clamp(20–48 px), section padding clamp(96–172 px). Below 960 px everything stacks; the services stage becomes inline video per service; the inspection stage moves above its checklist.

## Elevation & Depth

### Shadow Vocabulary
- `--shadow-soft`: offset 14 px, blur 34 px, for plan cards and map chips.
- `--shadow-lift`: offset 36 px, blur 70 px, for the services frame and featured plan.
- Report and quote panel: deep 40–50 px offset shadows on graphite.

### Named Rules
- Shadows always carry offset and blur; no zero-offset coloured halos. The recommended plan uses a 1 px red ring plus an offset red-tinted shadow.

## Shapes

Machined, not pill-shaped: controls 9 px, buttons 11 px with a 7 px square icon cell, chips 8 px, tags 6 px, panels 18 px, logo mark 11 px on a 48 grid. Check boxes and step nodes are rounded squares.

## Components

### Buttons
Dark, red (primary) or white (light) slabs with the label left and a square icon cell flush right; the cell nudges up-right on hover; press scales to 0.98.

### Chips
Rectangular-ish (8 px) toggles for radios and checkboxes; selected state is solid ink with white text and a check icon.

### Cards / Containers
Plan cards (white, graphite for the featured tier, red ring for the gauge's recommendation), testimonial cards, the sample service report, the quote panel. No card sits inside another card.

### Inputs / Fields
52 px controls, 1 px line-strong border, ink focus border with a soft ink ring; errors in #a3201a with text that names the fix. Dark variant for the hero starter.

### Navigation
Floating 16 px-radius bar, translucent graphite over the hero, white once scrolled; square burger morphs to an X; full-screen graphite menu with masked link reveals.

### Rising door inspection (signature)
A front-elevation SVG of a five-section door in its opening, with torsion shaft and springs, drums, cables, tracks, rollers, hinges, a jackshaft operator, photo eyes and the bottom seal. Scroll raises the door panel by panel under the header (the parkade video shows through), while the seven-point checklist ticks: the current part pulses red on the drawing, finished parts turn bright steel, finished boxes fill red. Readouts show % open, checks passed and the current check.

### Cycle gauge (signature support)
A graphite instrument panel: range input for cycles per day, a large tabular readout, expected life for 10k/25k/50k/100k-cycle springs as bars, and a suggested plan that re-rings the matching plan card.

### Sample service report
Door map of the building with the serviced opening highlighted and a red beam drawn under it, data rows, a segmented spring-life bar, before/after photos and a "Sample" tag.

## Do's and Don'ts

### Do:
- Show the machine: springs, cycles, safety tests and records.
- Keep red scarce and functional.
- Phrase compliance as process ("built to UL 325", "wiring under the proper electrical permit"), never as a credential claim.

### Don't:
- Don't use pill buttons, navy, cream grounds or soft blobs: those belong to the sibling sites.
- Don't add gradient text, eyebrow labels, icon-card grids or emoji.
- Don't put testimonials in JSON-LD; they are SAMPLE placeholders.
