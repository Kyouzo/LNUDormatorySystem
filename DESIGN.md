---
name: LNU Dormitory Portal
description: Dormitory Record Book — a ledger-green, paper-and-ink management portal for the Leyte Normal University Dormitory Office.
colors:
  shell: "#0d3528"
  shell-deep: "#09261c"
  shell-raise: "#134635"
  on-shell: "#f4f7f2"
  on-shell-muted: "#d2e6d9"
  on-shell-accent: "#8fd8b8"
  ground: "#f1f4ec"
  ground-deep: "#e7ece1"
  paper: "#ffffff"
  paper-3: "#f7f9f4"
  ink: "#14231c"
  ink-2: "#2f4038"
  muted: "#56675e"
  line: "#d8e0d6"
  line-strong: "#b9c6b8"
  line-hover: "#7e9585"
  placeholder: "#5f7268"
  accent: "#15563f"
  accent-deep: "#0f3a2c"
  accent-hover: "#0c3d2d"
  accent-soft: "#e3efe8"
  focus: "#1a7a58"
  action-bg: "#15563f"
  action-fg: "#ffffff"
  success: "#16623f"
  success-soft: "#dff1e6"
  warning: "#7c5200"
  warning-soft: "#f8eed4"
  danger: "#a92a20"
  danger-soft: "#fae7e4"
  info: "#1c4f8a"
  info-soft: "#e4edf8"
  ochre: "#a97a1c"
  ochre-tint: "#f7f0dd"
  ochre-line: "#e6c98a"
  qr-ink: "#0b2a20"
  dark-shell: "#0a1f18"
  dark-ground: "#0c1512"
  dark-paper: "#14231c"
  dark-ink: "#e9f1ec"
  dark-accent: "#8fd8b8"
typography:
  display:
    fontFamily: "Public Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Public Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Public Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Public Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "0em"
  label:
    fontFamily: "Public Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "0.02em"
  mono:
    fontFamily: "Roboto Mono, ui-monospace, Cascadia Mono, Consolas, monospace"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.01em"
rounded:
  card: "14px"
  control: "10px"
  control-sm: "8px"
  micro: "6px"
  stamp: "4px"
  pill: "999px"
spacing:
  xs: "0.25rem"
  sm: "0.5rem"
  md: "1rem"
  lg: "1.25rem"
  xl: "1.5rem"
  card: "1.25rem 1.35rem"
components:
  button-primary:
    backgroundColor: "{colors.action-bg}"
    textColor: "{colors.action-fg}"
    rounded: "{rounded.control}"
    padding: "0.6rem 1.1rem"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.action-bg-hover}"
    textColor: "{colors.action-fg}"
    rounded: "{rounded.control}"
  button-secondary:
    backgroundColor: "{colors.ground-deep}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0.6rem 1.1rem"
  button-ghost:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0.6rem 1.1rem"
  button-outline:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.accent}"
    rounded: "{rounded.control}"
    padding: "0.6rem 1.1rem"
  button-danger:
    backgroundColor: "{colors.danger}"
    textColor: "{colors.action-fg}"
    rounded: "{rounded.control}"
    padding: "0.6rem 1.1rem"
  input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0.65rem 0.85rem"
    height: "46px"
  panel:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "1.25rem 1.35rem"
  stamp-badge:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.stamp}"
    padding: "0.28rem 0.68rem"
  status-chip:
    backgroundColor: "{colors.shell}"
    textColor: "{colors.on-shell}"
    rounded: "{rounded.stamp}"
    padding: "0.28rem 0.6rem"
---

# Design System: LNU Dormitory Portal

## Overview

**Creative North Star: "Dormitory Record Book"**

The portal is a working ledger, not a brochure. Its shell is ledger-green book cloth, the ground is green-tinted paper, and every record sits on a white sheet with one crisp rule and no shadow. Structure carries the authority: double-rule ledger headings, squared double-ring stamps for state, tabular figures for IDs and dates, and one tabular mono face where a number must be read digit by digit. Nothing is decorative that could be a record.

The register is Operate mode: a workhorse sans at a tight, fixed rem scale, flat surfaces, standard product controls in sentence case, 150–200ms state transitions, and a second neutral layer (the darker green rail) to separate navigation from content. Motion is limited to one quiet hero entrance, hover/press micro-feedback, and the theme cross-fade; there is no scroll choreography, parallax, tilt or card reveal.

