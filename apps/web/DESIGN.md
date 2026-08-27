---
name: Attune
description: Soft sage grounds, teal signal, Newsreader brand — needs-fit connection without swipe theater.
colors:
  teal: "#1a6556"
  teal-mid: "#2a8a74"
  teal-hover: "#134d41"
  teal-soft: "#d0ebe3"
  ink: "#14241c"
  muted: "#4a5f55"
  hero-lede: "#354a40"
  bg: "#e8f0ec"
  bg-deep: "#d5e4dc"
  bg-mist: "#f2f7f4"
  surface: "rgba(255, 255, 255, 0.78)"
  surface-solid: "#f4f9f6"
  sand: "#c9b089"
  sand-soft: "rgba(201, 176, 137, 0.28)"
  line: "rgba(20, 36, 28, 0.11)"
  danger: "#a83d3d"
  on-teal: "#f4faf7"
typography:
  display:
    fontFamily: "Newsreader, Times New Roman, serif"
    fontWeight: 600
    letterSpacing: "-0.02em"
  brand-hero:
    fontFamily: "Newsreader, Times New Roman, serif"
    fontSize: "clamp(4.2rem, 12vw, 7.2rem)"
    fontWeight: 600
    lineHeight: 0.92
    letterSpacing: "-0.035em"
  brand-nav:
    fontFamily: "Newsreader, Times New Roman, serif"
    fontSize: "1.7rem"
    fontWeight: 600
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Newsreader, Times New Roman, serif"
    fontSize: "clamp(2rem, 4vw, 2.75rem)"
    fontWeight: 600
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Newsreader, Times New Roman, serif"
    fontSize: "1.4rem"
    fontWeight: 600
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Figtree, Helvetica Neue, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  lede:
    fontFamily: "Figtree, Helvetica Neue, sans-serif"
    fontSize: "1.2rem"
    fontWeight: 500
    lineHeight: 1.5
  label:
    fontFamily: "Figtree, Helvetica Neue, sans-serif"
    fontSize: "0.88rem"
    fontWeight: 600
rounded:
  panel: "18px"
  control: "12px"
  media: "14px"
  pill: "999px"
spacing:
  field: "1rem"
  gap-sm: "0.75rem"
  gap-md: "1.35rem"
  gap-lg: "1.75rem"
  section-y: "4.5rem"
  container-gutter: "1.25rem"
components:
  button-primary:
    backgroundColor: "{colors.teal}"
    textColor: "{colors.on-teal}"
    rounded: "{rounded.pill}"
    padding: "0.8rem 1.35rem"
  button-primary-hover:
    backgroundColor: "{colors.teal-hover}"
    textColor: "{colors.on-teal}"
    rounded: "{rounded.pill}"
    padding: "0.8rem 1.35rem"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0.8rem 1.35rem"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    rounded: "{rounded.pill}"
    padding: "0.8rem 0.5rem"
  button-danger:
    backgroundColor: "transparent"
    textColor: "{colors.danger}"
    rounded: "{rounded.pill}"
    padding: "0.8rem 1.35rem"
  chip:
    backgroundColor: "#ffffff"
    textColor: "{colors.muted}"
    rounded: "{rounded.pill}"
    padding: "0.42rem 0.8rem"
  chip-on:
    backgroundColor: "{colors.teal-soft}"
    textColor: "{colors.teal-hover}"
    rounded: "{rounded.pill}"
    padding: "0.42rem 0.8rem"
  panel:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
    padding: "1.85rem"
  input:
    backgroundColor: "#ffffff"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0.8rem 0.95rem"
---

# Design System: Attune

## Overview

**Creative North Star: "The Sage Signal Field"**

Attune’s visual world is a calm sage clearing: soft green grounds, a single committed teal signal, and Newsreader carrying the wordmark as the first thing you feel. The product is friends and dating for neurodivergent adults; the UI should read as needs-fit and battery-aware — never as loud swipe theater, purple dating gradients, or hype bravado.

Density stays open and readable. Surfaces are glassy panels on a fixed atmospheric field. Motion is brief rise-in and gentle hero drift, always honor `prefers-reduced-motion`. Confirmed visual rejections from the shipped craft: purple-on-white / purple-indigo themes, warm cream + terracotta default stacks, broadsheet hairline newspaper layouts, kickers/eyebrows above the brand, inset hero cards, and emoji as decoration.

**Key Characteristics:**
- Soft sage atmospheric grounds with sand wash accents
- Teal as the only committed interactive accent
- Newsreader display brand first; Figtree for body and UI
- Glassy frosted panels with soft ink-tinted shadows
- Full-bleed pill CTAs; no carded hero

