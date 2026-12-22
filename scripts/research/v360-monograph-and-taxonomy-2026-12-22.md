# V3.6.0 Mumbai Removal, Unified Taxonomy, AI R&D Outlook & Research Monograph (2026-12-22)

## Summary of Changes

1. **Removed Mumbai 2019 surveillance registry (`39` brands / `40` product rows):**
   - Deleted `indiaRows`, `indiaAdditionalRows`, `allIndiaRows`, `indiaProducts`, `refs.india`, and `refs.indiaPDF` from `src/data/catalog-expansion.ts`, plus the three corresponding affiliation entries (`chaini-khaini`, `miraj`, `pan-bahar`) from `src/data/brand-affiliations.ts`.
   - Recorded the exact 40 retired IDs explicitly in `scripts/audit-country-classification.cjs`.
   - Catalog totals updated to **`1,081` variants / `72` brands / `637` families / `1,018` exact matched photos / `63` pending placeholders** (`94.2%` matched photo coverage). India remains documented inside `/countries#regulations` for policy reference.

2. **Unified 5-tab brand classification site-wide (no standalone "停售/历史档案" tab):**
   - Unified `/` Band 3, `/brands`, `src/lib/brands.ts`, `src/data/brand-order.ts`, `src/app/brands/[slug]/brand-detail-client.tsx`, and `src/app/about/page.tsx` under:
     `全部分类` (`All Categories`) · `经典品牌` (`Classics`) · `新兴热门` (`Emerging & Popular`) · `医药相关` (`Pharmaceutical / NRT`) · `传统口含烟草` (`Traditional Oral Tobacco`).
   - Individual product monographs preserve factual `status` / `recordKind` metadata so historical items are never misrepresented as currently on sale.

3. **`国家与政策` (`/countries`) & `AI 研发趋势分析` (`/news`):**
   - Renamed `Countries` navigation, footer, breadcrumbs, and `/countries` `<h1>` to **`国家与政策`** (`Countries & Policy`).
   - Added **`AI 研发趋势分析`** (`AI R&D Trend Analysis`) at the top of `/news` with explicit disclosure that it synthesizes cataloged launches and cited literature rather than corporate roadmaps or health claims.

4. **Research Monograph Product Detail (`/products/[slug]`):**
   - Added `src/data/literature-benchmarks.ts` with verbatim open-access measurements extracted from NCBI/PMC:
     - `PMC12864968` (*Sci Rep* 2026, `PMID 41495155`, Platt & Aldeek et al.; Altria Client Services LLC affiliation disclosed): first-order dissolution parameters (`k`, `60 min` release %, `MC`, `pH`, `aW`, porosity) for `on!`, `Zyn`, `Velo`, `Dryft`, `Rogue`, `Volt`, `Loop`.
     - `PMC12509121` (*ACS Omega* 2025, `PMID 41078756`, Li & Aldeek et al.; Altria affiliation disclosed).
     - `PMID 38378209` (*Tob Control* 2024, Mallock et al., BfR Germany): `n = 44`, median `pH 8.8`, free-base `86%`.
     - `PMC13454924` (*Tob Control* 2026, `PMID 42303314`, Peraza & Tackett et al., `N = 22` young adults): WS-3 (`mg/pouch`) and sensory rating estimates.
     - `PMC10753027` (*Tob Control* 2025, `PMID 37380351`, Jabba & Jordt et al.).
   - Added crisp responsive SVG publication charts (`src/components/products/product-research-charts.tsx`): **Fig. 1** catalog dose distribution histogram, **Fig. 2** interactive first-order dissolution curves (`0–60 min`), **Fig. 3** Henderson–Hasselbalch pH–free-base curve with observed data points, **Table 2** physicochemical reference matrix, and **Fig. 4** human sensory evaluation bars.
   - Untested SKUs are explicitly labeled `"本单品暂无公开实验室报告 · 下方为行业文献基准"`, never fabricating SKU-specific lab curves.
