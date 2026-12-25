# Global Oral Nicotine Product Database / 全球口含尼古丁产品数据库

V3.10.0 is a source-linked research website organizing 72 oral nicotine and oral smokeless tobacco brands (1,081 product variants across 637 families) with a homepage Future R&D Trend Analysis section backed by verified patents/literature/reviews, a redesigned taxonomy hub (`/categories`: 6 categories, 13 physical forms — 8 populated / 5 reserved), clarified dose-vs-mass labels (`per-pouch nicotine` vs `per-pouch net weight incl. matrix` vs `total can nicotine`), custom Apple-style dropdown menus, instant zero-scroll product dossier tabs, a 60-jurisdiction color-coded global NGP policy map (following the One-China principle for territorial attribution), and 2026 product innovation updates. This is not an e-commerce site.

## Stack

- Next.js App Router, React and TypeScript
- Tailwind CSS 4 with a custom responsive design system in `src/app/globals.css`
- Local TypeScript configuration data; no database server, authentication or admin panel

## Run locally

Node.js 20.9 or newer is required. The project includes a `pnpm-lock.yaml` after dependencies are installed.

```bash
pnpm install
pnpm dev
```

Open <http://localhost:3000>. For validation and production output:

```bash
pnpm typecheck
pnpm lint
pnpm build
pnpm start
```

## Language selection

Use the **EN / 中文** selector beside Search in the header to switch the interface between English and Simplified Chinese. The selection is saved in browser storage and persists across page navigation and reloads. Switching languages keeps the current page and any product search or filter parameters. The page language and metadata also follow the selection. Proper names and established technical abbreviations can remain in their original form.

## Structure

```text
src/
  app/            App Router pages and global CSS
  components/     layout, categories, formats, products and reusable UI
  data/           product catalog, category and format taxonomy, regions
  lib/            search/filter and future record validation helpers
  types/          catalog TypeScript model
```

## Routes

`/`, `/products`, `/products/template`, `/products/[slug]`, `/categories`, `/categories/[slug]`, `/formats`, `/formats/[slug]`, `/brands`, `/brands/[slug]`, `/countries`, `/countries/[slug]`, `/news`, `/compare`, `/about`.

Top-level navigation: Brands, Products, Categories (includes Physical Forms), Countries, Updates. Compare is accessible from the Products and Brand views; About and Record Schema live in the footer.

`/products/template` is a field layout preview and contains no product claim. Dynamic product and brand routes show actual profiles only when matching records have been entered. Unknown slugs return 404.

## Classification

**Product Category** (6): Nicotine Pouches (884); Nicotine Films (49); Nicotine Gum & Confectionery (26); Nicotine Lozenges & Solid Formats (40, incl. 7 Perlz dissolvable pearls); Oral Smokeless Tobacco (78, with snus as an identifiable subcategory); Other Oral Nicotine Products (4). Gum and confectionery share one top-level category.

**Physical Form** (13 — 8 populated / 5 reserved): Populated — Pouch (930), Oral Film (50), Lozenge (28), Gum (26), Bead / Pellet (15), Tablet (14), Loose Cut Tobacco (11), Oral Stick (7). Reserved (0 records in catalog, documented exemplars noted in `/categories`) — Hard Candy, Gummy, Granule, Powder, and Compacted Block. The browse page groups these by physical structure: flexible carriers, formed solids, elastic and gel matrices, loose & particulate systems, and compacted masses.

Physical form is independent from product category. Each product record has one primary physical form; its shape, unitization, use mode, commercial presentation and flavour are separate fields. “Portion” and “loose” are unitization values, “chew” is a use mode, and “mint” is a flavour or commercial presentation rather than a physical form.

The original nineteen entries are preserved in `legacyFormatDefinitions` for traceability. Exact structural aliases (such as Strip → Oral Film and Bead → Bead / Pellet) resolve to an active physical form. Ambiguous former entries redirect to the formats overview so a future source-backed record can be classified from its actual structure.

The original ten category definitions remain in `originalCategories` for traceability. `categoryIdAliases` maps their IDs to the six active categories, and old category URLs redirect to the corresponding new page. The 2026-10-09 catalog contains 570 source-linked records across 74 brands, including 66 historical records. All 81 pre-expansion records and their URLs remain available.

Existing product records remain in the catalog while category aliases resolve legacy category IDs to the six active categories. No product record is deleted as part of taxonomy updates.

## Product model

`src/types/catalog.ts` defines `Product`, `Brand`, `Manufacturer`, `Market`, `Source`, `Flavor` and `NicotineSpecification`. A product has stable IDs/slugs, brand and manufacturer references, independent category and primary physical-form references, market links, country-specific listing evidence, a separate lifecycle field, source links and review dates. `Brand.brandCountry` is separate from product manufacturing location and sales markets. `physicalFormDetails` keeps structural shape, unitization, use mode and commercial presentation separate from category and flavour. Unknown attributes are optional rather than invented.

