"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/types/catalog";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { ProductPicture } from "@/components/products/product-picture";
import {
  DissolutionKineticsChart,
  PhFreeBaseCurveChart,
  PhysChemReferenceTable,
  SensoryEvaluationChart,
} from "@/components/products/product-research-charts";
import {
  InteractivePhExplorer,
  MassDoseAccountingBar,
  PhysicalFormSchematic,
  SeriesLadderAndFlavorMap,
  SpecPercentileRadar,
} from "@/components/products/product-engineering-visuals";
import { categories, resolveCategoryId } from "@/data/categories";
import { formats, resolveFormatId } from "@/data/formats";
import { brands, manufacturers, markets, products } from "@/data/products";
import {
  COOLING_STUDY,
  dissolutionMatchRelation,
  DISSOLUTION_STUDY,
  hasSensoryStudyMatch,
  MALLOCK_STUDY,
  matchDissolutionBenchmark,
  PERMEATION_STUDY,
  sensoryMatchRelation,
  SENSORY_STUDY,
} from "@/data/literature-benchmarks";
import { useLanguage } from "@/components/layout/language-provider";
import { tr, type Locale } from "@/lib/i18n";
import {
  containsTobacco,
  nicotineStrengthLabel,
  specificationRows,
  unitNicotineMg,
} from "@/lib/catalog";
import { getMarketListing, getMarketListingStatus, marketListingLabel, marketListingNotes } from "@/lib/market-listings";
import { groupProductFamilies, productFamilyId, variantLabel } from "@/lib/product-families";
import { hasVariantImage } from "@/lib/product-image-policy";

type Value = string | number | boolean | undefined | null;

const OMITTED_VALUES = new Set([
  "unknown",
  "Not documented in reviewed sources",
  "No standardized sweetness rating documented",
  "Flavor designation recorded above; no additional sensory assessment documented",
  "No standardized sensory rating documented",
]);

function presentRows(rows: [string, Value][], locale: Locale): { label: string; value: string }[] {
  const visible: { label: string; value: string }[] = [];
  for (const [label, value] of rows) {
    if (value === undefined || value === null || value === "") continue;
    if (typeof value === "string" && OMITTED_VALUES.has(value)) continue;
    const formatted =
      typeof value === "boolean"
        ? tr(locale, value ? "Yes" : "No")
        : typeof value === "string"
          ? tr(locale, value)
          : String(value);
    if (formatted) visible.push({ label: tr(locale, label), value: formatted });
  }
  return visible;
}

