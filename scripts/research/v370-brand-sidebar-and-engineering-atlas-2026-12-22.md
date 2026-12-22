# V3.7.0 Brand Explorer Sidebar & Strict-Evidence Product Atlas (2026-12-22)

## Changes

1. **`/brands/[slug]` Apple Store-Style Sticky Filter Sidebar:**
   - Replaced the unsearchable card dump and outer `.content-panel` wrapper with a clean sticky left sidebar (`248px` on desktop, collapsible button on `<= 900px`) featuring live flavor search, `Flavor family`, `Series`, `Product format`, `Strength tier`, `With matched photo`, and URL `?flavor=` deep-link support.
   - Preserved existing `ProductFamilyCard` mg strength grouping and added `Name` / `Strength ↑` / `Strength ↓` sorting.

2. **`/products/[slug]` Strict Lab-Data Isolation:**
   - Products **with** published brand/SKU lab measurements (`historicalMeasurements` or the 7 brands in `PMC12864968` *Sci Rep* 2026: `Zyn`, `on!`, `Rogue`, `Velo`, `Volt`, `Dryft`, `Loop`) display their **experimental data FIRST**, directly below the quantitative header strip.
   - `PMC13454924` human sensory evaluation bars are strictly gated to `brandId === "zyn"`.
   - Products **without** published lab data display **zero borrowed lab curves or other brands' measurements**.

3. **Bespoke Engineering & Spec-Derived Visual Atlas (All Products):**
   - `PhysicalFormSchematic`: custom orthographic engineering SVG cross-section per format (`pouch`, `film`, `bead-pellet`, `tablet`, `lozenge`, `gum`, `gummy`, `stick`, `loose`/`granule`/`powder`/`plug`), annotated with recorded dimensions/mass/moisture/delivery route.
   - `SpecPercentileRadar`: live 5-axis category percentile radar chart (`Dose mg/unit`, `Density mg/g`, `Unit mass mg`, `Pack count`, `Pack total mg`) vs. category median (`P50`), with accessible numeric readout grid and graceful bar fallback when `< 3` axes exist.
   - `MassDoseAccountingBar`: proportional mass split (`Nominal nicotine` vs. `Matrix / excipients / moisture`) and `Net wt. → Unit mass × Pack qty = Total nominal` verification strip.
   - `SeriesLadderAndFlavorMap`: clickable sibling strength ladder linked to `/products/[slug]` + brand flavor portfolio bars linked directly to `/brands/[slug]?flavor=<group>`.
   - `InteractivePhExplorer`: explicitly badged general chemistry tool (`General principle only · not measured on this SKU`) with draggable `pH` slider (`5.5–10.0`) and `25°C (pKa 8.02)` / `37°C (pKa 7.81)` toggle.
