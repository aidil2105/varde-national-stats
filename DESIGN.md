---
name: Varde — Norway National Statistics Observatory
description: Arctic cartographic plotting folio for Norway's offline macroeconomic, demographic, and regional statistics.
colors:
  hydrographic-teal: "#126B82"
  vermilion-ink: "#B93F1E"
  signal-vermilion: "#D94E28"
  fjord-pine: "#16683B"
  crimson-alert: "#B22D25"
  arctic-navy: "#081B2C"
  midnight-slate: "#102C45"
  glacier-paper: "#F3F7FA"
  plotting-white: "#FFFFFF"
  frost-wash: "#E7EFF4"
  ice-tint: "#E3F0F4"
  slate-ink: "#324A5E"
  steel-muted: "#506678"
  coordinate-hairline: "#CFD9E2"
  border-steel: "#AAB9C7"
  rail-slate: "#C7D7E4"
typography:
  display:
    fontFamily: '"Source Serif 4", Georgia, serif'
    fontSize: "clamp(1.5rem, 2.3vw, 1.95rem)"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-0.025em"
  headline:
    fontFamily: '"Source Serif 4", Georgia, serif'
    fontSize: "1.22rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0em"
  title:
    fontFamily: '"Public Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: "0.96rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0em"
  body:
    fontFamily: '"Public Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: "0.9rem"
    fontWeight: 400
    lineHeight: 1.48
    letterSpacing: "0em"
  label:
    fontFamily: '"Public Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: "0.8125rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0em"
    fontFeature: '"tnum"'
rounded:
  none: "0px"
  xs: "3px"
  sm: "4px"
  md: "6px"
  pill: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "14px"
  lg: "16px"
  xl: "24px"
components:
  button-primary:
    backgroundColor: "{colors.vermilion-ink}"
    textColor: "{colors.plotting-white}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "7px 14px"
    height: "38px"
  button-outline:
    backgroundColor: "{colors.plotting-white}"
    textColor: "{colors.arctic-navy}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "7px 14px"
    height: "38px"
  button-outline-hover:
    backgroundColor: "{colors.frost-wash}"
    textColor: "{colors.arctic-navy}"
  input-search-rail:
    backgroundColor: "{colors.midnight-slate}"
    textColor: "{colors.plotting-white}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "6px 10px"
    height: "36px"
  input-field:
    backgroundColor: "{colors.plotting-white}"
    textColor: "{colors.arctic-navy}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: "6px 10px"
    height: "38px"
  segmented-group:
    backgroundColor: "{colors.frost-wash}"
    rounded: "{rounded.sm}"
    padding: "3px"
  segmented-button-active:
    backgroundColor: "{colors.arctic-navy}"
    textColor: "{colors.plotting-white}"
    typography: "{typography.label}"
    rounded: "{rounded.xs}"
    padding: "5px 9px"
  filter-pill:
    backgroundColor: "{colors.plotting-white}"
    textColor: "{colors.slate-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "5px 10px"
  filter-pill-active:
    backgroundColor: "{colors.arctic-navy}"
    textColor: "{colors.plotting-white}"
  nav-link:
    textColor: "{colors.rail-slate}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: "7px 11px"
    height: "38px"
  nav-link-active:
    backgroundColor: "{colors.hydrographic-teal}"
    textColor: "{colors.plotting-white}"
  panel-plate:
    backgroundColor: "{colors.plotting-white}"
    textColor: "{colors.arctic-navy}"
    rounded: "{rounded.none}"
    padding: "15px 17px"
  kpi-card:
    backgroundColor: "{colors.plotting-white}"
    textColor: "{colors.arctic-navy}"
    rounded: "{rounded.none}"
    padding: "14px 16px 12px"
---

# Design System: Varde — Norway National Statistics Observatory

## Overview

**Creative North Star: "Arctic Cartographic Folio"**

Varde treats Norwegian macroeconomic, demographic, and regional data as an active surveyor's plotting sheet rather than a generic card dashboard. A fixed Arctic navy command rail anchors the left edge with a signal-flare vermilion seam, opening immediately onto cool glacier-white plotting paper, hairlined coordinate ledgers, and crisp white data plates topped by `2px` ink rules.

Information density is high, disciplined, and unhurried. Every screen skips promotional hero chrome to present verified figures, source attribution, tabular numerals, and interactive SVG charts or choropleth maps on first load, backed by self-hosted fonts and zero external network dependencies.

