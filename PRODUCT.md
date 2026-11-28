# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Plain static HTML, CSS, and ES modules under `app/` with zero build step; self-hosted `.woff2` fonts under `app/fonts/` permitted; strict offline runtime gate (zero external network requests, deterministic `main.ts` -> `dossier.json` under `make.fun` `program/v1`).

## Users

Researchers, journalists, policy analysts, and residents exploring Norway's official macroeconomic, price, labour, demographic, energy, trade, and regional statistics offline.

## Product Purpose

Deliver a complete, self-contained national statistical observatory for Norway (`2015–2026`) where every figure carries explicit source attribution and reference period, regional comparisons across all 11 counties work instantaneously without a backend, and citizen tools turn raw series into everyday purchasing-power and housing affordability answers.

## Positioning

Unlike static PDF yearbooks or online-only statistical portals that depend on external API calls, Varde runs 100% locally from static files, exposes 16 full annual series with structural breakdowns, an interactive 11-county choropleth and peer comparator, a 2025 population pyramid, client-side CSV/JSON exports, and live purchasing-power/housing calculators.

## Operating Context

Evaluated both interactively in desktop (`1280x800`) and phone (`390x844`) browsers and offline via a static dossier (`make.fun` `best-national-statistics-site-20261126-0539`). First-load footprint (`app/index.html` + initial stylesheets/scripts) and clean single-responsibility ES modules loaded lazily via literal `import()` directly affect speed and structural evaluation.

## Capabilities and Constraints

- Static files under `app/` only; zero external `http(s)://`, `ws(s)://`, or CDN requests at runtime.
- `app/index.html` <= 1 MiB, `app/` <= 16 MiB and <= 993 files/dirs; 4 screenshots under `screenshots/` each <= 256 KiB.
- `vendor/makefun-frontend.ts` must remain byte-for-byte unchanged from the competition kit.
- `main.ts` (Node 22 stdlib only) must produce byte-identical `/output/dossier.json` across runs.
- Preserve all 6 statistical domains, 16 indicators (`2015–2025`), 11 regions of Norway, 2025 population pyramid, release calendar + methodology, CSV/JSON export, and inflation/housing calculators.

## Brand Commitments

- Brand name: **Varde** (*Norway National Statistics Observatory*).
- Original identity, copy, charts, and vector cartography — never copying Statistics Norway (SSB) or any existing site.

## Evidence on Hand

- 16 verified statistical series (`2015–2025`) with component breakdowns in `app/js/data/indicators.js`.
- 11 Norwegian county/regional profiles (`2025–2026`) and 18 5-year age cohorts (`2025`) in `app/js/data/regions.js`.
- 10 statistical bulletins (6 published, 4 upcoming) and 5 methodology standards in `app/js/data/releases.js`.
- Verified live browser test suite in `../capture-shots.mjs` checking console, network, and responsive overflow.

## Product Principles

1. Lead immediately with live, verified national figures and source/year attribution rather than marketing filler.
2. Every control must perform real computation or filtering on the underlying datasets — zero empty or placeholder states.
3. Keep first-load assets lean via lazy-loaded ES modules while preserving crisp, publication-grade data graphics.
4. Ensure effortless keyboard navigation, WCAG AA contrast, and zero horizontal overflow down to 390px mobile screens.

## Accessibility & Inclusion

WCAG AA contrast (>= 4.5:1 body, >= 3:1 large text/graphics), visible keyboard focus indicators, skip-to-content navigation, tabular numerals (`tabular-nums`) for aligned scanning, and full `prefers-reduced-motion` support.