Physical specifications are a discriminated union selected by `specifications.kind`: `pouch`, `film`, `gum`, `lozenge`, `tablet`, `candy`, `particulate`, `plug`, `tobacco` or `other`. Each variant has its own optional technical fields. `SpecificationTable` renders only fields present in that product's selected variant. The `other` variant provides an extension point for new formats.

## Authenticity and future entry policy

1. Add a real product only after checking credible, traceable sources. Record the URL, source type, access date and verification date.
2. Keep unsupported or unknown values blank or explicitly unconfirmed. Assess listing status for each product and country; do not infer nicotine origin, tobacco content, strength, manufacturer, market status or regulatory details from a category label.
3. Use `validateVerifiedProduct()` for record-completeness checks. It is an internal validation helper; public listing status is determined independently for each product-country pair.
4. Keep official product images linked to an `imageSource`; do not create fictional packaging or imagery.
5. Keep non-oral inhaled cigarettes, vapes, heated tobacco sticks and waterpipe products outside this database.

## V3.4.0 expansion, explorer filters & parameter reference

Keeping the Apple Hardware Gallery visual language (`#FFFFFF` / `#F5F5F7` light gallery ground + `#0A0B0A` obsidian showcase stage strictly for verified transparent-RGBA cutouts + `#135D43` deep research emerald accent), V3.4.0 expands non-pouch oral NGP formats, curated global pouch brands, verified packaging assets, and structured catalog filtering:

- **Oral NGP Expansion & Photo Backfill (2026-12-22):** Added 87 verified variants across 15 new brands and existing non-pouch lines (`Perlz` 7 mm dissolvable pearls, `Nic Nac Naturals` 15-lozenge synthetic nicotine tins, `ZYN Melts` UK dissolvable tablets, `Rogue` 4 mg nicotine gum, `DZRT` from Saudi Arabia's Badael Company, `KLAR` SERATEK® bioceramic pouches, `NOAT` oat-fiber pouches, `Übbs`, `FUMi`, `KUMA`, `RUSH`, `SLAY.`, `NEAFS`, `ZEUS`, `Stockholm White`, `Royal White`, and `Buff 1Up`). Backfilled 47 existing missing-photo listings (`11/11` missing `Lucy` variants, `VELO` UK/US/Pakistan, `ALP`, `FRE`, `Nicorette`, `LOOP`, `KLINT`, `ICEBERG`), compressed 132 visually inspected assets into local WebP under `public/products/ext/` (`921` total files, zero external rendering), and expanded first-party brand-country verification to 11 confirmed countries (`52` confirmed / `59` unconfirmed brands; documented in `scripts/research/ngp-expansion-2026-12-22.md`).
- **Catalog Filtering, Numeric Sorting & Format Reference (`/products`, `/compare`, `/formats`):** Upgraded `/products` with structured `Flavor family`, numeric `Strength tier`, `Pouch size` (`Mini`/`Slim`/`Super Slim`/`Regular`), `Moisture` (`Dry`/`Moist`), and numeric `mg/unit` strength sorting (leaving unquantified/loose/`mg/g`-only entries cleanly at the end without conversion guesses). Added brand-internal `brandScale` rows with non-equivalence notes in detail/comparison tables, concise single-line card spec summaries, and a neutral science-cited Parameter & Sensory Reference section inside `/formats`.
- **Homepage (`/`):** Period-free display hero (`口含尼古丁 全球图鉴` / `Oral Nicotine`) + horizontal 13-brand hardware shelf + 4 global leader editorial split stages (`ZYN`, `VELO`, `on!`, `Rogue`) + 4-column minimalist active oral nicotine brand matrix (photo, name, 1-line spec telemetry only) + expanded 14-item sticky obsidian dosage & form showcase + quiet 3-column typographic directory for smokeless tobacco, categories, and historical archives.
- **Regulatory & News Sync (2026-12-14):** Added 4 verified Q4 2026 primary regulatory updates and 3 historical milestones in `src/data/home-updates.ts` (EU Council Tobacco Taxation Directive pouch inclusion, FDA June 2027 Form 3741 enforcement discretion policy, FDA PMTA authorization for 24 Velo Mini Pouch 4 mg products, and the UK Tobacco and Vapes Act under-18 sales and free-sample ban), documented in `scripts/research/news-sync-2026-12-14.md`.

## Suggested next phase

Continue expanding source-backed product records across underrepresented formats and markets (notably filling missing `unitWeightMg` / `netWeightG` on 923 records), confirming the 23 remaining unattributed brand countries, and matching packaging photos for the remaining 63 variants (`601/637` families currently carry photos). Database migration can follow once the content workflow is stable. New records must be supported by traceable sources and an exact product-image match.

## V3.10.0 taxonomy audit, R&D trends & source enrichment (2026-12-25)

- **Homepage (`/`):** Added the `Future R&D trend analysis` / `未来研发趋势分析` band directly above global coverage & recent updates, presenting 4 technology pillars linked to the shared `src/data/rd-trends.ts` evidence registry.
- **Taxonomy Redesign & Perlz Reclassification (`/categories`):** Added an instant view switcher (`Overview` / `Categories` / `Physical Forms`), 3×2 category share cards, an aligned ledger table for the 8 populated forms, and a reserved strip for the 5 zero-count forms citing verified real-world exemplars. Moved `perlz-*` (7 dissolvable pearl SKUs) from `other-oral-nicotine` to `nicotine-lozenges-solids` (`40` / `4`) and added `"bead-pellet"` to `oral-smokeless-tobacco.typicalFormats`.
- **Dose vs Mass Clarity & Spec Bug Fixes (`/products/[slug]`):** Renamed hero/radar/accounting labels to distinguish per-pouch nicotine (`6 mg`) from per-pouch net weight incl. matrix (`400 mg`) and total can nicotine (`90 mg`, vs `6 g` total net weight), deduplicated 76 duplicate `unitWeightMg`/`portionWeightMg` spec rows in `src/lib/catalog.ts`, and fixed `PhysicalFormSchematic` to parse explicit `L × W × H mm` strings (e.g., ZYN US `28 × 14 × 4.5 mm`).
- **Evidence Tabs (`/news`):** Added instant 4-tab view (`Trend Outlook` / `Patents (10)` / `Literature (8)` / `Reviews (7)`) with explicit independent vs industry/COI badges and verified outbound links. Recorded in `scripts/research/v310-taxonomy-patents-literature-2026-12-25.md`.

## Broad catalog research — 2026-10-09

`src/data/catalog-expansion.ts` adds 489 records from official catalogs, retailer listings, medicines registers, scientific papers and historical company disclosures. These are research entries: `verificationStatus: "pending"` retains identities with sources while exact product photos and missing parameters await verification. They remain searchable and visible; they are not presented as fully verified entries. A missing manufacturer or brand country is left unknown.

Identical named variants across sources and countries share one record. Flavor, nicotine strength, pouch size and series changes can distinguish variants, but multipacks and artwork changes alone do not. Confirmed former names are searchable aliases; LOOP Cassis Bliss Strong resolves to Blackcurrant Strong. Evidence about UK factories, papaya flavor and medicine composition is applied only to the matching records.

This catalog is not an exhaustive list of every product ever sold. The dated scope, unresolved leads and evidence limitations are recorded in `scripts/research/catalog-2026-10-09.md`. Run `node scripts/audit-catalog.cjs` to check provenance, identity collisions, retained baseline IDs, aliases and record joins.

## Image evidence and product families

The image research update retains all original IDs and adds 177 source-linked specifications: 747 records across 77 brands. `src/data/product-image-manifest.json` links product-page evidence to observed image assets. Images distinguish a matched variant, a pack reference, and historical context. References do not verify the selected dose, pack count or regional recipe. Existing local assets remain; new images use third-party HTTPS URLs and can be unavailable if the source blocks delivery or changes its assets. Missing packaging is never replaced with invented artwork.

The default catalog groups strengths and pack sizes by series/flavor while retaining separate Mini/Mega/technology, format and historical identities. Each button selects its own variant image and detail URL. Product photos show only an image matched to the selected specification. Missing images, sibling strengths, pack references and historical-context references use a placeholder; reference source links remain in the individual record. `display=variants` restores individual records; `imageStatus=missing` shows specifications still awaiting pictures. Numeric strength filters match the dose exactly.

The dated coverage inventory in `scripts/research/catalog-coverage-2026-10-09.json` lists remaining image gaps by brand. The update links images for 451 records, including 42 labelled references; 296 specifications have no image link; 42 linked references are retained as source evidence and are not rendered as product photos. As of 2026-10-13, 409 specifications have matched image evidence and 338 use missing-image placeholders. This is an evidence-backed expansion, not a claim that every global or historical product has been identified.

Run `node scripts/audit-catalog.cjs` for identity, source, image mapping, grouping and filter invariants. `scripts/check-catalog-ui.cjs` exercises a running static preview and requires Playwright/Chromium; set `CATALOG_PREVIEW_URL`, and optionally `PLAYWRIGHT_MODULE` and `CHROMIUM_EXECUTABLE`. The integration check intentionally blocks external images to verify the failure fallback, so it does not attest third-party image delivery.

## Brand-country classification and Asian research (19 October 2026)

Navigation and primary product filtering now use brand country/region (`/countries`, query `brandCountry`). All 747 prior specifications remain. Sixteen historical specifications were added from Japanese JT/government records, Russian judicial records, and Korean medicine/manufacturer material: **763 variants, 82 brands**. Seven new corresponding pictures are displayed; nine added records use an explicit missing-photo placeholder. There are seven documented brand countries and a separate group of 58 brands whose affiliation remains unconfirmed. Russia is discoverable in both Asian and European region filters and counted once globally.

`src/data/countries.ts` defines the country registry; `src/lib/countries.ts` computes profiles from `Brand.brandCountry`. Manufacturing and sales/authorization fields remain independent. Retired `/markets` bookmarks use static-host-compatible client redirects; no active browse navigation points to market classification.

Run `node scripts/audit-country-classification.cjs` for ID preservation, country aggregation, filter joins and Asian evidence/image checks. The source trail and unresolved candidates are in `scripts/research/asian-products-2026-10-19.md`.