**Key Characteristics:**
- Committed `236px` Arctic navy (`#081B2C`) left command rail bounded by a `3px` vermilion (`#D94E28`) structural seam.
- Square-cornered white data plates (`0px` radius, `1px` coordinate hairlines, `2px` top ink rule) resting on cool plotting paper (`#F3F7FA`).
- Authoritative editorial serif headlines (`Source Serif 4`) paired with aligned `tabular-nums` UI readouts (`Public Sans`).
- Dual-tone vermilion hierarchy separating high-visibility graphic strokes (`#D94E28`) from WCAG AA white-text fills and labels (`#B93F1E`).
- Responsive SVG charts and county cartography that adapt viewBox dimensions, tick density, and collision-free reference labels across desktop and compact screens.

## Colors

A Nordic cartographic palette built from deep marine ink, crisp plotting paper, hydrographic teal trajectories, and calibrated vermilion reference accents.

### Primary
- **Hydrographic Teal** (`#126B82`): Active navigation pill on the command rail, primary time-series chart trajectories, sparklines, inline links, domain action counters, male population pyramid bars, and the fourth choropleth intensity tier.
- **Vermilion Ink** (`#B93F1E`): Accessible high-contrast variant used wherever white text sits on vermilion or vermilion text sits on white — primary CTA buttons, upcoming release badges, terminal value badges for vermilion series, chart threshold pill text, and female pyramid headers.
- **Signal Vermilion** (`#D94E28`): Graphic-only accent for the `3px` command-rail seam, `:focus-visible` keyboard rings, text caret, dashed `2.0%` target reference lines, secondary comparison trajectories, downward sparklines, and selected county map borders.

### Secondary
- **Fjord Pine** (`#16683B`): Positive year-over-year indicator deltas, `Published` status labels, and primary trajectory encoding for the renewable energy and climate domain.
- **Crimson Alert** (`#B22D25`): Negative year-over-year indicator deltas and negative-value columns in period-over-period change bar charts.

### Neutral
- **Arctic Navy** (`#081B2C`): Left command rail background, primary body and heading ink, `2px` header and data-plate rules, active segmented and filter pills, hover crosshair guides, and the highest choropleth tier.
- **Midnight Slate** (`#102C45`): Elevated dark surface inside the command rail for search inputs, nav link hover states, mobile menu toggle, and mobile navigation drawer.
- **Glacier Paper** (`#F3F7FA`): Root viewport canvas, table header backgrounds, chart coordinate readout bars, and citation boxes.
- **Plotting White** (`#FFFFFF`): Primary data plate, KPI ledger, directory card, and input surface; also used for chart point centers, map county borders, and inverted ink on dark fills.
- **Frost Wash** (`#E7EFF4`): Segmented control wells, horizontal bar chart tracks, comparison bar tracks, outline button hover fill, site footer surface, and subtle row dividers.
- **Ice Tint** (`#E3F0F4`): Interactive hover highlight on search suggestions, KPI ledger cells, and domain matrix cells; calculator result banner fill and text selection background.
- **Slate Ink** (`#324A5E`): Secondary prose, deck copy, table header labels, chart legend labels, form labels, and population pyramid cohort labels.
- **Steel Muted** (`#506678`): Period metadata, panel captions, definition list keys, breadcrumbs, SVG axis tick labels, and the `2020` shock-band annotation.
- **Coordinate Hairline** (`#CFD9E2`): `1px` structural borders on panels, KPI ledger cells, domain matrix dividers, table rows, map containers, and footer top rule.
- **Border Steel** (`#AAB9C7`): Stronger `1px` stroke for interactive form inputs, selects, outline buttons, filter pills, and the floating search dropdown.
- **Rail Slate** (`#C7D7E4`): Default navigation link ink on the Arctic navy command rail.

### Named Rules
**The Signal Vermilion Contrast Rule.** Never place white text or white-background body copy directly on Signal Vermilion (`#D94E28`); reserve `#D94E28` for strokes, seams, focus outlines, and graphic marks, and switch to Vermilion Ink (`#B93F1E`) automatically for buttons, badges, and text labels.

**The Hydrographic Sequence Rule.** Primary single-series trajectories always plot in Hydrographic Teal (`#126B82`) with `8%` fill wash (switching to Fjord Pine `#16683B` only for renewable energy series), while second-series overlays and benchmark thresholds always plot in vermilion so every comparison remains unambiguous without rainbow palettes.

## Typography

