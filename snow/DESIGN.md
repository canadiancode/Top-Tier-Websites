---
name: Snow Removal Company
description: Cinematic, operations-first commercial snow contractor site for Metro Vancouver strata and commercial properties.
colors:
  ice: "#1f6feb"
  ice-hover: "#1a60cf"
  ice-soft: "#d9e8fd"
  ice-glow: "#8ec0ff"
  frost-bg: "#f5f8fb"
  surface: "#ffffff"
  frost: "#e9f0f8"
  frost-2: "#dbe7f4"
  ink: "#0b1726"
  ink-2: "#435468"
  ink-3: "#5d6d80"
  line: "rgba(11, 23, 38, 0.1)"
  line-strong: "rgba(11, 23, 38, 0.18)"
  navy-950: "#050d18"
  navy-900: "#07121f"
  navy-800: "#0a1a2e"
  navy-700: "#10243d"
  on-dark: "#eef4fb"
  on-dark-2: "#a9bbd0"
  line-dark: "rgba(238, 244, 251, 0.14)"
typography:
  display:
    fontFamily: "Manrope Variable, Manrope, system-ui, sans-serif"
    fontSize: "clamp(3rem, 6.6vw, 6rem)"
    fontWeight: 780
    lineHeight: 0.98
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Manrope Variable, Manrope, system-ui, sans-serif"
    fontSize: "clamp(2.3rem, 4.8vw, 4.3rem)"
    fontWeight: 760
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  statement:
    fontFamily: "Manrope Variable, Manrope, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 3.6vw, 3.25rem)"
    fontWeight: 650
    lineHeight: 1.16
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Manrope Variable, Manrope, system-ui, sans-serif"
    fontSize: "clamp(2rem, 3.4vw, 3rem)"
    fontWeight: 760
    lineHeight: 1.05
    letterSpacing: "-0.035em"
  title-sm:
    fontFamily: "Manrope Variable, Manrope, system-ui, sans-serif"
    fontSize: "1.3rem"
    fontWeight: 720
    letterSpacing: "-0.02em"
  numeric:
    fontFamily: "Manrope Variable, Manrope, system-ui, sans-serif"
    fontSize: "1.35rem"
    fontWeight: 760
    letterSpacing: "-0.02em"
    fontFeature: "'tnum'"
  body:
    fontFamily: "Onest Variable, Onest, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
    fontFeature: "'ss01', 'cv11'"
  body-lead:
    fontFamily: "Onest Variable, Onest, system-ui, sans-serif"
    fontSize: "1.12rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Onest Variable, Onest, system-ui, sans-serif"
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
    backgroundColor: "{colors.ice}"
    textColor: "{colors.surface}"
    rounded: "{rounded.pill}"
    padding: "8px 8px 8px 22px"
    height: "52px"
  button-primary-hover:
    backgroundColor: "{colors.ice-hover}"
  button-light:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "8px 8px 8px 22px"
    height: "52px"
  button-light-hover:
    backgroundColor: "{colors.frost}"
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
  trigger-pill:
    backgroundColor: "{colors.ice-soft}"
    textColor: "{colors.ice}"
    typography: "{typography.numeric}"
    rounded: "{rounded.pill}"
    padding: "4px 12px"
  plan-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "{spacing.card}"
  plan-card-featured:
    backgroundColor: "{colors.navy-800}"
    textColor: "{colors.on-dark}"
    rounded: "{rounded.lg}"
    padding: "{spacing.card}"
---

# Design System: Snow Removal Company

## Overview

**Creative North Star: "The Night Dispatch Desk"**

The system is the category standard for a premium commercial-service contractor, executed at full craft: the composure of a BrightView-class service brand with Stripe-level finish. It alternates between two grounds. Daylight sections sit on a cool frost-white field with deep winter-navy ink; night sections drop into graded navy, either solid or as full-bleed video plates shaded from the left and the bottom. One ice-blue accent carries every action and every live value, so the eye always lands on "what triggers service" and "how to get a quote".

Credibility comes from operational specifics set as typography (thresholds like "3 cm" and "< 1 °C" in tabular display numerals), from documents rendered as UI (a sample visit report with route map, rows, and photo proof), and from generous air between sections. Type is Manrope set large, heavy, and tightly tracked for headings; Onest carries body copy at a comfortable 1.0625rem. Controls are soft and pill-shaped; containers are large-radius slabs with diffuse, low-contrast shadows.

