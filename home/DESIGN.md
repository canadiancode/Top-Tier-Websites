---
name: Top Tier Websites
description: Pixel-built studio homepage for a two-person Vancouver web studio; paper ground, evergreen ink, orange and black slabs, blocks that stack into tiers on scroll.
colors:
  paper: "#f3eee4"
  fog: "#e4ded1"
  fog-press: "#d8d1c2"
  green: "#0b4f3a"
  green-deep: "#073626"
  green-2: "#0f6248"
  orange: "#ff5b1a"
  orange-lift: "#ff7a45"
  black: "#10110e"
  ink-soft: "#3e5e52"
  ink-faint: "#587166"
  error: "#a3260e"
  line: "rgb(11 79 58 / 0.32)"
typography:
  pixel-display:
    fontFamily: "Pixelify Sans, Geist Mono Variable, ui-monospace, monospace"
    fontSize: "clamp(4.5rem, 12vw, 11.5rem)"
    fontWeight: 600
    lineHeight: 0.82
    letterSpacing: "-0.02em"
  pixel-title:
    fontFamily: "Pixelify Sans, Geist Mono Variable, ui-monospace, monospace"
    fontSize: "clamp(2.8rem, 5vw, 5rem)"
    fontWeight: 600
    lineHeight: 0.9
  pixel-small:
    fontFamily: "Pixelify Sans, Geist Mono Variable, ui-monospace, monospace"
    fontSize: "clamp(1.8rem, 2.4vw, 2.4rem)"
    fontWeight: 600
    lineHeight: 1
  display:
    fontFamily: "Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 4.9vw, 5.3rem)"
    fontWeight: 540
    lineHeight: 0.96
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.6rem, 6vw, 6rem)"
    fontWeight: 520
    lineHeight: 0.94
    letterSpacing: "-0.04em"
  slab-headline:
    fontFamily: "Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.8rem, 7.6vw, 7.8rem)"
    fontWeight: 540
    lineHeight: 0.92
    letterSpacing: "-0.04em"
  title:
    fontFamily: "Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 2.4vw, 2.3rem)"
    fontWeight: 520
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  body-lead:
    fontFamily: "Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.05rem, 1.3vw, 1.25rem)"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.5
    fontFeature: "'ss01', 'cv11'"
  control:
    fontFamily: "Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 560
    letterSpacing: "-0.01em"
  label:
    fontFamily: "Geist Mono Variable, Geist Mono, ui-monospace, monospace"
    fontSize: "12px"
    fontWeight: 450
    lineHeight: 1.35
    letterSpacing: "0.01em"
    fontFeature: "'tnum'"
rounded:
  none: "0px"
spacing:
  gutter: "clamp(16px, 1.6vw, 24px)"
  section: "clamp(104px, 13vw, 208px)"
  container: "1680px"
  sky: "10vw"
  panel: "clamp(28px, 4vw, 60px)"
  cell: "clamp(16px, 1.6vw, 24px)"
