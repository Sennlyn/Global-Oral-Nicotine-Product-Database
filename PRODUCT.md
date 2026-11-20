# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary user: oral nicotine and snus R&D professionals (including the site owner), alongside industry, academic research, and regulatory readers evaluating dosage forms, formulations, and market precedents.

## Product Purpose

Provide a neutral, bilingual (English / Simplified Chinese), source-linked global reference database covering real oral nicotine and oral smokeless tobacco products—so researchers can inspect authentic product specimens, dosage parameters, physical forms, brand countries, and country-specific market status in one place. Success means an R&D visitor sees real product specimens and searchable technical specification dimensions immediately upon arrival, rather than an abstract framework.

## Positioning

Unlike commercial e-commerce storefronts, marketing catalogs, or fragmented regulatory filings, GONPD separates product category, physical form, flavor, brand affiliation, manufacturing site, lifecycle status, and country-level market evidence into independent, source-attributed fields—never fabricating missing values or asserting health claims.

## Operating Context

Used at an R&D formulation bench or regulatory desk to benchmark competitor pouches, oral films, gums, lozenges, tablets, and traditional smokeless tobacco: comparing nicotine per unit/gram, pouch dimensions, moisture, pH, sweeteners, and historical/current regulatory precedents (e.g., FDA PMTA/MRTP, MHRA) across US, European, and Asian markets.

## Capabilities and Constraints

- Next.js 16 App Router static export (`output: "export"`), Tailwind CSS 4, local TypeScript/JSON catalog data (`src/data/`), deployed to GitHub Pages.
- Bilingual `en` / `zh` interface using unified Chinese oral terminology (`口含尼古丁`, `口含无烟烟草`, `尼古丁口含膜`) while preserving URL and search query state across language switches.
- Strict authenticity policy: only real products with traceable sources; unknown fields omitted or marked `Pending verification` (`待核实`); never synthesize or alter product packaging; exclude ordinary cigarettes, vapes, heated tobacco sticks, and waterpipes; no purchase/affiliate links or health claims; concise footer disclaimer only.
- Existing URL routes (`/`, `/products`, `/products/[slug]`, `/categories`, `/formats`, `/brands`, `/countries`, `/news`, `/compare`, `/about`, `/products/template`, `/markets` redirects) and data invariants (`audit-catalog.cjs`, `audit-country-classification.cjs`) must remain intact.

## Brand Commitments

- Name: **GONPD** (`Global Oral Nicotine Product Database` / `全球口含尼古丁产品数据库`).
- Real product photography and archival crops (`public/products/` and manifest-backed remote URLs), historical timeline (1822–2026), and Natural Earth world distribution data are preserved as core content assets.
- Layout, visual system, typography, color palette, and logo treatment are open for a full replacement redesign.

## Evidence on Hand

- 763 source-linked product variants across 82 brands (422 product families, 82 historical records, 32 confirmed marketed product-country pairs).
- 416 exact-variant product photographs (with 347 pending variants using honest placeholders).
- 7 confirmed brand countries (`China`, `Japan`, `South Korea`, `Russia`, `India`, `Sweden`, `United States`) plus 58 brands awaiting country attribution.
- 5 dated official/regulatory news items and 22 historical milestones (1822–2026).

## Product Principles

1. **Physical specimens first:** Lead with real products, physical dosage forms, and formulation metrics rather than abstract taxonomy prose or generic SaaS framing.
2. **Traceable honesty without defensiveness:** Show what is documented concisely with direct source links; mark unverified status with a single clean badge and omit empty fields without apologetic boilerplate.
3. **Orthogonal dimensions:** Keep category, physical form, flavor, brand country, origin, lifecycle, and market status visibly distinct across cards, filters, detail sheets, and comparison tables.
4. **Equal bilingual craft:** English and Simplified Chinese must feel native, balanced, and scannable at the same information density.

## Accessibility & Inclusion

- Bilingual EN / 简体中文 support (`gonpd-locale`, `lang="en"` / `"zh-CN"`).
- Keyboard-navigable controls, accessible native `<dialog>` and `<details>` primitives, WCAG contrast compliance, and responsive parity across desktop and mobile viewports.