## Colors

Sage field plus one teal signal. Neutrals are green-ink, not gray chrome.

### Primary
- **Committed Teal** (`#1a6556`): Primary buttons, active nav underline, scores, selected chips, progress bars, gallery dots, Plus feature marks. Hover deepens to **Teal Hover** (`#134d41`); mid tone **Teal Mid** (`#2a8a74`) appears in atmospheric hero washes.
- **Teal Soft** (`#d0ebe3`): Selected chip fill, own chat bubbles, featured price wash, gallery placeholders.

### Secondary
- **Warm Sand** (`#c9b089` / soft wash `rgba(201, 176, 137, 0.28)`): Atmospheric counterpoint in the page and hero gradients — never a second CTA color.

### Neutral
- **Ink** (`#14241c`): Primary text and brand.
- **Muted** (`#4a5f55`): Secondary copy, labels, nav idle, meta.
- **Hero Lede** (`#354a40`): Landing supporting sentence only.
- **Sage Mist / Field / Deep** (`#f2f7f4` → `#e8f0ec` → `#d5e4dc`): Fixed page gradient stack.
- **Glass Surface** (`rgba(255, 255, 255, 0.78)`) and **Solid Surface** (`#f4f9f6`): Panels, mechanism rows, modals.
- **Line** (`rgba(20, 36, 28, 0.11)`): Hairline borders and dividers.
- **On-Teal** (`#f4faf7`): Text on filled teal and inverted CTA-band buttons.
- **Danger** (`#a83d3d`): Errors, danger buttons, pass feedback — sparse.

### Named Rules
**The One Teal Rule.** Teal is the only committed accent for actions and selection. Sand warms atmosphere; it never competes for clicks.

**The Sage Field Rule.** Page chrome sits on the fixed sage mist→field→deep stack. Do not flatten to a single solid white or invent a dark theme.

## Typography

**Display Font:** Newsreader (with Times New Roman, serif)
**Body Font:** Figtree (with Helvetica Neue, sans-serif)

**Character:** Editorial serif for identity and section titles; calm geometric sans for reading and controls. Brand weight stays 600 with tight negative tracking — confident, not theatrical.

### Hierarchy
- **Brand hero** (600, `clamp(4.2rem, 12vw, 7.2rem)`, line-height 0.92): Landing `h1.brand-hero` — the word “Attune” as the dominant first-viewport signal.
- **Brand nav** (600, `1.7rem`): Sticky header wordmark.
- **Headline** (600, `clamp(2rem, 4vw, 2.75rem)`): Section `h2`, page-head titles (`clamp(2.1rem, 4vw, 2.8rem)`).
- **Title** (600, ~`1.4rem`–`1.55rem`): Panel/settings `h2`, profile names, price card titles.
- **Lede** (500, `1.2rem` hero / `1.05rem` section): One supporting sentence under display type.
- **Body** (400–500, ~`1rem`, line-height ~1.5): Default copy; keep ledes under ~28–36rem width.
- **Label** (600, `0.88rem`, muted): Form labels; prompt questions use teal at the same size.

### Named Rules
**The Brand-First Rule.** On the marketing first viewport, “Attune” in Newsreader is the hero. No eyebrow, kicker, or secondary headline may overpower it.

**The Two-Voice Rule.** Newsreader for brand and titles; Figtree for everything interactive and long-form. Do not introduce a third family.

## Layout

Content lives in a centered container `width: min(1080px, calc(100% - 2.5rem))`. The app shell is a full-height column with sticky frosted header (`min-height: 4.25rem`) and footer pushed to the bottom.

Landing first viewport: full-bleed atmospheric hero (`min-height: calc(100vh - 4.25rem)`), copy max-width ~34rem, CTA pair in a wrapping row. Below: section rhythm ~`4.5rem` / `5rem` vertical padding; three-up feature grid with hairline top rules (not cards); mechanism panel as a two-column glass block. At `≤820px`, grids collapse to one column, hero aligns to the bottom, profile cards stack.

Authenticated pages use page-head + panel / list / swipe stage patterns inside the same container — open density, generous gaps (`0.75rem`–`1.75rem`), no dashboard chrome.

### Named Rules
**The Full-Bleed Hero Rule.** Marketing hero atmosphere is edge-to-edge. Do not inset it in a card, side panel, or floating media frame.

## Elevation & Depth

Hybrid: tonal sage field + frosted glass + soft ink-tinted shadows. Depth is ambient, not hard offset or multi-layer glow.