**Display Font:** `Source Serif 4` (with `Georgia, serif`)
**Body Font:** `Public Sans` (with `-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`)
**Label/Mono Font:** `Public Sans` with `font-variant-numeric: tabular-nums` (no separate monospace family; `.num` enforces column-aligned figures)

**Character:** Editorial serif display authority paired with a crisp, compact humanist sans built for high-density statistical tables, KPI ledgers, and multi-year coordinate readouts. Both families ship locally as `latin` and `latin-ext` `.woff2` subsets (`Source Serif 4` weights `600`/`700`; `Public Sans` weights `400`/`600`/`700`).

### Hierarchy
- **Display** (`700`, `clamp(1.5rem, 2.3vw, 1.95rem)`, `1.12`, `-0.025em`): Primary route titles inside `.front-header` and `.page-header`, tightening to `1.06rem` at `<=640px`.
- **Headline** (`700`, `1.22rem`, `1.2`, `0em`): Panel titles (`.panel-title`), section headers (`.section-head h2`), and the `VARDE` rail wordmark (`1.24rem`, `0.05em` tracking).
- **Title** (`700`, `0.96rem`–`0.98rem`, `1.2`, `0em`): Domain matrix titles, indicator card titles, and structural subheadings in `Public Sans`; paired with `1.08rem`–`2.05rem` bold `tabular-nums` metric figures (`-0.02em` tracking).
- **Body** (`400`, `0.90rem`, `1.48`, `0em`): Base workspace copy, methodology notes, navigation links, and form control values, constrained to `60ch–68ch` on editorial decks and footer notes.
- **Label** (`600`–`700`, `0.8125rem` down to `0.72rem`, `1.4`, `0em`): Buttons, segmented controls, filter pills, table headers/cells, period stamps, and SVG axis annotations.

### Named Rules
**The Tabular Ledger Rule.** Apply `font-variant-numeric: tabular-nums` (`.num`) to every KPI readout, table figure, release date, calculator output, and bulletin bar metric so stacked columns and live hover coordinate values never jitter horizontally.

## Layout

The application uses a persistent two-column CSS Grid shell (`.app-frame`): a `236px` sticky Arctic navy command rail (`height: 100vh`) alongside a `minmax(0, 1fr)` plotting workspace column. Inside the workspace, a thin `#E5EDF3` bulletin bar spans full width above `<main>`, where `.workspace-inner` and `.container` cap content at `1120px` centered with `24px` horizontal padding (`12px` below `640px`).

Primary analytical stages rely on tight `14px`–`16px` grid gutters and hairline-divided matrices rather than loose card grids:
- **Overview front:** `6-column` hairlined `.kpi-ledger` above a `1.65fr / 1fr` `.flagship-stage` (interactive SVG line stage beside Structural Accounts and Latest Bulletins), followed by a `3-column` hairlined `.domain-matrix` and full-width regional table.
- **Subpages:** Explorer uses `1.6fr / 1fr` (`.explorer-grid`); Regions uses `1.02fr / 1.25fr` (`.regions-layout`); Tools and Methodology use `1fr / 1fr` (`.split-grid`); Topics uses a `3-column` `.kpi-grid`.
- **Responsive Collapse:** At `<=1120px`, the KPI ledger shifts to `3` columns and `.flagship-stage` stacks to `1` column. At `<=960px`, `.app-frame` collapses to a `1-column` layout with the command rail converting into a sticky horizontal top bar (hiding `.primary-nav` and `.rail-foot` behind `#menu-toggle` + `#mobile-drawer`), while `.kpi-grid` and `.domain-matrix` drop to `2` columns and subpage grids stack. At `<=640px`, `.kpi-ledger` compacts to `2` columns (hiding `.ledger-spark`, `.front-deck`, `.bulletin-bar`, and overview table column 5), and `.kpi-grid`/`.domain-matrix` stack to `1` column.

### Named Rules
**The Zero-Overflow Shell Rule.** Always pair `minmax(0, 1fr)` on the workspace grid track and `min-width: 0` on `.workspace-col` with `.table-wrap` horizontal scroll containers so wide tables and responsive SVGs never cause viewport horizontal overflow down to `390px`.

## Elevation & Depth

Varde uses a restrained hybrid of flat hairline-bounded plotting sheets and minimal ambient depth. Data surfaces sit nearly flush against `#F3F7FA` plotting paper with `1px` `#CFD9E2` borders and `--shadow-sm`, reserving noticeable lift (`--shadow-md`) exclusively for hovered indicator directory cards and the floating global search popover.

