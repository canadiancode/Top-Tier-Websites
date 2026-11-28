---
name: Tile & Stone Company
description: Cinematic, standards-first tile and natural stone installer site for Metro Vancouver homes, designers and strata.
colors:
  glaze: "#0d6e66"
  glaze-hover: "#0a5a53"
  glaze-soft: "#d5ebe6"
  glaze-glow: "#7fd1c4"
  mortar: "#c9c0b1"
  limestone-bg: "#f3f1ec"
  surface: "#ffffff"
  tone: "#e9e5dd"
  tone-2: "#ddd7cc"
  ink: "#161a19"
  ink-2: "#464d4a"
  ink-3: "#5c6461"
  line: "rgba(22, 26, 25, 0.1)"
  line-strong: "rgba(22, 26, 25, 0.2)"
  basalt-950: "#0b0f0e"
  basalt-900: "#101514"
  basalt-800: "#151c1a"
  basalt-700: "#1e2725"
  on-dark: "#f1f2ee"
  on-dark-2: "#aab4af"
  line-dark: "rgba(241, 242, 238, 0.14)"
typography:
  display:
    fontFamily: "Newsreader Variable, Newsreader, Georgia, serif"
    fontSize: "clamp(3rem, 6.6vw, 6rem)"
    fontWeight: 500
    lineHeight: 0.98
    letterSpacing: "-0.028em"
  headline:
    fontFamily: "Newsreader Variable, Newsreader, Georgia, serif"
    fontSize: "clamp(2.3rem, 4.8vw, 4.3rem)"
    fontWeight: 500
    lineHeight: 1.02
    letterSpacing: "-0.024em"
  statement:
    fontFamily: "Newsreader Variable, Newsreader, Georgia, serif"
    fontSize: "clamp(1.75rem, 3.6vw, 3.25rem)"
    fontWeight: 440
    lineHeight: 1.16
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Newsreader Variable, Newsreader, Georgia, serif"
    fontSize: "clamp(2rem, 3.4vw, 3rem)"
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: "-0.024em"
  title-sm:
    fontFamily: "Newsreader Variable, Newsreader, Georgia, serif"
    fontSize: "1.3rem"
    fontWeight: 560
    letterSpacing: "-0.01em"
  readout:
    fontFamily: "Newsreader Variable, Newsreader, Georgia, serif"
    fontSize: "clamp(2.6rem, 5.4vw, 4.6rem)"
    fontWeight: 480
    letterSpacing: "-0.03em"
    fontFeature: "'tnum', 'lnum'"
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
    backgroundColor: "{colors.glaze}"
    textColor: "{colors.surface}"
    rounded: "{rounded.pill}"
    padding: "8px 8px 8px 22px"
    height: "52px"
  button-light:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    height: "52px"
  chip-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.surface}"
  spec-pill:
    backgroundColor: "{colors.glaze-soft}"
    textColor: "{colors.glaze}"
    rounded: "{rounded.pill}"
  layers-panel:
    backgroundColor: "{colors.limestone-bg}"
    rounded: "{rounded.lg}"
  plan-card-featured:
    backgroundColor: "{colors.basalt-800}"
    textColor: "{colors.on-dark}"
    rounded: "{rounded.lg}"
---

# Design System: Tile & Stone Company

## Overview

**Creative North Star: "What's Under the Tile"**

The category standard for a premium trade contractor, executed at full craft, with a materials-library voice. Day sections sit on a warm limestone ground in basalt ink; night sections drop into basalt green-black, solid or as full-bleed footage graded from the left and bottom. One glaze-teal accent carries every action and every measured value, so the eye lands on "what standard is this held to" and "how do I get a quote".

Credibility comes from numbers set as type (1/8″ in 10 ft, 2″ laps, 24 h, 95%, ≤ 1/32″), from documents rendered as UI (a sample job report with a flood-test plan drawing), and from the signature cutaway that builds a tiled floor layer by layer. Headlines are Newsreader, an editorial serif, set medium weight with tight tracking; the turn of the hero line goes italic. Hanken Grotesk carries body copy. Small tile vocabulary recurs: diamond city markers and marquee separators (a tile set on point), a two-tile grout-joint mark above intro points, a grout-grid coverage map.

## Colors

- **Glaze** (#0d6e66): primary buttons, focus rings, selection, spec pills and readouts, active tabs' swatch, coverage markers, the membrane in the cutaway. The only saturated hue.
- **Glaze glow** (#7fd1c4): the accent on basalt (process nodes, featured-plan checks, contact icons).
- **Limestone / Tone / Surface**: page ground, tonal sections (testimonials, coverage map), cards and inputs.
- **Basalt ramp** (950–700): hero, process, video band, quote and footer.
- **Mortar** (#c9c0b1): setting-bed colour in the cutaway and the mark; never used for text.

**The One Glaze Rule.** Glaze marks action or a measured value. It never decorates.

## Typography

Newsreader (opsz + wght, self-hosted) for display, headlines, titles, readouts and the wordmark; Hanken Grotesk for body, labels and UI. Headlines are revealed line by line from a mask. Labels and captions are sentence case at normal tracking. No eyebrows above headings.

## Layout

Centred 1360px container, fluid gutter, generous section padding. Section heads are two-column (headline left, lede right). Services and Layers both use a sticky stage against a scrolling list; on mobile the services stage gives way to inline media, while the layers cutaway stays sticky (tabs hidden) so the signature survives on phones.

## Elevation & Depth

Tonal alternation first (limestone, white, basalt, graded footage), then soft negative-spread shadows. Glass only over moving footage (nav over hero, quote starter).

## Shapes

Pills for controls, 10px inputs, 24px slabs. Small radius-2 diamonds for markers. The mark is a rounded basalt tile holding the trade in section: two tiles with a grout joint, combed setting bed, glaze membrane, substrate.

## Components

- **Buttons:** pill with trailing icon disc; primary glaze, light white on basalt.
- **Spec pill / readout:** glaze on glaze-soft beside each service name; huge Newsreader readout over the pinned plate and in the layers panel.
- **Layers cutaway (signature):** stepped oblique SVG of four slabs; substrate always present with a sliding straightedge; membrane unrolls with a lapped seam; setting bed drops in with combed ridges; tile drops last with grout joints. Callout pins turn glaze for the active layer; tabs jump to each layer's text.
- **Job report:** white document on basalt with "Sample" tag, shower plan drawing with flood fill and slope arrows, definition rows, two photo tiles, footnote.
- **Chips, fields, FAQ, testimonials, coverage map:** as in the reference site, re-skinned to limestone and glaze.

## Do's and Don'ts

- **Do** show a number where an adjective is tempting.
- **Do** keep glaze for action and values; use glaze-glow on basalt.
- **Do** label sample data and testimonials as samples (in UI or code).
- **Don't** use tile-pattern wallpaper, marble textures behind body text, or before/after sliders.
- **Don't** add a second accent hue, gradient text, or eyebrow labels.
- **Don't** claim certifications, memberships, awards or years in business.