components:
  tab-orange:
    backgroundColor: "{colors.orange}"
    textColor: "{colors.black}"
    typography: "{typography.control}"
    rounded: "{rounded.none}"
    padding: "0 6px 0 18px"
    height: "46px"
  tab-orange-hover:
    backgroundColor: "{colors.orange-lift}"
  tab-green:
    backgroundColor: "{colors.green}"
    textColor: "{colors.paper}"
    typography: "{typography.control}"
    rounded: "{rounded.none}"
    padding: "0 6px 0 18px"
    height: "46px"
  tab-green-hover:
    backgroundColor: "{colors.green-2}"
  tab-black:
    backgroundColor: "{colors.black}"
    textColor: "{colors.paper}"
    typography: "{typography.control}"
    rounded: "{rounded.none}"
    padding: "0 6px 0 18px"
    height: "46px"
  tab-sm:
    padding: "0 6px 0 14px"
    height: "38px"
  tab-lg:
    padding: "0 6px 0 22px"
    height: "58px"
  menu-tab:
    backgroundColor: "{colors.fog}"
    textColor: "{colors.green}"
    rounded: "{rounded.none}"
    padding: "0 22px"
    height: "clamp(64px, 9vh, 96px)"
  menu-tab-hover:
    backgroundColor: "{colors.green}"
    textColor: "{colors.paper}"
  menu-tab-cta:
    backgroundColor: "{colors.orange}"
    textColor: "{colors.black}"
  chip:
    backgroundColor: "{colors.fog}"
    textColor: "{colors.green}"
    rounded: "{rounded.none}"
    padding: "9px 14px"
  chip-hover:
    backgroundColor: "{colors.fog-press}"
  chip-selected:
    backgroundColor: "{colors.green}"
    textColor: "{colors.paper}"
  input-field:
    backgroundColor: "transparent"
    textColor: "{colors.green}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "11px 0 10px"
  founder-card:
    backgroundColor: "{colors.fog}"
    textColor: "{colors.green}"
    rounded: "{rounded.none}"
    padding: "clamp(18px, 2.2vw, 32px)"
  panel-green:
    backgroundColor: "{colors.green}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "{spacing.panel}"
  panel-paper:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.green}"
    rounded: "{rounded.none}"
    padding: "clamp(22px, 3.2vw, 52px)"
  slab-orange:
    backgroundColor: "{colors.orange}"
    textColor: "{colors.black}"
    typography: "{typography.slab-headline}"
    padding: "clamp(28px, 4vw, 64px) {spacing.gutter}"
  slab-black:
    backgroundColor: "{colors.black}"
    textColor: "{colors.paper}"
  slab-green:
    backgroundColor: "{colors.green}"
    textColor: "{colors.paper}"
  slab-fog:
    backgroundColor: "{colors.fog}"
    textColor: "{colors.green}"
  tag:
    backgroundColor: "{colors.orange}"
    textColor: "{colors.black}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "4px 9px"
---

# Design System: Top Tier Websites

## Overview

**Creative North Star: "The Stacked Tiers"**

The page is built the way the brand mark is built: out of square blocks. The mark is three tiers stepping up a 6 × 6 grid with the top tier in orange, and the whole site repeats that move. Pixel skylines rise out of each coloured section into the one above it, the Found / Chosen / Booked stage builds the mark tier by tier as you scroll, value slabs stack on top of one another, and the giant TOP TIER wordmark is drawn from the same cell alphabet. The lineage is huehaus.design, pinned by the user: dense, confident, grid-tabled, with big pixel words set against plain grotesque text.

Colour comes in full-bleed fields, not accents sprinkled on white. A warm paper ground carries deep evergreen ink; evergreen, near-black and signal-orange fields take whole sections; a second, darker cream (fog) marks objects that sit on paper (founder cards, menu tabs, chips, the fourth value slab). Every box is square-cornered, and a box that matters loses one corner to a chamfer. Hairline evergreen rules divide grid tables; there are no cards with shadows.

Motion is scrubbed, not timed, wherever blocks are involved: a section writes one `--p` scroll variable (0 to 1) and every cell, letter or step reads it against its own `--t` threshold, so the build is tied to the scrollbar and resolves to its end state under reduced motion or without JS. One-shot entrances (mask-line headings, blur-up reveals, the wordmark letters dropping in) use one exponential ease-out.

**Key Characteristics:**
- Paper ground, evergreen ink, full-bleed evergreen / black / orange fields; fog for objects resting on paper.
- Square cells everywhere: mark, wordmark, icons, skylines, glyphs, progress stairs.
- Zero radius; chamfered corners (one corner on panels, two on tabs).
- Pixelify Sans for giant words only; Geist for headlines and text; Geist Mono for data labels.
- Scroll-scrubbed pixel fields driven by one `--p` variable with per-cell `--t` thresholds.
- Fixed tabs top-right that switch tone to stay visible over any field, traced with a paper hairline.

## Colors

A pinned four-field palette (paper, evergreen, orange, black) plus one supporting cream; colour is spent in whole sections, not in highlights.