export function ProductDetail({ product }: { product: Product }) {
  const { locale } = useLanguage();
  const category = categories.find((item) => item.id === resolveCategoryId(product.categoryId));
  const format = formats.find((item) => item.id === resolveFormatId(product.formatId));
  const brand = brands.find((item) => item.id === product.brandId);
  const manufacturer = manufacturers.find((item) => item.id === product.manufacturerId);
  const linkedSources = [...product.sources, ...(product.imageSource ? [product.imageSource] : [])];
  const nicotine = product.nicotine;
  const calculation = product.calculationNotes?.[locale];
  const family = groupProductFamilies(
    products.filter((p) => productFamilyId(p) === productFamilyId(product)),
  )[0];
  const specRows = specificationRows(product.specifications, locale);
  const lifecycleValue = product.status !== "unknown" ? product.status : undefined;
  const tobaccoValue = containsTobacco(product);
  const nicotineSourceValue =
    nicotine?.nicotineSource && nicotine.nicotineSource !== "unknown"
      ? nicotine.nicotineSource.replaceAll("-", " ")
      : undefined;

  // Strict 3-tier evidence isolation:
  // Tier 1: product.historicalMeasurements (this exact SKU)
  // Tier 2: matchedBenchmark (same brand; flagged clearly as NOT this exact SKU)
  // Tier 3: sensoryMatch (ZYN-only WS-3 / sensory study)
  const matchedBenchmark = matchDissolutionBenchmark(product);
  const matchRelation = matchedBenchmark
    ? dissolutionMatchRelation(product, matchedBenchmark)
    : undefined;
  const hasSensoryMatch = hasSensoryStudyMatch(product);
  const sensoryRelation = hasSensoryMatch ? sensoryMatchRelation(product) : undefined;
  const hasLabData = Boolean(product.historicalMeasurements || matchedBenchmark || hasSensoryMatch);

  const unitMg = unitNicotineMg(product);
  const spec = product.specifications;
  const unitWeightMg = "unitWeightMg" in spec ? spec.unitWeightMg : undefined;
  const packQty =
    "portionsPerCan" in spec
      ? spec.portionsPerCan
      : "unitsPerPack" in spec
        ? spec.unitsPerPack
        : "piecesPerPack" in spec
          ? spec.piecesPerPack
          : undefined;
  const moistureVal = "moisture" in spec ? spec.moisture : undefined;

  // Clean 4-item hero metric strip (avoid crowding 6 tiny slots or rows of dashes)
  const candidateMetrics: { label: string; value: string }[] = [];
  candidateMetrics.push(
    unitMg !== undefined
      ? { label: locale === "zh" ? "单份剂量" : "Dose / unit", value: `${unitMg} mg` }
      : {
          label: locale === "zh" ? "标称强度" : "Strength",
          value: nicotineStrengthLabel(product, locale) ?? "—",
        },
  );
  if (nicotine?.nicotinePerGram !== undefined) {
    candidateMetrics.push({
      label: locale === "zh" ? "浓度密度" : "Density",
      value: `${nicotine.nicotinePerGram} mg/g`,
    });
  }
  if (unitWeightMg !== undefined) {
    candidateMetrics.push({
      label: locale === "zh" ? "单份质量" : "Unit mass",
      value: `${unitWeightMg} mg`,
    });
  }
  if (nicotine?.totalNicotine !== undefined) {
    candidateMetrics.push({
      label: locale === "zh" ? "整包总量" : "Pack total",
      value: `${nicotine.totalNicotine} mg`,
    });
  }
  if (candidateMetrics.length < 4 && packQty !== undefined) {
    candidateMetrics.push({
      label: locale === "zh" ? "包装份数" : "Pack count",
      value: String(packQty),
    });
  }
  if (candidateMetrics.length < 4 && moistureVal) {
    candidateMetrics.push({
      label: locale === "zh" ? "湿度类型" : "Moisture",
      value: tr(locale, moistureVal),
    });
  }
  if (candidateMetrics.length < 4 && format) {
    candidateMetrics.push({
      label: locale === "zh" ? "物理形态" : "Format",
      value: format.name[locale],
    });
  }
  const heroMetrics = candidateMetrics.slice(0, 4);

  // Grouped Apple Tech Specs rows
  const specGroups: { title: string; rows: { label: string; value: string; mono?: boolean }[] }[] = [
    {
      title: locale === "zh" ? "基础与归属" : "Identity & origin",
      rows: [
        ...presentRows(
          [
            ["Brand", brand?.name],
            ["Brand country", brand?.brandCountry],
            ["Series", product.series],
            ["Manufacturer", manufacturer?.name ?? product.manufacturerId],
            ["Parent company", product.parentCompany],
            ["Country of origin", product.countryOfOrigin],
            ["Product lifecycle", lifecycleValue],
          ],
          locale,
        ),
        { label: locale === "zh" ? "记录编号" : "Record ID", value: product.id, mono: true },
      ],
    },
    {
      title: locale === "zh" ? "形态与递送" : "Form & delivery",
      rows: presentRows(
        [
          ["Product category", category?.name[locale]],
          ["Subcategory", product.subcategory],
          ["Product format", format?.name[locale]],
          ["Form shape", product.physicalFormDetails?.shape],
          ["Unitization", product.physicalFormDetails?.unitization],
          ["Use mode", product.physicalFormDetails?.useMode],
          [
            "Delivery route",
            product.deliveryRoute?.map((route) => tr(locale, route.replaceAll("-", " "))).join(", "),
          ],
          ["Contains tobacco", tobaccoValue],
          ["Nicotine source", nicotineSourceValue],
          ["Nicotine form", nicotine?.nicotineForm],
          [
            "Product technology",
            product.productTechnology?.map((value) => tr(locale, value)).join(", "),
          ],
        ],
        locale,
      ),
    },
    {
      title: locale === "zh" ? "剂量与规格" : "Dose & packaging",
      rows: [
        ...presentRows(
          [
            ["Brand strength scale", nicotine?.brandScale],
          ],
          locale,
        ),
        ...specRows.map((row) => ({ label: row.label, value: row.value })),
      ],
    },
    {
      title: locale === "zh" ? "风味与感官标注" : "Flavor notes",
      rows: presentRows(
        [
          ["Flavor", product.flavor?.name],
          ["Flavor category", product.flavor?.category],
          ["Cooling", product.flavor?.cooling],
          ["Sweetness", product.flavor?.sweetness],
          ["Sensory notes", product.flavor?.sensoryNotes],
        ],
        locale,
      ),
    },
  ].filter((group) => group.rows.length > 0);

  const listingNotes = (product.marketListings ?? [])
    .map((listing) => marketListingNotes(locale, listing))
    .filter((note): note is string => Boolean(note));

  const deduplicatedRefs = [
    ...new Map(
      linkedSources
        .filter((s) => s.sourceUrl || s.sourceName)
        .map((s) => [s.sourceUrl ?? s.id, s]),
    ).values(),
  ];

  const paperRefs: { label: string; url: string }[] = [];
  if (matchedBenchmark) {
    paperRefs.push({ label: DISSOLUTION_STUDY.citation, url: DISSOLUTION_STUDY.url });
    paperRefs.push({ label: PERMEATION_STUDY.citation, url: PERMEATION_STUDY.url });
    paperRefs.push({ label: MALLOCK_STUDY.citation, url: MALLOCK_STUDY.url });
  }
  if (hasSensoryMatch) {
    paperRefs.push({ label: SENSORY_STUDY.citation, url: SENSORY_STUDY.url });
    paperRefs.push({ label: COOLING_STUDY.citation, url: COOLING_STUDY.url });
  }

  return (
    <div className="pd-page">
      {/* Band 1: Balanced Hero */}
      <div className="container pd-container">
        <Breadcrumb
          items={[
            { label: "Brands", href: "/brands" },
            ...(brand ? [{ label: brand.name, href: `/brands/${brand.slug}` }] : []),
            { label: product.productName },
          ]}
        />

        <header className="pd-hero">
          <div className="pd-hero-media">
            <div className="pd-hero-stage">
              <ProductPicture key={product.id} product={product} />
            </div>
            {hasVariantImage(product) && product.imageCaption?.[locale] && (
              <p className="pd-photo-caption">{product.imageCaption[locale]}</p>
            )}
          </div>

          <div className="pd-hero-body">
            <h1>{product.productName}</h1>

            <p className="pd-meta-line">
              {brand && <Link href={`/brands/${brand.slug}`}>{brand.name}</Link>}
              {product.series && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{product.series}</span>
                </>
              )}
              {category && (
                <>
                  <span aria-hidden="true">·</span>
                  <Link href={`/categories/${category.slug}`}>{category.name[locale]}</Link>
                </>
              )}
              {format && (
                <>
                  <span aria-hidden="true">·</span>
                  <Link href={`/formats/${format.slug}`}>{format.name[locale]}</Link>
                </>
              )}
              {lifecycleValue && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{tr(locale, lifecycleValue)}</span>
                </>
              )}
              {product.verificationStatus === "pending" && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="pd-pending-inline">{tr(locale, "Pending verification")}</span>
                </>
              )}
            </p>

            <dl
              className="pd-hero-metrics"
              style={{
                gridTemplateColumns: `repeat(${Math.max(heroMetrics.length, 2)}, minmax(0, 1fr))`,
              }}
            >
              {heroMetrics.map((kpi) => (
                <div key={kpi.label}>
                  <dt>{kpi.label}</dt>
                  <dd className="tabular">{kpi.value}</dd>
                </div>
              ))}
            </dl>

            {family && family.variants.length > 1 && (
              <div className="pd-variant-switch" role="group" aria-label={locale === "zh" ? "切换同口味规格" : "Switch variant strength"}>
                <span className="pd-variant-label">
                  {locale === "zh" ? "同口味规格" : "Strengths"}
                </span>
                <div className="pd-variant-pills">
                  {family.variants.map((variant) => (
                    <Link
                      key={variant.id}
                      aria-current={variant.id === product.id ? "page" : undefined}
                      href={`/products/${variant.slug}`}
                    >
                      {variantLabel(variant, locale)}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </header>
      </div>

      {/* Sticky Section Anchor Bar */}
      <nav className="pd-toc" aria-label={locale === "zh" ? "页面章节导航" : "Page sections"}>
        <div className="container pd-container pd-toc-inner">
          <a href="#specs">{locale === "zh" ? "标称参数" : "Specs"}</a>
          <a href="#atlas">{locale === "zh" ? "结构与定位" : "Structure & position"}</a>
          {hasLabData && (
            <a href="#studies">
              {product.historicalMeasurements
                ? locale === "zh"
                  ? "实测与文献"
                  : "Lab & studies"
                : locale === "zh"
                  ? "文献参考"
                  : "Studies"}
            </a>
          )}
          <a href="#sources">{locale === "zh" ? "市场与来源" : "Markets & sources"}</a>
        </div>
      </nav>

      <div className="container pd-container">
        {/* Section 1: Nominal Tech Specs (Always First, Pure White, Apple Hairline Grid) */}
        <section id="specs" className="pd-section">
          <div className="pd-section-head">
            <h2>{locale === "zh" ? "标称参数与计量" : "Nominal specifications"}</h2>
            <span className="pd-tier-badge is-nominal">
              {locale === "zh" ? "本品标称 / 换算" : "This SKU · nominal"}
            </span>
          </div>

          <div className="pd-spec-groups">
            {specGroups.map((group) => (
              <div className="pd-spec-group" key={group.title}>
                <h3>{group.title}</h3>
                <dl className="pd-spec-grid">
                  {group.rows.map((row) => (
                    <div
                      key={`${group.title}-${row.label}`}
                      className={`pd-spec-row${row.mono ? " is-span-2" : ""}`}
                    >
                      <dt>{row.label}</dt>
                      <dd className={row.mono ? "pd-mono tabular" : "tabular"}>{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>

          <MassDoseAccountingBar product={product} locale={locale} />

          {(nicotine?.brandScale || calculation) && (
            <div className="pd-footnotes">
              {nicotine?.brandScale && (
                <p>
                  {tr(
                    locale,
                    "Visual scales (dots/stars/bars) reflect this brand's internal nomenclature only and are not comparable across brands.",
                  )}
                </p>
              )}
              {calculation && <p>{calculation}</p>}
            </div>
          )}
        </section>

        {/* Section 2: Equal-Height Engineering Visuals & Catalog Context */}
        <section id="atlas" className="pd-section">
          <div className="pd-section-head">
            <h2>{locale === "zh" ? "结构与品类定位" : "Structure & category position"}</h2>
            <span className="pd-tier-badge is-derived">
              {locale === "zh" ? "形态示意 / 库内统计" : "Schematic / catalog stats"}
            </span>
          </div>

          <div className="pd-pair-grid">
            <PhysicalFormSchematic product={product} locale={locale} />
            <SpecPercentileRadar product={product} locale={locale} />
          </div>

          <SeriesLadderAndFlavorMap
            product={product}
            brandSlug={brand?.slug}
            brandName={brand?.name}
            locale={locale}
          />

          <InteractivePhExplorer locale={locale} />
        </section>

        {/* Section 3: Strictly Provenance-Separated Laboratory & Literature Data */}
        {hasLabData && (
          <section id="studies" className="pd-section">
            <div className="pd-section-head">
              <h2>
                {product.historicalMeasurements
                  ? locale === "zh"
                    ? "实验室实测与同行评审文献"
                    : "Measured lab data & peer-reviewed studies"
                  : locale === "zh"
                    ? "同行评审文献参考"
                    : "Peer-reviewed literature reference"}
              </h2>
            </div>

            <div className="pd-studies-stack">
              {/* Tier 1: Exact SKU Measured Data */}
              {product.historicalMeasurements && (
                <article className="pd-evidence-panel is-exact-sku">
                  <div className="pd-evidence-head">
                    <div className="pd-evidence-title">
                      <span className="pd-tier-badge is-exact">
                        {locale === "zh" ? "本品实测" : "Measured on this SKU"}
                      </span>
                      <h3>{tr(locale, "Historical laboratory measurements")}</h3>
                    </div>
                    {product.historicalMeasurements.source?.sourceUrl && (
                      <a
                        href={product.historicalMeasurements.source.sourceUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="pd-cite-link"
                      >
                        Lawler et al. (2013) <ArrowUpRight size={12} aria-hidden="true" />
                      </a>
                    )}
                  </div>

                  <p className="pd-subject-line">
                    {locale === "zh"
                      ? `受测对象即当前记录：${product.productName}（历史采样，不代表现售批次）`
                      : `Measured on exact record: ${product.productName} (historical lot)`}
                  </p>

                  <dl className="pd-sample-metrics tabular">
                    <div>
                      <dt>{tr(locale, "Sample period")}</dt>
                      <dd>{product.historicalMeasurements.samplePeriod[locale]}</dd>
                    </div>
                    <div>
                      <dt>{locale === "zh" ? "湿重尼古丁" : "Nicotine (wet)"}</dt>
                      <dd>{product.historicalMeasurements.nicotineMgPerGWet} mg/g</dd>
                    </div>
                    <div>
                      <dt>{tr(locale, "Measured pH")}</dt>
                      <dd>{product.historicalMeasurements.ph}</dd>
                    </div>
                    <div>
                      <dt>{tr(locale, "Measured moisture")}</dt>
                      <dd>{product.historicalMeasurements.moisturePercent}%</dd>
                    </div>
                  </dl>

                  <p className="pd-caption-line">{product.historicalMeasurements.notes[locale]}</p>
                </article>
              )}

              {/* Tier 2: Brand-Level Literature Benchmark (explicitly NOT this SKU unless noted) */}
              {matchedBenchmark && (
                <article className="pd-evidence-panel is-reference">
                  <div className="pd-evidence-head">
                    <div className="pd-evidence-title">
                      <span className="pd-tier-badge is-ref">
                        {locale === "zh" ? "非本品 · 文献参考" : "Not this SKU · study ref"}
                      </span>
                      <h3>
                        {locale === "zh"
                          ? "同品牌体外溶出与理化研究"
                          : "Same-brand dissolution & chemistry benchmark"}
                      </h3>
                    </div>
                    <a
                      href={DISSOLUTION_STUDY.url}
                      target="_blank"
                      rel="noreferrer"
                      className="pd-cite-link"
                    >
                      PMC12864968 <ArrowUpRight size={12} aria-hidden="true" />
                    </a>
                  </div>

                  {/* Unmissable Subject vs Current SKU Strip */}
                  <div className="pd-subject-compare">
                    <div>
                      <span>{locale === "zh" ? "当前查看" : "Viewing"}</span>
                      <strong>{product.productName}</strong>
                    </div>
                    <div className="is-tested">
                      <span>{locale === "zh" ? "论文受测样本" : "Study tested sample"}</span>
                      <strong>{matchedBenchmark.testedProduct}</strong>
                    </div>
                    <p>
                      {matchRelation === "same-flavor-strength"
                        ? locale === "zh"
                          ? "口味与标称强度相近，但属论文独立采购批次，数值仅作参考。"
                          : "Matches flavor & strength, but tested from a separate study lot."
                        : locale === "zh"
                          ? "同品牌其他口味或强度规格，不可直接等同于当前产品实测值。"
                          : "Different flavor/strength under same brand — do not treat as this SKU's measurement."}
                    </p>
                  </div>

                  {/* Single matched sample headline readout — isolated from other brands */}
                  <dl className="pd-sample-metrics is-6 tabular">
                    <div>
                      <dt>{locale === "zh" ? "标称 / 实测" : "Label / meas."}</dt>
                      <dd>
                        {matchedBenchmark.labelledMg} / {matchedBenchmark.measuredMg} mg
                      </dd>
                    </div>
                    <div>
                      <dt>{locale === "zh" ? "60 min 释放" : "60 min rel."}</dt>
                      <dd>
                        {matchedBenchmark.released60Pct} ± {matchedBenchmark.released60Sd}%
                      </dd>
                    </div>
                    <div>
                      <dt>k (min⁻¹)</dt>
                      <dd>{matchedBenchmark.kMinInv.toFixed(3)}</dd>
                    </div>
                    <div>
                      <dt>{locale === "zh" ? "水提液 pH" : "Extract pH"}</dt>
                      <dd>{matchedBenchmark.pH.toFixed(2)}</dd>
                    </div>
                    <div>
                      <dt>{locale === "zh" ? "水分 MC" : "Moisture"}</dt>
                      <dd>{matchedBenchmark.moisturePct.toFixed(1)}%</dd>
                    </div>
                    <div>
                      <dt>{locale === "zh" ? "孔隙率" : "Porosity"}</dt>
                      <dd>{matchedBenchmark.porosityPct.toFixed(1)}%</dd>
                    </div>
                  </dl>

                  {/* Clearly separated peer-comparison sub-area */}
                  <div className="pd-peer-subarea">
                    <div className="pd-peer-head">
                      <strong>
                        {locale === "zh"
                          ? "跨品牌文献对照（PMC12864968 · 全部 7 款受测样本，含库外品牌 Volt / Dryft）"
                          : "Cross-brand literature context (PMC12864968 · all 7 samples, incl. out-of-catalog Volt / Dryft)"}
                      </strong>
                    </div>

                    <div className="pd-pair-grid">
                      <DissolutionKineticsChart matched={matchedBenchmark} locale={locale} />
                      <PhFreeBaseCurveChart matched={matchedBenchmark} locale={locale} />
                    </div>

                    <PhysChemReferenceTable matched={matchedBenchmark} locale={locale} />
                  </div>
                </article>
              )}

              {/* Tier 3: ZYN-only sensory/WS-3 literature panel */}
              {hasSensoryMatch && sensoryRelation && (
                <article className="pd-evidence-panel is-reference">
                  <div className="pd-evidence-head">
                    <div className="pd-evidence-title">
                      <span className="pd-tier-badge is-ref">
                        {locale === "zh" ? "非本品 · ZYN 专项研究" : "Not this SKU · ZYN study"}
                      </span>
                      <h3>
                        {locale === "zh"
                          ? "年轻成人感官评价与凉感剂检测"
                          : "Sensory rating & WS-3 study"}
                      </h3>
                    </div>
                  </div>
                  <SensoryEvaluationChart relation={sensoryRelation} locale={locale} />
                </article>
              )}
            </div>
          </section>
        )}

        {/* Section 4: Market Listings & Numbered References */}
        <section id="sources" className="pd-section pd-section-last">
          <div className="pd-section-head">
            <h2>{locale === "zh" ? "市场状态与参考来源" : "Markets & references"}</h2>
          </div>

          <div className="pd-sources-grid">
            <div>
              <h3 className="pd-col-title">
                {locale === "zh" ? "已确认市场状态" : "Confirmed market listings"}
              </h3>
              {product.markets.length === 0 ? (
                <p className="pd-muted-line">{tr(locale, "No confirmed market listing")}</p>
              ) : (
                <ul className="pd-market-rows">
                  {product.markets.map((marketId) => {
                    const market = markets.find((item) => item.slug === marketId);
                    const listing = getMarketListing(product, marketId);
                    const status = getMarketListingStatus(product, marketId);
                    return (
                      <li key={marketId}>
                        <div className="pd-market-main">
                          <strong>{market?.name[locale] ?? marketId}</strong>
                          <span className={`pd-status-text is-${status}`}>
                            {marketListingLabel(locale, status)}
                          </span>
                        </div>
                        {(listing?.officialProductSource?.sourceUrl ||
                          listing?.regulatorySource?.sourceUrl) && (
                          <div className="pd-market-links">
                            {listing?.officialProductSource?.sourceUrl && (
                              <a
                                href={listing.officialProductSource.sourceUrl}
                                target="_blank"
                                rel="noreferrer"
                              >
                                {tr(locale, "Official product source")}
                                <ArrowUpRight size={12} aria-hidden="true" />
                              </a>
                            )}
                            {listing?.regulatorySource?.sourceUrl && (
                              <a
                                href={listing.regulatorySource.sourceUrl}
                                target="_blank"
                                rel="noreferrer"
                              >
                                {tr(locale, "Government / regulator source")}
                                <ArrowUpRight size={12} aria-hidden="true" />
                              </a>
                            )}
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              )}

              {(product.recordContext?.[locale] ||
                product.researchNotes?.[locale] ||
                listingNotes.length > 0) && (
                <div className="pd-footnotes">
                  {product.recordContext?.[locale] && <p>{product.recordContext[locale]}</p>}
                  {product.researchNotes?.[locale] && <p>{product.researchNotes[locale]}</p>}
                  {listingNotes.map((note, idx) => (
                    <p key={idx}>{note}</p>
                  ))}
                </div>
              )}

              {!hasLabData && (
                <p className="pd-lab-absence-note">
                  {locale === "zh"
                    ? "当前库内未收录本品或同品牌的同行评审实验室实测数据；本页不借用其他品牌实验曲线。"
                    : "No peer-reviewed lab measurements are linked to this SKU or brand; no external brand curves are substituted."}
                </p>
              )}
            </div>

            <div>
              <h3 className="pd-col-title">
                {locale === "zh" ? "产品与图片依据" : "Product & image sources"}
              </h3>
              <ol className="pd-ref-list">
                {deduplicatedRefs.map((src, idx) => (
                  <li key={src.sourceUrl ?? src.id}>
                    <span className="pd-ref-num tabular">[{idx + 1}]</span>
                    <div>
                      {src.sourceUrl ? (
                        <a href={src.sourceUrl} target="_blank" rel="noreferrer">
                          {src.sourceName}
                          {"\u2060"}
                          <ArrowUpRight size={11} aria-hidden="true" />
                        </a>
                      ) : (
                        <span>{src.sourceName}</span>
                      )}
                      <small>
                        {tr(locale, src.sourceType)} · {src.accessedAt}
                      </small>
                    </div>
                  </li>
                ))}
              </ol>

              {paperRefs.length > 0 && (
                <>
                  <h3 className="pd-col-title pd-col-title-spaced">
                    {locale === "zh" ? "引用同行评审文献" : "Cited peer-reviewed studies"}
                  </h3>
                  <ol className="pd-ref-list">
                    {paperRefs.map((ref, idx) => (
                      <li key={ref.url}>
                        <span className="pd-ref-num tabular">
                          [{deduplicatedRefs.length + idx + 1}]
                        </span>
                        <div>
                          <a href={ref.url} target="_blank" rel="noreferrer">
                            {ref.label}
                            {"\u2060"}
                            <ArrowUpRight size={11} aria-hidden="true" />
                          </a>
                        </div>
                      </li>
                    ))}
                  </ol>
                </>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