Motion is slow and settled: Lenis smooth scroll, mask-line heading reveals, blur-to-sharp fade-ups, a scroll-linked word fill on the intro statement, and a scroll-pinned services stage whose video plate and readout change with the active service. Everything eases on one exponential ease-out curve and degrades to static under reduced motion. The direction explicitly refuses snowflake clip art, icon-card grids, and stock "winter wonderland" fluff.

**Key Characteristics:**
- Frost-white day sections alternating with navy night sections and navy-graded video plates.
- A single ice-blue accent for action, live state, and threshold values.
- Manrope display at 720-780 weight with negative tracking; Onest body.
- Thresholds and times set as tabular display numerals, never as adjectives.
- Pill controls, 28px slab containers, hairline rules, soft negative-spread shadows.
- One easing curve, cubic-bezier(0.16, 1, 0.3, 1), on every transition and reveal.

## Colors

A cold, restrained palette: frost and navy neutrals doing almost all the work, with one saturated ice blue reserved for action and live signal.

### Primary
- **Dispatch Ice** (ice): primary buttons, required-field markers, focus outlines, text selection, active FAQ toggle, plan taglines, marquee separators, intro rules, the trigger-pill numerals. It is the only saturated hue on the page.
- **Pressed Ice** (ice-hover): the hover state of primary buttons, paired with a blue-tinted glow shadow.
- **Ice Wash** (ice-soft): tint behind trigger pills and checkmarks, the hover fill of the hero's white Continue button, and the halo ring around coverage dots and the success icon.
- **Night Glow** (ice-glow): the accent as it appears on navy. Focus outlines on dark sections, the logo's top bar, process step nodes, featured-plan tagline and checks, contact icons in the quote section.

### Neutral
- **Frost Ground** (frost-bg): the page background and scrollbar track.
- **Snow Surface** (surface): cards, inputs, the marquee band, the services section, the quote panel.
- **Frost** (frost) and **Deep Frost** (frost-2): tonal section fill (frost sections), light-button hover, nav link hover on the solid nav, FAQ toggle discs and their hover.
- **Winter Ink** (ink): headings and primary text; also the selected-chip fill and the logo tile.
- **Slate** (ink-2): body copy under headings, field labels, summaries.
- **Mist** (ink-3): tertiary text: optional markers, privacy notes, footers of testimonial cards, inactive service bodies.
- **Hairline** (line) and **Hairline Strong** (line-strong): rules between list rows and card sections; input and chip borders.
- **Night 950 / 900 / 800 / 700** (navy-950, navy-900, navy-800, navy-700): the night ramp. 950 under the hero, quote, and footer; 900 for the mobile menu; 800 for dark sections, the services frame, and the featured plan.
- **Snowlight** (on-dark) and **Dusk Text** (on-dark-2): primary and secondary text on navy.
- **Night Hairline** (line-dark): rules on navy.

### Named Rules
**The One Ice Rule.** Ice blue is the only accent hue. It marks action or live operational state; it never decorates. On navy it shifts to Night Glow rather than introducing a second color.

**The Graded Plate Rule.** Video never sits raw behind text. Every plate is shaded with navy-950 gradients (from the left and from the bottom on the hero; a full left-to-right wash on the quote band; a bottom fade inside framed plates) so white text holds AA contrast.

## Typography

**Display Font:** Manrope Variable (with Manrope, system-ui, sans-serif), self-hosted via @fontsource-variable
**Body Font:** Onest Variable (with Onest, system-ui, sans-serif), self-hosted via @fontsource-variable

**Character:** Manrope is set heavy (650-800) and tightly tracked so headlines read as engineered and confident; Onest is calm, open, and slightly geometric, with stylistic sets ss01 and cv11 on, so long operational copy stays easy.

### Hierarchy
- **Display** (780, clamp up to 6rem, 0.98): the hero headline only, two to three short lines, capped at 13ch.
- **Headline** (760, clamp 2.3-4.3rem, 1.02): section headings, revealed line by line from a mask, balanced wrapping.
- **Statement** (650, clamp 1.75-3.25rem, 1.16): the intro statement with scroll-linked word fill; one per page.
- **Title** (760, clamp 2-3rem, 1.05): service names in the pinned sequence and plan names (plans run slightly smaller, up to 2.6rem).
- **Title Small** (720, 1.3rem): step, standard, and point titles; card-level headings run 1.6-1.65rem at 760.
- **Numeric** (760, 1.35rem, tabular): threshold values in the hero trigger strip and trigger pills. The services readout scales the same treatment to clamp(3.5rem, 7vw, 6rem).
- **Body** (400, 1.0625rem, 1.6): default copy. Lead paragraphs under section headings run 1.1-1.12rem. Measures are capped between 40ch and 62ch.
- **Label** (580, 0.88rem, sentence case): form labels and small captions. Footer column headings use 0.86rem at 600 in Dusk Text.

