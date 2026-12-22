# Oral NGP Expansion, Brand Attribution & Explorer Upgrade (2026-12-22)

## Scope & Strict Boundaries

This release (`V3.4.0`) expands GONPD strictly within its **oral nicotine & oral smokeless tobacco** mandate while absorbing non-commercial usability advantages observed on live NGP / nicotine pouch platforms (`haypp.com`, `prilla.com`, `whitepouches.com`, `perlz.co.uk`, `nicnac.com`, `roguenicotine.com`, `zyn.com/gb/en/`, `lucy.co`, `alppouch.com`, `pk.velo.com`, `nicorette.co.uk`, `snusdirect.eu`) without altering GONPD's Apple Hardware Gallery visual layout (`Gemini.md` §8).

- **Excluded per rules:** Inhaled NGPs (vapes, HNB sticks), `0 mg` nicotine-free variants (e.g., DZRT 0 mg Purple Mist, WhitePouches Nicotine Free 0 mg), and empty/closed storefronts without live SKUs (`blip.world`, whose storefront shows closure notice and empty collections; `rogue` Tablets `404` & Lozenges empty).
- **Anti-bot boundary respected:** `zpixtoothpicks.com` returned Cloudflare Turnstile `HTTP 429` upon catalog navigation and `snusme.com` failed with `net::ERR_CONNECTION_CLOSED`; neither site was scraped past the gate.

## New Product & Brand Additions (`87` SKUs / `15` New Brands)

### 1. Novel Non-Pouch Oral NGP Formats (`31` SKUs)
- **Perlz (`perlz.co.uk`, `7` SKUs):** `Flavour Warehouse Limited` (`UK`, Reg. `08791964`) / co-promoted in `nordicspirit.co.uk` terms by `Gallaher Limited ("JTI UK")`. `7 mm` multilayered xylitol/maltitol dissolvable oral pearls (`bead-pellet`, `10–12 min` dissolution) in `Berry` and `Mint`, `Moderate` and `Strong`, `10-Perlz sachets` and `30-Perlz dispensers`. Exact `mg/pearl` is omitted rather than inferred from CDN asset filenames because visible storefront copy and FAQs do not disclose numeric dosage.
- **Nic Nac Naturals (`nicnac.com`, `18` SKUs):** `Nic Nac Naturals, LLC` (`Spokane, WA, United States`). All 9 single flavors (`Peppermint`, `Spearmint`, `Classic`, `Blood Orange`, `Wintergreen`, `Cool`, `Lemon`, `Tangerine`, `Grapefruit`) × `3 mg` & `6 mg`, `15 lozenges/tin`, xylitol + gum arabic + synthetic S-enantiomer free-base nicotine + food-grade essential oil.
- **ZYN Melts (`zyn.com/gb/en/`, `4` SKUs):** Dissolvable oral tablets (`20 tablets/can`, `Cool Mint` & `Peppermint` at `1 mg` & `2 mg`, dot scale `1/3` and `2/3`). `zyn-melts-cool-mint-2mg` retains an explicit missing-photo placeholder because the `300x300` asset URL returned HTTP `403`.
- **Rogue Nicotine Gum (`roguenicotine.com`, `2` SKUs):** `Wintergreen` & `Peppermint` `4 mg` (`20 pieces / 36 g tin`, tobacco-derived nicotine polacrilex).

### 2. Curated Representative Global Pouch Brands (`56` SKUs)
- **Saudi Arabia (`+1` country unlocked via `DZRT`):** `Badael Company` (`Riyadh, KSA`, PIF-backed) — all `5` Haypp UK SKUs (`Slim`, `20/can`, `6/7 mg`, `12.8–14.9 mg/g`).
- **Sweden (`KLAR`, `NOAT`, `KUMA`):**
  - `KLAR` (`Emplicure Consumer AB`, Uppsala, `5` Mini SKUs): `SERATEK®` calcium-based bioceramic matrix (`3.2/6.4/9.4 mg`, `7.5/15 mg/g`).
  - `NOAT` (`NOAT Sweden AB`, Hjärnarp, `7` Slim SKUs): pH-neutral, microplastic-free oat-fiber matrix (`4/7/10 mg`, `8/14/20 mg/g`).
  - `KUMA` (`Après Nicotine AB`, Stockholm, `4` Slim SKUs): `5.5/11 mg`, `10/20 mg/g`.
