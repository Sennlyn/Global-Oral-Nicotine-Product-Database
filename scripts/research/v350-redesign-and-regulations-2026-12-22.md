# V3.5.0 Information Architecture, UI Refinement & Regulations Split (2026-12-22)

## Summary of Changes

1. **Navigation & Hierarchy (`Brands & Formats` first, `Products` last):**
   - Header 5-item order updated to `Brands` → `Categories` (incl. `/formats`) → `Countries` → `Updates` → `Products`.
   - Footer columns reordered to `Brands & Formats` → `Markets & Catalog` → `Project`; version bumped to **`3.5.0`**.
   - Homepage Band 5 three-column directory reordered to `Physical forms` → `Product categories` → `Tobacco, Archive & Catalog`.

2. **Site-Wide Copy Simplification & Homepage Refinements:**
   - Removed decorative small-text kickers/labels: Obsidian Stage `.obsidian-stage-count` (`14 款透明实拍标本 · 跨形态对照`), Timeline `.timeline-kind` badges, `NewsGrid` uppercase category badges, and redundant subtitle/meta lines on `/news`.
   - Band 3 (`Featured Brands` / `精选品牌`) curated to **8 balanced cards** across refined Apple segmented tabs (`Featured`, `Classics`, `Emerging & Novel`, `OTC NRT`), replacing the 47-card wall and chunky counted pills.
   - Band 6 history timeline ordered **newest-first (`2026–1822`)**, placing `2026` on the far left and reversing button labels (`Newer events` / `Earlier events`).

3. **`/brands` Redesign (Apple Segmented Bar + Archival Ledger):**
   - Eliminated the wrapping two-row jump pills and nested search/pill box in favor of one unified toolbar (single-row `.apple-segmented-tabs` tier filter + inline search + format dropdown).
   - Replaced the flat 3-column `Mumbai 2019 Surveillance Index` card wall with a refined responsive ledger table (`.archive-ledger-panel`, 10 rows collapsed by default with `Show all 39` toggle; auto-expands during keyword search).

4. **`/countries` NGP Regulations Section & Refocused `/news`:**
   - Added `src/data/country-regulations.ts` covering all **11 confirmed brand countries** (`Sweden`, `United States`, `United Kingdom`, `Denmark`, `Poland`, `Saudi Arabia`, `China`, `Japan`, `South Korea`, `India`, `Russia`) plus EU Tobacco Taxation Directive revision note (`2026-12-11`), with status filter tabs, expandable summaries, and official primary source links (plus per-country regulation cards on `/countries/[slug]`).
   - Migrated all **9** regulatory/enforcement/PMTA/MRTP notices out of `/news` into `/countries` (`Regulatory updates`).
   - Refocused `/news` (`Product directions` / `产品发展方向`) strictly on verified oral NGP format, matrix, and packaging developments (`on! PLUS`, `ZYN Melts`, `KLAR SERATEK®`, `PERLZ`, `ZAR AirPouch`, `NOAT`, `Nic Nac Naturals`, `VELO Plus`).

## Verified Sources Added

- Sweden: `https://www.folkhalsomyndigheten.se/the-public-health-agency-of-sweden/living-conditions-and-lifestyle/andtg/legal-requirements/tobacco-free-nicotine-products/`, `https://svenskforfattningssamling.se/doc/20221257.html`
- Denmark: `https://erhvervsstyrelsen.dk/vejledning-indberetning-og-krav-til-tobakssurrogater`, `https://sik.dk/erhverv/produkter/tobaksvarer/vejledninger/det-forbudt-markedsfoere-visse-typer-tobaksvarer`
- Poland: `https://www.podatki.gov.pl/akcyza/komunikaty-w-zakresie-podatku-akcyzowego`
- United Kingdom: `https://www.gov.uk/government/news/under-18-sales-ban-extended-to-nicotine-products-and-all-vapes`
- EU Council: `https://www.consilium.europa.eu/en/press/press-releases/2026/12/11/taxation-council-agrees-new-rules-for-tobacco-and-nicotine-products/`
- China policy tracking: `https://www.thecontinuumofrisk.com/2026/02/china-state-tobacco-monopoly-administration-expands-oversight-to-nicotine-pouches-and-smokeless-products/` (secondary summary; original STMA notice details noted for further cross-check)
- Japan / South Korea / India / Russia: `https://gsthr.org/countries/profile/jpn/`, `https://gsthr.org/countries/profile/kor/pouches/`, `https://ntcp.mohfw.gov.in/home/track_nicotine`, `https://gsthr.org/countries/profile/ind/`, `https://gsthr.org/countries/profile/rus/pouches/`
- Product direction updates: Altria IR (`on! PLUS`), `zyn.com/gb/en/`, `globenewswire.com` (`KLAR / SERATEK®`), `2firsts.com` (`PERLZ`, `ZAR AirPouch`), `shop.noat.com/en-row`, `nicnac.com`, `velo.com/us/en`.