The world stays grounded in the subject: a university dormitory office that keeps gate passes, room checks, payment receipts and conduct records. The LNU seal anchors the rail and auth panel, the faint curved facade line art is the only background texture, and the QR gate pass stays a real scan target — dark ink on white paper in both themes.

**Key Characteristics:**

- Ledger-green book-cloth shell, green-tinted paper ground, white ruled panels.
- Flat: panels carry a single 1px border and no shadow; depth comes from tonal layering only.
- Squared double-rule ink stamps (`4px` radius) for every state, badge and chip; pills only for small controls.
- Public Sans for everything; Roboto Mono only for student IDs, codes and timestamps.
- Fixed rem type scale, headings never fluid (`clamp`); sentence-case, standard buttons and controls.
- One signature move: the double-rule ledger line and ink-stamp state treatment.

## Colors

A two-ink world — ledger green and record ink on green-tinted paper — with four state inks and an ochre accent reserved for legacy gold roles.

### Primary

- **Ledger Green** (`--shell`): sidebar rail, hero and status bands, login aside, and the primary button fill via `--action-bg`. Darker **Book Cloth Deep** (`--shell-deep`) separates rail footer and nested rail blocks.
- **Record Accent** (`--accent`): links, focus text, active nav ink, stat values and outline button strokes on paper. Hover deepens to `--accent-hover`; `--accent-deep` is the strongest link ink.
- **Action Green** (`--action-bg` / `--action-fg`): filled primary controls. In dark theme these flip to mint on deep green-black (`#8fd8b8` on `#082019`).

### Secondary

- **Ochre Stamp** (`--gold` and `--gold-tint` / `--gold-line`): the only warm note. Used for "NEW", pending and unchecked stamps, the soft `.gold` button, and series two. Never for body text on white; on tint it uses `--ink`.

### Tertiary

- **State Inks** — success green, warning amber-brown, danger brick, info blue, each paired with a pale tint for stamp backgrounds. Text on its own tint clears 4.5:1 in light and dark.

### Neutral

- **Paper Ground** (`--ground`, `--ground-deep`): page background and banded sections.
- **Record Paper** (`--paper`, `--paper-3`): cards, panels, dialogs, table bodies; `--paper-3` is the quiet inner sheet.
- **Ink** (`--ink`, `--ink-2`): headings and primary text; body secondary. **Muted Ink** (`--muted`) for notes, meta and table headers; **Placeholder** (`--placeholder`) for empty fields.
- **Ruled Lines** (`--line`, `--line-strong`, `--line-hover`): card borders, input strokes, hover strokes.
- **Dark Theme**: the same roles invert around green-black ground (`#0c1512`), deep-paper panels (`#14231c`), mint text and mint accent (`#8fd8b8`). The rail goes darker (`#0a1f18`), not lighter.

### Named Rules

**The Stamped State Rule.** State is always a squared double-rule stamp — border plus inset ring, `4px` radius, never a pill, never a filled gradient. Pills exist only for small round controls (theme toggle, count bubble).

**The QR Contract Rule.** `--navy-900` stays a dark ink in both themes because the attendance script reads it to draw the QR matrix; the QR frame stays white in dark mode.

## Typography

**Display Font:** Public Sans (with ui-sans-serif, system-ui, Segoe UI fallback)
**Body Font:** Public Sans
**Label/Mono Font:** Roboto Mono (codes, IDs and timestamps only)

**Character:** Institutional, plain-spoken and legible — a government-form sans that holds up in dense tables. The mono face is a tool, not a style: it appears only where characters must be distinguished one from another.

### Hierarchy

- **Display** (700, `1.875rem`, 1.15, -0.025em): page hero headings only; drops to `1.5rem` at mobile.
- **Headline** (600, `1.5rem`–`1.25rem`, 1.2): section titles, dialog titles, panel heads.
- **Title** (600, `1.125rem`, 1.3, -0.015em): card titles, stat labels with value weight, list item names.
- **Body** (400, `1rem` / `0.9375rem`, 1.55): paragraphs, table cells, form inputs; helper text at `0.875rem`–`0.8125rem`.
- **Label** (600, `0.75rem`, 0.02em, sentence case): stat captions, table headers, form labels and chips. Never uppercase tracked-out eyebrows above a heading.
- **Mono** (500, `0.875rem`): student IDs, room codes, reference numbers, QR payload text.