### Primary
- **Deep Evergreen** (green): the ink. All text on paper, hairline rules, input underlines, and the first full-bleed field (hero band, first service, contact, green panels). Its tints are the hover state of green tabs (**Lifted Evergreen**, green-2) and the darkest pixel tone in hero fields (**Forest Floor**, green-deep).

### Secondary
- **Signal Orange** (orange): the action and the top tier. Primary tabs, the top tier of the mark and of every pixel stair, the "O" of the wordmark, concept tags, focus outlines, text selection and caret. Always carries black text. **Orange Lift** (orange-lift) is its hover only.

### Tertiary
- **Near-Black** (black): the third field. The Work section, the black service, the black slab, the open-menu tab and the hero browser chrome. Carries paper text.

### Neutral
- **Warm Paper** (paper): the ground of the page, and the text colour on green and black fields.
- **Fog** (fog): the second cream. Founder cards, menu tabs, form chips, review cards, the fourth value slab. It reads as an object on paper; it is never the page ground.
- **Fog Press** (fog-press): hover on fog chips only.
- **Soft Ink** (ink-soft): secondary text on paper (ledes, bios, step bodies, form notes), 6.4:1.
- **Faint Ink** (ink-faint): placeholders on paper only, 4.6:1.
- **Brick** (error): field errors and the form error line.
- **Evergreen Hairline** (line): 1px rules for grid tables, FAQ rows, steps, footer cells, the menu foot. On coloured fields the hairline is the field's ink at 0.18 to 0.36 alpha.

### Named Rules
**The Field Not Accent Rule.** Evergreen, black and orange are spent as full-width section fields or solid objects. A new surface picks a field; it does not paint coloured text or borders onto paper.

**The Fog Is An Object Rule.** Fog marks things that sit on paper (cards, tabs, chips, the last slab). Sections are paper or a full field, never fog.

**The Black On Orange Rule.** Orange always carries black text (tabs, tags, the orange slab and service). Orange is never used as text on paper.

## Typography

**Display Font:** Pixelify Sans (falls back to Geist Mono)
**Body Font:** Geist Variable (with Geist, ui-sans-serif, system-ui)
**Label/Mono Font:** Geist Mono Variable (with ui-monospace)

**Character:** A blocky pixel face that only ever appears very large, set against a tight, slightly heavy grotesque that does all the reading; the mono is a quiet data voice, small and uppercase.

### Hierarchy
- **Pixel Display** (Pixelify 600, clamp(4.5rem, 12vw, 11.5rem), 0.82): the single giant words: Found / Chosen / Booked, the four service words (up to 13rem, 0.86), "Concept" in the Work title.
- **Pixel Title** (Pixelify 600, clamp(2.8rem, 5vw, 5rem), 0.9): founder names. Smaller pixel words at 1.8 to 3.6rem: process step names, the form title, the sent state, the footer name.
- **Display** (Geist 540, clamp(2.5rem, 4.9vw, 5.3rem), 0.96, -0.04em): the hero H1 only.
- **Headline** (Geist 520, clamp(2.6rem, 6vw, 6rem), 0.94, -0.04em, balanced): section headings. Slab titles go larger (540, up to 7.8rem); the Work and contact titles sit in the same family at their own sizes.
- **Title** (Geist 520, clamp(1.5rem, 2.4vw, 2.3rem), 1.1, -0.03em): beat lines, service notes, FAQ questions, case names.
- **Body Lead** (Geist 400, clamp(1.05rem, 1.3vw, 1.25rem), 1.5): section ledes, 28 to 38rem measure, soft ink on paper.
- **Body** (Geist 400, 17px, 1.5, ss01 + cv11): running text.
- **Control** (Geist 560, 15px, -0.01em): tab labels (13px small, 17px large).
- **Label** (Geist Mono 450, 12px, 0.01em, uppercase, tabular): data labels: table-cell heads, the hero metadata strip, tags, URLs, progress steps, form required/optional marks.

### Named Rules
**The Giant Words Rule.** Pixelify Sans is for one word or a name set large (1.8rem and up). Never sentences, never body, never buttons.