### Shadow Vocabulary
- **Panel lift** (`0 14px 40px rgba(20, 36, 28, 0.09)`): Auth panels, profile cards, CTA band, chat compose, match modal.
- **Soft hover** (`0 6px 18px rgba(20, 36, 28, 0.06)`): Primary button hover, mechanism, match-row hover, featured price card.
- **Focus ring** (`0 0 0 3px rgba(26, 101, 86, 0.28)`): Inputs on focus; global `:focus-visible` uses `2px solid` teal with `3px` offset.

Frosted chrome: header `backdrop-filter: blur(16px)` on mist glass; panels/mechanism/chat compose typically `blur(8px–10px)`.

### Named Rules
**The Soft Shadow Rule.** Shadows stay diffuse and ink-tinted. No hard offset drops, neon glows, or stacked multi-shadow stacks outside this vocabulary.

## Shapes

Panels and large surfaces use **18px** (`--radius`). Controls and list rows use **12px** (`--radius-sm`). Photos, avatars, and gallery images use **~14px**. All primary actions, chips, and step-progress bars are **pills** (`999px`). Borders are quiet ink lines (`--line` or slightly stronger on inputs); empty states may use a dashed line. CTA band is a filled rounded plane, not a bordered card.

### Named Rules
**The Pill Action Rule.** Buttons and selectable chips are fully rounded pills. Square or lightly rounded CTAs are out of world.

## Components

### Buttons
Quiet, committed pills — teal fill for primary path; outlined secondary; ghost for low emphasis; danger outline for destructive.
- **Shape:** Pill (`999px`), padding `0.8rem 1.35rem`, weight 600
- **Primary:** Teal fill, on-teal text; hover → teal-hover, `translateY(-1px)`, soft shadow
- **Secondary:** Transparent, ink text, `rgba(20, 36, 28, 0.2)` border; hover soft white wash
- **Ghost:** Muted text, no border lift on hover
- **Danger:** Transparent with danger border/text; soft danger wash on hover
- **Disabled:** Opacity `0.45`, no transform/shadow
- **On CTA band:** Invert — light fill / teal-hover text; secondary becomes light outline

### Chips
White pill with quiet border for idle multi-select; **on** state fills teal-soft with teal-hover text and teal-tinted border. Used for neurotype tags, channels, environments, intents.

### Cards / Containers
Glass panels (`auth-panel` / `.panel`): surface fill, line border, panel shadow, blur, `1.85rem` padding; wide variant up to `880px`. Profile cards: same language in a two-column grid. Mechanism and price cards follow solid/surface variants — interaction containers, not decorative card grids on the hero. Empty states: dashed border, centered copy.

### Inputs / Fields
White fill, `12px` radius, ink border ~`rgba(20, 36, 28, 0.16)`, padding `0.8rem 0.95rem`, teal caret. Focus: teal-leaning border + focus ring (no default outline). Labels above, muted 600. Range inputs use `accent-color: teal`.

### Navigation
Sticky frosted header. Newsreader brand left. Figtree links muted; hover/active → ink; active gets **2px teal** bottom border. Guest: Log in text + Join primary pill. Authed: Discover / Likes / Matches / Plus / Needs / Settings + ghost Log out.

### Signature: Atmospheric Hero
Full-bleed layered gradients (sage mist wash left, teal/sand ellipses right, deep green base) with slow `drift` and light `rise` veils. Copy: brand hero + one lede + Start matching / I have an account. Mobile softens visual opacity and bottoms the copy.

### Signature: Discover / Swipe Deck
Profile card as the deck surface; teal Like / secondary Pass actions. Match modal: ink scrim + solid surface card. Compatibility **score** always teal tabular numerals.

## Do's and Don'ts

### Do:
- **Do** lead marketing and chrome with Newsreader “Attune” and one clear supporting sentence.
- **Do** keep primary actions on committed teal pills; use secondary/ghost for alternate paths.
- **Do** place app content in glassy panels on the sage field with soft ink shadows.
- **Do** honor `prefers-reduced-motion` (collapse animations/transitions).
- **Do** reserve sand for atmospheric wash only.

### Don't:
- **Don't** add kickers, eyebrows, floating badges, or promo chips over the hero.
- **Don't** introduce a second accent family (purple, terracotta, neon) or dark-mode invert.
- **Don't** card the hero or replace the atmospheric field with flat white / stock collage.
- **Don't** use Inter, Roboto, Arial, or system-ui as display or body.
- **Don't** treat uppercase stamp lettering or emoji as part of the type system.