### Named Rules

**The No Kicker Rule.** No eyebrow, overline or kicker text above a heading. The heading leads; dates and sub-labels sit under it.

**The Mono Only For Codes Rule.** Roboto Mono appears only on identifiers, codes and timestamps. Prose, labels and headings stay in Public Sans.

## Layout

An app shell pairs a fixed `264px` ledger-green rail (brand seal + workspace name, nav list, footer account block) with a fluid main column. The rail docks left on desktop and collapses to a horizontal top bar below `760px`. Content lives in a single column of `panel` sheets, `summary-grid` stat/action rows (up to three columns, two for the four-stat dashboard row, one below `960px` where the rail is still docked), and `data-table` grids that scroll horizontally inside their own container.

Page rhythm is `1rem`–`1.5rem` between sheets with `1.25rem 1.35rem` inner padding. Auth pages use a two-column layout: flat green aside with the seal and motto on the left, white form sheet on the right; single column below `760px`. Registration forms use a two-column field grid (`1fr` below `760px`). Breakpoints: `1240px` (four-stat row to two columns), `1080px` (dashboard split to one column), `960px` (three-up summary grids to one column), `760px` (rail collapses, grids stack), `440px` (payment record stacks). Main content clears the fixed theme toggle with bottom padding on phones.

## Elevation & Depth

Flat by default. Panels, cards, callouts and tables are outlined with a single `1px` border (`--line`) and carry **no box-shadow** at rest or on hover. Depth is tonal: green shell against paper ground, white paper against tinted ground, `--ground-deep` table headers and inset sheets. Shadows exist only for floating layers — the fixed theme toggle, dropdown/popover panels, dialogs and toasts — where the shadow vocabulary below is allowed.

### Shadow Vocabulary

- **Float** (`--shadow-sm`): small dropdowns and menu panels.
- **Overlay** (`--shadow`): theme toggle, bell panel, sticky controls.
- **Dialog** (`--shadow-lg`): modal dialogs and toasts.

### Named Rules

**The One Border Rule.** A sheet gets either a border or a shadow, never both. Cards, panels and tables are bordered and flat; only floating layers cast.

## Shapes

Corners come in six stops and each has one job. Sheets, panels, hero bands, cards and tables use a `14px` radius. Buttons, inputs, selects, textareas, dialogs and feature tiles use `10px`. Small inline affordances — the skip link, the phone-width sign-out button and compact icon chips — use `8px`. Inline loading/skeleton text tags use `6px`. State stamps, badges and `.status-chip` use a tight `4px` radius so they read as ink stamps, not tags. Pills (`999px`) are reserved for the theme toggle and small count bubbles.

Borders are always `1px` and hairline; the only heavier strokes are the `3px double` ledger rules — under section headings, dialog headers, hero-band feet, status-panel feet and table head rows. The record silhouette is the square-ish stamp on a rounded sheet, with a double rule marking the head of every register.

## Components

### Buttons

- **Shape:** `10px` radius, `44px` min-height, `0.6rem 1.1rem` padding, sentence case, `600` weight, inline icons at `1.05em`.
- **Primary:** ledger green fill (`--action-bg`) with white text; dark theme mint fill with deep ink text. Hover darkens to `--action-bg-hover`; press scales to `0.98`. On the green shell surfaces (hero band, status panel, auth aside) the primary inverts to paper-white fill with `--shell-deep` ink so the single main action reads above secondary and ghost buttons.
- **Secondary:** `--chip-bg` fill with a `--line` border and ink text. On green shell surfaces it flips to translucent white on translucent white border.
- **Ghost:** transparent fill, `--line-strong` stroke, ink text. **Outline:** transparent fill, `--accent` stroke and text. **Gold:** ochre tint fill with ochre line stroke — the soft legacy accent. **Danger:** brick fill with white text.
- **Small:** `36px` min-height, `0.4rem 0.8rem` padding, `0.8125rem` text. Busy buttons show `aria-busy="true"` at 0.72 opacity and ignore pointer events.

### Chips & Badges

- **Style:** squared double-ring ink stamp — `4px` radius, `1px` border in `color-mix` of the state ink, inset `0 0 0 2px` ring, pale `--stamp-bg` tint, `0.75rem` `600` text with a small status dot where used.
- **State:** `.badge-success/-warning/-danger/-info/-gold/-navy/-outline` map to the state inks; `.status-chip` is the same stamp in white ink on the green panel. Filter pills on violations are small rounded controls, not stamps.