**The Mono Is Data Rule.** Geist Mono is for labels, tags, URLs, coordinates and metadata. Headlines and sentences are Geist.

## Layout

Full-bleed sections inside a 1680px container with a fluid gutter (16 to 24px); vertical rhythm is the section token (104 to 208px, 96px under 560px). Sections alternate paper and full fields, and coloured sections reserve `--sky` (10vw) of padding so the pixel skyline of the next section can rise into them. Asymmetric two-column splits are the norm (5/7 and 7/5 for heads and ledes, 5/7 in the hero band, 7/4 in slabs). Content is tabled: services sit in a 3-column hairline grid (a label cell with a glyph, a 2-column main cell, three info cells), process in a 6-column step row (3 at 960px, 2 at 560px), footer navigation in a 3-column cell grid. The Found / Chosen / Booked stage is pinned for 330vh; value slabs are sticky and stack at offsets of `i × clamp(40px, 4.6vw, 68px)`. Breakpoints at 1100, 960, 720 and 560px collapse splits to one column.

## Elevation & Depth

Flat. Depth comes from colour fields stacking (sticky slabs overlapping, skylines biting into the section above) and from clip-path silhouettes, not from shadow.

### Shadow Vocabulary
- **Window drop** (`box-shadow: 0 30px 60px -30px rgb(0 0 0 / 0.45)`): the hero browser window only, lifting the live concept site off the green band.
- **Paper hairline** (`filter: drop-shadow(1px 0 0 paper) drop-shadow(-1px 0 0 paper) drop-shadow(0 1px 0 paper) drop-shadow(0 -1px 0 paper)`): an outline, not a shadow; traces the fixed tabs' chamfered shape so they hold their edge over any field.

### Named Rules
**The Stack Not Lift Rule.** Things gain depth by overlapping in order (slabs, skylines), not by floating. The browser window is the one cast shadow.

## Shapes

Zero radius everywhere, including inputs. The signature is the chamfer, a 45° cut corner made with clip-path:
- **Panels lose one corner.** Top-right (`cut--tr`, clamp(16px, 2.2vw, 36px) default; 28 to 56px on the hero band, 24 to 48px on founder cards, case frames, the contact panel; 18px on the browser window). Top-left (`cut--tl`) on the green statement and footer panels. Menu tabs lose their bottom-right corner (18px). Chips lose top-right (7px).
- **Tabs lose two opposite corners**: top-right and bottom-left (8px small, 10px medium, 12px large).
- **Cut-line:** inside hairline grid tables, the chamfer is drawn rather than clipped, as a diagonal hairline across the top-left of the service label cell.
- **Pixel geometry:** everything else is square cells. The mark is a 6 × 6 grid of three tiers (bottom two rows green, middle two green from column 3, top two orange in columns 5 and 6). The wordmark alphabet is 6 × 7 cells per letter with a 1-cell gap; every letter but T is missing its top-left cell (O, I and E their bottom-right cell too), the same step the mark makes. Icons (arrow, down, plus, mail, phone) are drawn on a 6 × 6 grid. Service and value glyphs are 8 × 8 with one accent cell. All are `shape-rendering: crispEdges` SVG or grid cells, from `src/brand.js` and `Pixel.jsx`.

## Components

### Buttons (Tabs)
The studio's button is a chamfered tab, solid and square.
- **Shape:** two cut corners (top-right, bottom-left); no radius.
- **Anatomy:** label, then a square icon well (height minus 12px) tinted black at 12% (white at 12% on green/black) holding a pixel arrow.
- **Tones:** orange with black text (primary), green with paper, black with paper. Sizes: small 38px, medium 46px, large 58px.
- **Hover / Focus:** background eases to orange-lift or green-2 over 0.35s; the icon steps 2px up-right. Active scales to 0.98. Focus is a 2px currentColor outline inset 5px.
- **Text link:** the secondary action ("or book a call") is a 1px underline at 0.28em offset that turns orange on hover.

### Chips
- **Style:** fog fill, green text, 15px/520, one 7px chamfer at top-right.
- **State:** hover fog-press; selected green with paper text; focus 2px orange outline.