### Named Rules
**The Numbers Are Type Rule.** Operational facts (cm, °C, times, phone numbers) are set in tabular figures, and the important ones in Manrope display weight. A threshold is shown, never described.

**The Sentence Case Rule.** All labels, badges, and captions are sentence case at normal tracking. Negative tracking is for display sizes only.

## Layout

A centered container (max 1360px) with a fluid gutter (clamp 20-48px) and generous vertical section padding (clamp 96-176px). Section heads are two-column grids: the headline on the left (about 1.2-1.3fr), a lead paragraph aligned to its baseline on the right (1fr). Content beneath is mostly asymmetric two-column (sticky media against a scrolling list, sticky aside against a form) or even multi-column rows (three intro points, four standards, five process steps along a hairline track).

The hero is full-viewport (at least 720px), bottom-aligned: headline and lede on the left, a 380px quote-starter card on the right, and a four-column trigger strip under a hairline. The services section pins a framed video stage (sticky at 104px) while each service row occupies about 68svh.

Breakpoints at 1180px (nav links collapse to the burger; process and standards reflow), 960px (two-column grids stack, the pinned stage gives way to inline media per service), and 640px (single-column forms, two-column trigger strip, tighter nav). Anchor scrolling is offset (scroll-padding-top 96px) to clear the floating nav.

## Elevation & Depth

A hybrid: depth comes first from tonal alternation (frost ground, white surfaces, navy sections) and from graded video, and second from soft, wide, negative-spread shadows that read as ambient lift rather than outlines. Glass appears only where content floats over video (nav, hero quote starter), using a translucent navy fill with backdrop blur.

### Shadow Vocabulary
- **Soft** (`box-shadow: 0 1px 2px rgba(11,23,38,0.04), 0 12px 32px -12px rgba(11,23,38,0.14)`): resting cards on light ground: plans, testimonials, map labels, office card.
- **Lift** (`box-shadow: 0 2px 4px rgba(11,23,38,0.05), 0 32px 64px -24px rgba(11,23,38,0.28)`): hero-level objects: the services video frame, the featured plan (with a 1px inner top highlight).
- **Deep on night** (`box-shadow: 0 40px 80px -40px rgba(0,0,0,0.6)` to `0 50px 100px -40px rgba(0,0,0,0.7)`): white panels sitting on navy: the quote form panel and the sample visit report.
- **Ice glow** (`box-shadow: 0 14px 30px -14px rgba(31,111,235,0.7)`): primary button hover only.
- **Focus halo** (`box-shadow: 0 0 0 4px rgba(31,111,235,0.16)`; on dark `rgba(142,192,255,0.18)`): focused inputs and selects.

### Named Rules
**The Ambient Shadow Rule.** Shadows are diffuse with a negative spread and low alpha, cast straight down. No hard offsets, no visible shadow edges.

**The Glass Over Video Rule.** Backdrop blur (18-20px, saturate 140%) is used only for elements that float above moving imagery.

## Shapes

Soft and consistent. Controls are full pills (999px): buttons, nav, nav links, chips, badges, trigger pills. Inputs and small inner tiles use the small radius (12px). Large containers (plans, testimonials, services frame, report, quote panel, map, eco media) use the large radius (28px); the stacked mobile service media uses the medium radius (18px). Circles mark nodes, checks, avatars, FAQ toggles, and the button's inner icon disc. Rules are 1px hairlines; the only heavier strokes are the 2px ice intro rule and the 2px services progress bar. The logo is a rounded tile (11/40) with three stepped bars like a cleared-lane readout.

## Components

### Buttons
Confident, tactile pills with a trailing icon disc.
- **Shape:** full pill (999px), minimum height 52px (60px large, 44px in the nav).
- **Primary:** Dispatch Ice fill, white label at weight 560, padding 8px 8px 8px 22px, with a 36px translucent-white disc holding an arrow-up-right (or phone) icon.
- **Hover / Focus:** fill darkens to Pressed Ice and gains the ice glow shadow; the icon disc nudges up-right and scales 1.06; press scales to 0.98. Focus is a 2px ice outline at 3px offset (Night Glow on dark).
- **Light:** white fill, ink label, frost icon disc; hover swaps to frost fill with a white disc. Used on navy (featured plan, nav "Free quote").
- **Call link:** inline phone icon plus tabular number at weight 560, underline on hover. Every CTA cluster pairs a button with the call link.