### Cards / Containers

- **Corner Style:** `14px` radius on panels, cards, hero bands, callouts, feature cards and tables.
- **Background:** `--paper` on the page ground; `.callout` and `.action-icon` sit on `--accent-soft`; `.hero-band` and `.status-panel` are flat `--shell`.
- **Shadow Strategy:** none — see Elevation & Depth.
- **Border:** `1px solid var(--line)`; shell panels use a `3px double` bottom rule instead of a border shadow.
- **Internal Padding:** panels `1.25rem 1.35rem`; status panels `1.4rem 1.6rem`; hero bands fluid `1.75–3rem`; feature card body `1.15rem 1.25rem 1.3rem`.

### Inputs / Fields

- **Style:** `46px` min-height, `--paper` fill, `1px solid var(--line-strong)`, `10px` radius, `0.65rem 0.85rem` padding, ink text.
- **Focus:** border switches to `--accent` with a `3px` `--ring` halo, no default outline.
- **Error / Disabled:** `:user-invalid` border switches to `--danger` with a `0.8125rem` error line below; disabled controls drop to 0.5 opacity. Password fields keep the affix/toggle button pattern inside the field.

### Navigation

- **Style:** the rail is flat `--shell` with a `1px` `--shell-deep` right edge. Links are `0.9375rem`, `--on-shell-muted`, with inline SVG icons; the active link gets a raised pill-free `--shell-raise` fill and a mint left tick driven by a sliding `.nav-indicator`. Admin "Manage" groups expand inline. Below `760px` the rail becomes a top bar with a horizontally scrolling link row and the sign-out button pinned top-right. Sidebar footer carries the workspace label and copyright in `--on-shell-muted`.

### Signature Components

**Status panel & hero band:** flat ledger-green sheets with white headings, mint date line, muted green body text and a `3px double` foot rule — the portal's record-book cover on every page.

**State stamp (`.badge`, `.status-chip`):** squared double-rule ink mark for room check state, attendance IN/OUT, registration status, NEW markers and violations.

**Data table:** white sheet with a `14px` radius, header row on `--ground-deep` closed by a `3px double` rule, tabular numerals, right-aligned number columns and row hover on `--row-hover`; wrapper scrolls horizontally on narrow screens.

**QR gate pass:** white card with a dark green QR matrix drawn from `--navy-900` (`#0b2a20`), corner brackets, room stamp above and instructions alongside; full-size pass opens in a dialog.

## Do's and Don'ts

### Do:

- **Do** use the tokens in `assets/css/portal.css` for every colour, radius and duration.
- **Do** give cards and panels one `1px` `--line` border and no shadow.
- **Do** render state as a squared double-rule stamp with `4px` radius.
- **Do** keep headings, labels and buttons sentence case with no eyebrow or kicker above a heading.
- **Do** leave `--navy-900` and the QR frame untouched when theming.
- **Do** keep motion to state feedback of `150–200ms` plus the single hero entrance, with `prefers-reduced-motion` respected.
- **Do** use the real LNU seal and facade line art; never replacement clip art.

### Asset Provenance

The only raster assets are the two project originals carried over from the pre-redesign build: `assets/images/lnu-logo.png` (the Leyte Normal University seal, used on the auth panel, sidebar rail and feature card) and `assets/images/loginbg_light-Dow2JmjG.png` (the faint LNU curved-facade line drawing, used on the auth backing, dark-theme inversion, and auth panel backdrop). No new raster images were generated for this redesign; every icon is inline SVG.

### Don't:

- **Don't** reintroduce navy/gold gradients, glass/blur, gradient text, hard offset shadows, progress rings or sparklines.
- **Don't** add scroll-reveal animations to cards or tiles, tilt effects, or carousels.
- **Don't** use unicode or emoji glyphs as icons; use inline SVG.
- **Don't** nest cards inside cards or put a one-sided accent bar on a rounded box.
- **Don't** use strings or grid overlays as background texture unless they come from the record-book world (the double rule and the facade art are the only texture).
- **Don't** set text below 4.5:1 on paper or ground in either theme, or drop letter-spacing past `-0.04em`.