- **United Kingdom (`Übbs`):** `RV Karma Limited` (Sevenoaks, Kent, Reg. `13811906`, `5` Slim SKUs): `4/6/11/20 mg`, `5.52–27.59 mg/g`.
- **Additional curated retail lines (`brandCountry` pending):** `FUMi` (`5`), `RUSH` (`5`), `SLAY.` (`4` Mini), `NEAFS` (`4` Slim, `25/can`), `ZEUS` (`4` Slim, `10 g`), `Stockholm White` (`4` Slim; `stockholm-white-arctic-menthol-8mg` photo excluded due to `SHORT DATE` sticker), `Royal White` (`3` Slim, `22/can`, `11 g`), `Buff 1Up` (`1` Slim, `10 g`).

## Photo Backfill & Visual Verification (`+132` Local WebPs)

All candidate images were downloaded, visually inspected via generated contact sheets before manifest commit, and compressed (`<= 640px`, `cwebp -q 82 -alpha_q 90`) into `public/products/ext/`:
- **Existing catalog backfills (`47`):** `Lucy` (`11/11` missing photos resolved from `prilla.com` & `lucy.co`), `VELO UK` (`11` from `haypp.com/uk/`), `VELO USA` & `VELO PLUS` (`6` from `prilla.com`), `VELO Pakistan` (`5` from `pk.velo.com`, rejecting promotional `Rs. 250` banner in favor of clean single-tin shot), `FRE Mint 3 mg` (`1`), `ALP` (`4`: `Tropical Fruit 12mg` & `Spearmint 12mg` `exact-variant`; `Sweet Nectar 12mg` & `Classic 12mg` stack artwork strictly tagged `pack-reference`), `Nicorette` (`4` from `nicorette.co.uk`: `3` `exact-variant`; `Cools 2mg 160ct` strictly tagged `pack-reference` because PDP served `80ct` box artwork), and `SnusDirect EU` (`LOOP Licorice Raspberry Strong`, `KLINT Pomegranate`, `ICEBERG Arasaka / Black / Cherry 12mg`).
- **New SKU photos (`85`):** `7` Perlz (`-bubble` clean shots), `18` Nic Nac, `3` ZYN Melts, `2` Rogue Gum, `55` new pouch cans (`stockholm-white-arctic-menthol-8mg` skipped due to retail sticker; `zyn-melts-cool-mint-2mg` skipped due to `403`).

## Brand Country Attributions (`+9` Existing, `+7` New)

First-party legal Terms/Contact disclosures confirmed **United States** for `Lucy`, `ALP`, `Rogue`, `FRE`, and `Pixotine`; **Sweden** for `KLINT`, `Après`, and `Skruf Superwhite`; and **Denmark** for `Oliver Twist` (`House of Oliver Twist A/S`), plus new confirmed brands (`Saudi Arabia`: `DZRT`; `United Kingdom`: `Perlz`, `Übbs`; `United States`: `Nic Nac Naturals`; `Sweden`: `KLAR`, `NOAT`, `KUMA`).

## UX & Spec Enhancements (Preserving Style Baseline)

1. **`/products` (`src/lib/catalog.ts`, `src/components/products/product-explorer.tsx`):** Added `Flavor family`, numeric `Strength tier` (`≤4 / 4.1–8 / 8.1–15 / >15 / Loose or mg/g-only`), `Pouch size` (`Mini / Slim / Super Slim / Regular`), `Moisture` (`Dry / Moist`), and `Strength: Low to High` / `High to Low` sorting (unquantified `mg/unit` records placed cleanly at the end without estimating from `mg/g`).
2. **Cards, Detail & Compare (`product-family-card.tsx`, `product-card.tsx`, `product-detail.tsx`, `compare/page.tsx`):** Added single-line calm telemetry on cards without thumbnail badges; surfaced `NicotineSpecification.brandScale` (`dots`/`stars`/`squares`) in detail and comparison tables with explicit non-equivalence caveat; expanded verified spec enrichments in `src/data/catalog-enrichment.ts`.
3. **Parameter & Sensory Reference (`/formats`):** Added bilingual neutral reference panel covering `mg/unit vs. mg/g`, non-standardized brand dot scales, moisture/pH buccal kinetics (Mallock et al., `PMID 38378209`), and TRPM8 cooling sensory modulation (Jabba et al., `PMC10753027`).