### Shadow Vocabulary
- **Plate Resting** (`box-shadow: 0 1px 3px rgba(8, 27, 44, 0.06)`): Subtle grounding edge beneath `.kpi-ledger`, `.panel`, `.panel-soft`, and `.kpi-card`.
- **Elevated Popover / Lift** (`box-shadow: 0 10px 26px rgba(8, 27, 44, 0.10)`): Applied to `.search-dropdown` above the workspace and `.kpi-card:hover` alongside a `-2px` vertical lift.

### Named Rules
**The Hairline Coordinate Rule.** Structural separation is achieved through `1px` `#CFD9E2` grid hairlines and `2px` `#081B2C` top accent rules—never heavy drop shadows or blurred glassmorphism.

## Shapes

Varde enforces a strict two-tier geometric contrast between **square archival data plates** and **micro-rounded interactive controls**:
- **Data Plates & Matrices (`0px` radius):** `.kpi-ledger`, `.panel`, `.panel-soft`, `.domain-matrix`, and `.kpi-card` are strictly sharp-cornered rectangles (`border-radius: 0`), anchored on primary analytical containers by a `2px solid #081B2C` top border.
- **Interactive Controls & Callouts (`3px`–`6px` radius):** Buttons, form inputs, selects, segmented tracks, filter pills, hover readout bars, citation boxes, result banners, and the map frame use `4px` (`--radius-sm`); active inner `.seg-btn` pills, legend hover chips, bar tracks, and SVG value badges use `3px` (`2px` on compact vertical/pyramid bars); the floating `.search-dropdown` uses `6px` (`--radius-md`); only the continuous 5-step choropleth `.legend-steps` bar uses `999px` pill rounding.

### Named Rules
**The Square-Plate / Rounded-Control Rule.** Data containers and hairline grids stay strictly `0px` square, while actionable controls and overlays take `3px`–`6px` micro-radii so interactive affordances separate immediately from archival data surfaces.

## Components

Every control performs direct local computation, filtering, or navigation, with `150ms–160ms` transitions disabled cleanly under `@media (prefers-reduced-motion: reduce)`.

### Buttons
- **Shape:** Micro-rounded rectangle (`4px` radius), `38px` minimum height (`44px` inside `.front-header` at `<=640px`), `Public Sans` `0.8125rem` weight `700`.
- **Primary:** Vermilion Ink (`#B93F1E`) background with white text, `7px 14px` padding; darkens to `#9B3417` on hover and translates `1px` down on `:active`.
- **Hover / Focus:** Global `2px solid #D94E28` focus ring with `2px` offset (`:focus-visible`).
- **Outline:** Plotting White (`#FFFFFF`) background, Arctic Navy (`#081B2C`) ink, `1px solid #AAB9C7` border; shifts to Frost Wash (`#E7EFF4`) fill and `#081B2C` border on hover. Compact utility variants (e.g., table sort or inspect link) tighten to `30px` min-height and `4px 10px` padding.

### Chips
- **Segmented Controls:** Frost Wash (`#E7EFF4`) track with `3px` padding and `4px` radius housing borderless `.seg-btn` options (`5px 9px` padding, `3px` radius, `#324A5E` weight `600`); `.active` flips to `#081B2C` fill with white text.
- **Filter Pills:** Plotting White (`#FFFFFF`) buttons with `1px solid #AAB9C7` border, `4px` radius, `5px 10px` padding (`4px 8px` on dense 11-region quick selectors); `.active` fills `#081B2C` with `#081B2C` border and white ink.

### Cards / Containers
- **Corner Style:** Strictly square (`0px` radius).
- **Background:** Plotting White (`#FFFFFF`).
- **Shadow Strategy:** Resting `--shadow-sm` across all plates; `.kpi-card` adds `--shadow-md`, `#081B2C` border, and `translateY(-2px)` on hover.
- **Border:** `1px solid #CFD9E2` with a `2px solid #081B2C` top accent rule on `.panel` and `.kpi-card` (omitted on `.panel-soft`).
- **Internal Padding:** `15px 17px` on `.panel` / `.panel-soft` (`12px 13px` at `<=640px`), `14px 16px 12px` on `.kpi-card`, `10px 11px` on `.ledger-cell` (`3px 7px` at `<=640px`), and `13px 15px` on `.domain-cell`.

