# GONPD V3.0.0 Design System

## Visual Direction
Apple Hardware Gallery + Technical Monograph aesthetic calibrated for an oral nicotine R&D database.

## Surface & Color Discipline
- **Primary gallery grounds:** `#FFFFFF` and `#F5F5F7` (`--bg` / `--surface`). All 416 retail/studio photos (most of which carry opaque white backgrounds) blend naturally onto light gallery stages.
- **Obsidian showcase stage (`#0A0B0A`):** Reserved strictly for verified transparent-RGBA local studio cutouts (`ZYN Flagship`, `ZYN Ultra`, `on! PLUS`, `General White Portion`, `Nicorette Microtab`, `Nicorette Fruit Lozenge`). Never place opaque white-box JPEGs directly on obsidian.
- **Primary ink:** `#1D1D1F` (`--ink`), secondary `#515154`, muted `#6E6E73`.
- **Signature brand accent:** Deep Research Emerald `#135D43` (`--accent`) instead of consumer blue, preserving botanical/formulation authority.
- **Unphotographed variant slate (347 pending items):** Intentional `.specimen-slate` typographic specimen platter displaying format eyebrow, tabular `mg`/format value, and exact localization status text without broken-image icons.

## Motion & Scroll Choreography
- Showcase surfaces (`/`, category gallery, `1822–2026` timeline) use GPU-composited CSS Scroll-Driven Animations (`animation-timeline: view()` / `scroll()`) strictly inside `@supports` + `@media (prefers-reduced-motion: no-preference)`, with `ScrollChoreography` (`IntersectionObserver`) progressive fallback.
- Research tools (`/products`, `/compare`) disable slow scroll entrance reveals so filtering 763 variants stays instant.
- Cross-document navigation enables `@view-transition { navigation: auto; }` under `prefers-reduced-motion: no-preference`.