### Chips
- **Style:** 42px pill, white fill, Hairline Strong border, 0.93rem at weight 520; the native radio or checkbox is hidden over the whole chip.
- **State:** selected chips invert to a Winter Ink fill with white text; hover darkens the border; keyboard focus draws the ice outline on the chip.

### Cards / Containers
- **Corner Style:** 28px.
- **Background:** Snow Surface on light ground; navy-800 for the featured plan.
- **Shadow Strategy:** Soft at rest; Lift for the featured or framed object; Deep on night for white panels over navy (see Elevation & Depth).
- **Border:** 1px Hairline on white cards; transparent with a 1px inner top highlight on navy cards.
- **Internal Padding:** clamp(28px, 3.5vw, 48px) for plans and the quote panel; 36px 32px 30px for testimonials. Internal sections split with a hairline rule.

### Inputs / Fields
- **Style:** 52px minimum height, 13px 16px padding, 12px radius, Hairline Strong border, white fill, ice caret, 1rem text. Labels sit above at 0.88rem/580 in Slate; required marked with an ice asterisk, optional with a Mist "optional".
- **Focus:** border shifts to ice with a 4px translucent ice halo.
- **Error:** red border (#c53030) and a red-tinted halo with a short message below; the form-level error is a pale red block (12px radius). On dark (hero starter), selects use translucent fills with a Night Glow halo.

### Navigation
- **Style:** a floating pill (999px) inset 14px from the top, max 1320px wide. Over the hero it is translucent navy glass with white text; past the hero it turns to 82% white glass with ink text and a soft drop shadow. Links are 0.94rem/520 pills with a hover fill (white 12% on dark, frost on light).
- **Actions:** call link and a compact "Free quote" light button.
- **Mobile:** below 1180px links collapse into a 44px circular burger whose two lines rotate into an X; the menu is a full-screen navy-900 sheet with display-size links and contact details at the foot.

### Trigger Readouts (signature)
Thresholds as the product's proof. The hero trigger strip is a four-column row under a white hairline: a tabular display numeral ("24/7", "< 1 °C", "3 cm", "GPS") over a Dusk Text caption. In the services list each service carries an ice-on-ice-wash numeric pill beside its name; the pinned stage shows the active threshold in a huge white readout over the graded plate, with a 2px progress bar.

### Pinned Services Stage (signature)
A sticky, 28px-radius video frame with Lift shadow and a bottom navy gradient. As each service row scrolls into the active position, the plate crossfades, the readout changes, and inactive rows dim to grey. Below 960px it becomes inline framed media per service.

### Visit Report (signature)
A white document card on navy: header with a "Sample" pill, a 14px-radius route map with a drawn GPS route, a definition list of trigger, arrival, completion, and materials with tabular values, two photo tiles with time pills, and a small emailed-at footnote. Placeholder evidence is always visibly labeled "Sample".

## Do's and Don'ts

### Do:
- **Do** reserve ice (#1f6feb) for actions and live operational values; use ice-glow (#8ec0ff) for the same roles on navy.
- **Do** alternate frost-white and navy grounds, and shade every video plate with navy-950 gradients before placing text on it.
- **Do** set thresholds, times, and phone numbers in tabular figures, and key thresholds in Manrope at 760.
- **Do** keep controls pill-shaped (999px), inputs at 12px, and large containers at 28px.
- **Do** ease every transition and reveal on cubic-bezier(0.16, 1, 0.3, 1), with reveals around 0.9-1.05s and state changes 0.3-0.6s, and drop motion and video autoplay under prefers-reduced-motion.
- **Do** pair every quote CTA with the click-to-call phone link.
- **Do** label placeholder testimonials and sample reports visibly as samples.

### Don't:
- **Don't** introduce a second accent hue, gradients of ice into other hues, or warm "holiday" colors.
- **Don't** use snowflake clip art, icon-card grids, or stock "winter wonderland" imagery; use real operational footage graded to navy.
- **Don't** use uppercase tracked labels or small labels above section headings; headings stand on their own. A sentence-case caption naming a data value ("Dispatch trigger" over the readout) is a readout, not a heading label, and stays allowed.
- **Don't** use hard offset shadows or visible shadow edges; depth is ambient and tonal.
- **Don't** describe reliability with adjectives where a threshold, time, or log entry can be shown.
- **Don't** place glass blur over flat backgrounds; it belongs only over moving imagery.