### Inputs / Fields
- **Style:** Standard workspace inputs and `<select>` elements use Plotting White (`#FFFFFF`), `1px solid #AAB9C7` border, `4px` radius, `6px 10px` padding, and `38px` minimum height under `0.8125rem` `600`-weight `#324A5E` labels.
- **Rail Search Input:** Midnight Slate (`#102C45`) background, `1px solid #244764` border, `4px` radius, `36px` min-height (`34px` at `<=640px`), white text with `#93B4CA` placeholder, paired with a `290px`-wide `.search-dropdown` (`6px` radius, `--shadow-md`).
- **Focus:** Rail search shifts border to `#6CC7DB`; standard controls inherit the `2px solid #D94E28` `:focus-visible` outline.

### Navigation
- **Command Rail:** `236px` sticky `#081B2C` sidebar with `3px solid #D94E28` right border, `20px 16px 18px` padding, Varde cairn SVG emblem (`#102C45` base, `#F3F7FA` triangle, `#4DB1C7` rungs, `#D94E28` apex beacon), search input, `6` vertical route links (`38px` min-height, `#C7D7E4` default, `#102C45` hover, `#126B82` active fill), and `#1C3A54`-ruled metadata footer.
- **Mobile Treatment:** Below `960px`, the rail pins to the top with a `3px` bottom vermilion seam, hides desktop nav/footer, reveals a `44×44px` `.menu-toggle` button, and expands a 2-column `.mobile-drawer` (`44px` min-height bordered links).

### Interactive SVG Plotting Canvas & Choropleth Atlas
- **Line, Bar & Pyramid Charts (`svg-charts.js`):** Pure client-side SVG graphics with `ResizeObserver` re-layout at `520px` container width. Line charts include a `2020` shaded band (`#081B2C` at `4.5%` opacity), dashed `#E1E9F0` horizontal gridlines, `#8496A6` zero baseline when crossing zero, dashed `#D94E28` threshold lines with collision-avoiding `#FFFFFF` / `#E5C4BA` pills, `2.5px` strokes with `#FFFFFF`-centered circular markers, terminal value badges (`badgeColorFor` remapping `#D94E28` to `#B93F1E`), keyboard-focusable `.chart-hit` scrub bands (`ArrowLeft`/`ArrowRight`), and legend-hover stroke lifting (`4.5px` active vs `1.6px` / `0.45` opacity peers).
- **Norway 11-County Choropleth:** `420×495` SVG map on `#DEE9F0` sea tint with `#CBD9E4` latitude lines, a 5-step sequential teal-navy ramp (`#CFE3EA`, `#88BFCE`, `#3E8FA8`, `#126B82`, `#081B2C`), `#FFFFFF` county borders shifting to `2.8px` `#D94E28` when `.selected`, and an externalized `OSL` leader callout badge.

## Do's and Don'ts

### Do:
- **Do** use Vermilion Ink (`#B93F1E`) for buttons, status labels, and SVG badge fills that carry white text or sit on white backgrounds, reserving Signal Vermilion (`#D94E28`) for borders, strokes, and focus rings.
- **Do** keep data plates (`.panel`, `.panel-soft`, `.kpi-ledger`, `.domain-matrix`, `.kpi-card`) at `0px` border-radius with `1px solid #CFD9E2` hairlines and `2px solid #081B2C` top rules on primary analytical blocks.
- **Do** mark all numerical values, table columns, dates, and live readouts with `.num` (`tabular-nums`) and load only self-hosted `.woff2` fonts from `app/fonts/`.
- **Do** keep SVG charts accessible with keyboard-navigable `.chart-hit` regions, collision-tested reference labels, and `ResizeObserver` re-rendering for compact viewports (`<=520px`).
- **Do** honor `@media (prefers-reduced-motion: reduce)` by disabling all CSS transitions and animations globally.

### Don't:
- **Don't** round data panels or KPI cards into soft floating bubbles, or replace `1px` hairlines with heavy drop shadows.
- **Don't** introduce external font CDNs, third-party charting libraries, or unattributed headline numbers without reference period and source metadata.
- **Don't** add rainbow categorical palettes to multi-series charts; pair Hydrographic Teal (`#126B82`) with Signal Vermilion (`#D94E28`) or Fjord Pine (`#16683B`).
- **Don't** duplicate series labels directly onto chart lines when hovering legend items; use stroke-width lifting (`4.5px` vs `1.6px`) and the live `.hover-readout` bar.
