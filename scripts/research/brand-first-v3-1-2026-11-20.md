# Brand-First Apple Editorial Overhaul & Data Audit — V3.1.1 (2026-11-20)

## Scope & Rationale

Following V3.0.0 and an initial V3.1.0 pass, full visual review highlighted that boxed card prose paragraphs, stacked rounded pill clusters, and explanatory section subtitles still created an overly verbose "AI template" look instead of true Apple Hardware Gallery restraint. **V3.1.1** strips superfluous explanatory copy across gallery/index views and reconstructs page composition around Apple-style scale contrast, floating hardware silhouettes, and calm tabular metadata—while preserving every verified specification, source attribution, and the V3.1 data fixes.

## Data Verification & Cleanup

1. **Discontinuation Alignment (`src/data/catalog-expansion.ts`):**
   - `Ariva` (4 expansion records: `ariva-cinnamon`, `ariva-mint`, `ariva-java`, `ariva-citrus`) and `Stonewall` (2 expansion records: `stonewall-natural`, `stonewall-wintergreen`) aligned to `status: "discontinued"` and linked to the existing Star Scientific December 2012 SEC Form 8-K closure filing already documented on the brand's primary records.
2. **Tobacco-Status Consistency (`src/data/catalog-expansion.ts`, `src/data/catalog-enrichment.ts`):**
   - Populated `containsTobacco: false, tobaccoFree: true` for pharmaceutical NRT film `NiQuitin Strips Mint 2.5 mg` and `Pixotine` infused birch toothpicks (4 records), and normalized `containsTobacco`/`tobaccoFree` enrichment fallback for non-tobacco `nicotine-pouches` and `nicotine-films` categories (`HUABAO` 3 records).
3. **Copy De-Defensification (`src/data/catalog-expansion.ts`, `catalog-supplement.ts`, `traditional-products.ts`, `asian-products.ts`, `products.ts`):**
   - Replaced the identical GPT disclaimer sentence shared across 58 expanded brands (`"Source-linked oral product identities..."`) and 7 traditional brands with concise, factual per-brand profiles covering actual dosage forms, strength spans, and flavor lines (or Mumbai 2019 study subcategory for archival samples).
   - Replaced redundant `"See linked evidence and unconfirmed fields."` product short descriptions and removed default boilerplate `researchNotes` accordions unless variant-specific notes exist.

## Four-Tier Brand Hierarchy (`src/lib/brands.ts` & `src/data/brand-order.ts`)

All **82 brands** are deterministically organized into four mutually exclusive tiers:

1. **Consumer & R&D Oral Nicotine (`22` brands):** `ZYN`, `VELO`, `on! PLUS`, `HUABAO`, `LOOP`, `KLINT`, `Après`, `Lucy`, `Rogue`, `FRE`, `on!`, `ACE`, `Skruf Superwhite`, `Nordic Spirit`, `zone`, `ALP`, `Thor`, `Grizzly Nicotine Pouches`, `CLEW`, `Sesh+`, `Juice Head`, `Pixotine`.
2. **Medicated Oral NRT (`2` brands):** `Nicorette`, `Nicotinell`.
3. **Current Oral Smokeless Tobacco (`7` brands):** `General`, `Grov`, `Kapten`, `Kaliber`, `Copenhagen`, `America's Best Chew`, `Oliver Twist`.
4. **Discontinued & Historical Archive (`51` brands):**
   - Withdrawn / Historical Oral Nicotine (`5`): `NiQuitin`, `Nicorak (니코락)`, `Nicostop (oral gum)`, `Corvus`, `Snussbor`.
   - Discontinued & Historical Oral Tobacco (`7`): `Zerostyle Snus`, `Ariva`, `Stonewall`, `Camel`, `Marlboro`, `Skoal`, `Taboka`.
   - Regional Surveillance Samples · Mumbai 2019 (`39` brands / 40 records): compact archival directory index.

## Site & UI Changes

- **Header Navigation (`header.tsx`):** Reordered `Brands -> Products -> Categories -> Countries -> Updates`; Footer (`footer.tsx`) aligned cleanly and bumped to `Version 3.1.0`.
- **Homepage (`src/app/page.tsx`):** Brand-first hero with 5 flagship oral nicotine showcase tiles (`ZYN`, `VELO`, `on! PLUS`, `HUABAO`, `Nicorette`), full 24-brand Active Oral Nicotine interactive directory (`All Oral Nicotine` / `Consumer & R&D` / `Films, Gum, Lozenges & Sticks` / `Medicated NRT`), Obsidian sticky studio contrast showcase, structured Secondary Tobacco & Historical Archive preview bento, and oral-first category cards.
- **Brands Index (`src/app/brands/page.tsx`):** Four-tier sectioned directory with jump links, keyword search, format pills, and compact archival index for Mumbai 2019 study records.
- **Brand Detail (`src/app/brands/[slug]/brand-detail-client.tsx`):** Removed legacy 12-family truncation cap (`60` default + expandable full list), added telemetry metrics strip (variants, families, matched photos, strength range), discontinued/historical archival banner, and format/photo filters.
- **Products Catalog (`src/lib/catalog.ts` & `product-explorer.tsx`):** Default sort changed from alphabetical A–Z to `featured` (`Recommended · Oral Nicotine First`), prioritizing active tobacco-free oral nicotine lines and verified photographs ahead of tobacco and historical entries, with quick-filter tier pills and brand-ordered dropdown.
- **Global Search (`global-search.tsx`):** `⌘K` dialog surfaces instant matching brands ahead of full catalog search.