### Cards / Containers
- **Corner Style:** one chamfered corner (see Shapes).
- **Background:** fog on paper (founder cards, reviews), green panels on paper (statement about, footer about), paper panel on green (contact form).
- **Shadow Strategy:** none.
- **Founder card:** two columns: a 4:5 evergreen panel holding the founder as an animated voxel character (same 0.94 blocks, light and shadow as the hero), standing on a small green plinth, waving, blinking and turning toward the pointer; then text with a Pixelify name, mono role and soft-ink bio pinned to the bottom. A transparent still of each character is the fallback.

### Inputs / Fields
- **Style:** underline only, 1.5px green, transparent fill, 17px text, no radius; label 14px/560 above with a mono required/optional mark.
- **Focus:** underline turns orange with a 2px orange shadow beneath and a 4% green wash.
- **Error / Disabled:** brick underline and a 14px brick message; disabled tabs drop to 0.7 opacity.

### Navigation
- **Fixed tabs:** "Start a project" (orange preferred) and "Menu" (green preferred) sit 14px from the top-right as small tabs, traced in a paper hairline. On scroll they sample the colour painted under them (skyline cells included) and pick the first preferred tone not present (CTA: orange, black, green; Menu: green, black, orange, never matching the CTA); fog reads as paper. The CTA hides on mobile until the hero is passed.
- **Menu:** full-screen paper sheet that wipes down (clip-path, 0.65s). A 2-column grid of fog menu tabs (Geist 600, up to 3.2rem, bottom-right chamfer) that fill green on hover and reveal a pixel arrow; the CTA tab is orange and turns black. A hairline foot with mono labels holds email, phone, booking. The Menu tab becomes a black "Close" tab.

### Pixel Field (signature)
A grid of square cells, each with its own threshold `--t`, all reading the section's `--p`: `opacity = clamp(0, (p − t) × 7, 1)` ("in"), or `clamp(0, (t + 0.15 − p) × 7, 1)` ("out"). Thresholds are biased by row so fields build like a skyline. Uses: hero drift blocks (clear out as the hero leaves), the statement's top band, 30 × 3 skylines in the next section's colour rising above each service, Work and contact, 24 × 2 static teeth on each slab. Steeper multipliers serve stairs (×10, cells also drop 45%), process towers (×12), glyphs (×9); scrubbed letters floor at 0.14 opacity. Seeds are deterministic so prerendered HTML matches hydration.

### Value Slabs (signature)
Four full-width sticky slabs (orange, black, green, fog) that stack as you scroll, each with a toothed pixel top edge in its own colour, a giant Geist title, and an 8 × 8 glyph that builds from `--p`.

### Wordmark (signature)
TOP TIER drawn across the full width from the brand alphabet, one SVG path per letter (no seams), green with the "O" in orange; letters drop in one after another (0.07s stagger) on first view.

## Do's and Don'ts

### Do:
- **Do** build new surfaces from full fields (paper, green, black, orange) and put objects on paper in fog.
- **Do** cut one corner of any significant panel and two opposite corners of any tab; keep every radius at 0.
- **Do** drive any pixel or letter build from a section `--p` (0 to 1) with per-cell `--t` thresholds, and resolve to `--p: 1` under reduced motion.
- **Do** draw new marks, icons and glyphs on the square cell grid with `crispEdges`, from `src/brand.js` geometry where it exists.
- **Do** keep the fixed tabs' tone switch and paper hairline whenever a new field colour is introduced; add the colour to the tab sampler's palette.
- **Do** lay out dense information as hairline grid tables with mono labels heading each cell.

### Don't:
- **Don't** round corners or soften boxes with radius, pills or shadows; the browser window is the one cast shadow.
- **Don't** set Pixelify Sans below about 1.8rem or for sentences, body text or controls.
- **Don't** set headlines or sentences in Geist Mono; mono is for data labels.
- **Don't** put orange text on paper or paper text on orange; orange carries black.
- **Don't** use fog as a section ground.
- **Don't** animate pixel fields on a timer or loop; blocks follow the scrollbar.
