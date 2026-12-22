"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/types/catalog";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { ProductMarketStatusDetails } from "@/components/products/market-status";
import { ProductPicture } from "@/components/products/product-picture";
import {
  CatalogStrengthDistributionChart,
  DissolutionKineticsChart,
  PhFreeBaseCurveChart,
  PhysChemReferenceTable,
  SensoryEvaluationChart,
} from "@/components/products/product-research-charts";
import { categories, resolveCategoryId } from "@/data/categories";
import { formats, resolveFormatId } from "@/data/formats";
import { brands, manufacturers, products } from "@/data/products";
import {
  COOLING_STUDY,
  DISSOLUTION_STUDY,
  MALLOCK_STUDY,
  matchDissolutionBenchmark,
  PERMEATION_STUDY,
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
import { groupProductFamilies, productFamilyId, variantLabel } from "@/lib/product-families";
import { hasVariantImage } from "@/lib/product-image-policy";
import { marketListingNotes } from "@/lib/market-listings";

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

  const isPouchCategory = resolveCategoryId(product.categoryId) === "nicotine-pouches";
  const matchedBenchmark = matchDissolutionBenchmark(product);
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

  const kpiCards = [
    unitMg !== undefined
      ? { label: locale === "zh" ? "单份尼古丁" : "Dose / unit", value: `${unitMg} mg` }
      : {
          label: locale === "zh" ? "标称强度" : "Strength",
          value: nicotineStrengthLabel(product, locale) ?? "—",
        },
    {
      label: locale === "zh" ? "浓度密度" : "Density",
      value: nicotine?.nicotinePerGram !== undefined ? `${nicotine.nicotinePerGram} mg/g` : "—",
    },
    {
      label: locale === "zh" ? "单份质量" : "Unit mass",
      value: unitWeightMg !== undefined ? `${unitWeightMg} mg` : "—",
    },
    {
      label: locale === "zh" ? "包装份数" : "Pack count",
      value: packQty !== undefined ? String(packQty) : "—",
    },
    {
      label: locale === "zh" ? "整包总量" : "Pack total",
      value: nicotine?.totalNicotine !== undefined ? `${nicotine.totalNicotine} mg` : "—",
    },
    {
      label: moistureVal ? (locale === "zh" ? "湿度类型" : "Moisture") : locale === "zh" ? "物理形态" : "Format",
      value: moistureVal ? tr(locale, moistureVal) : (format?.name[locale] ?? "—"),
    },
  ];

  const matrixRows = presentRows(
    [
      ["Brand", brand?.name],
      ["Brand country", brand?.brandCountry],
      ["Series", product.series],
      ["Manufacturer", manufacturer?.name ?? product.manufacturerId],
      ["Parent company", product.parentCompany],
      ["Country of origin", product.countryOfOrigin],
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
      ["Brand strength scale", nicotine?.brandScale],
      [
        "Product technology",
        product.productTechnology?.map((value) => tr(locale, value)).join(", "),
      ],
      ["Flavor", product.flavor?.name],
      ["Flavor category", product.flavor?.category],
      ["Cooling", product.flavor?.cooling],
      ["Sweetness", product.flavor?.sweetness],
      ["Sensory notes", product.flavor?.sensoryNotes],
      ["Product lifecycle", lifecycleValue],
    ],
    locale,
  );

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

  return (
    <div className="container page-shell paper-monograph">
      <Breadcrumb
        items={[
          { label: "Brands", href: "/brands" },
          ...(brand ? [{ label: brand.name, href: `/brands/${brand.slug}` }] : []),
          { label: product.productName },
        ]}
      />

      {/* Monograph Header + Quantitative Strip */}
      <header className="paper-header">
        <div className="paper-header-media">
          <ProductPicture key={product.id} product={product} />
          {hasVariantImage(product) && product.imageCaption?.[locale] && (
            <p className="photo-caption">{product.imageCaption[locale]}</p>
          )}
        </div>

        <div className="paper-header-body">
          <div className="paper-id-line">
            {brand && <Link href={`/brands/${brand.slug}`}>{brand.name}</Link>}
            {product.series ? ` · ${product.series}` : ""}
            <span className="paper-record-code tabular">ID: {product.id}</span>
          </div>

          <h1>{product.productName}</h1>

          <div className="chip-list">
            {category && (
              <Link href={`/categories/${category.slug}`} className="chip-link">
                {category.name[locale]}
              </Link>
            )}
            {format && (
              <Link href={`/formats/${format.slug}`} className="chip-link">
                {format.name[locale]}
              </Link>
            )}
            {lifecycleValue && <span className="chip-link">{tr(locale, lifecycleValue)}</span>}
            {product.verificationStatus === "pending" && (
              <span className="chip-link chip-pending">{tr(locale, "Pending verification")}</span>
            )}
          </div>

          <dl className="paper-kpi-grid">
            {kpiCards.map((kpi) => (
              <div key={kpi.label}>
                <dt>{kpi.label}</dt>
                <dd className="tabular">{kpi.value}</dd>
              </div>
            ))}
          </dl>

          {family && family.variants.length > 1 && (
            <div className="paper-family-switch">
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
          )}
        </div>
      </header>

      {/* Section 1: Compact Specification Matrix (Table 1) */}
      <section className="paper-section">
        <div className="paper-section-head">
          <h2>
            <span className="paper-sec-num tabular">1</span>
            {locale === "zh" ? "产品标称参数" : "Nominal specifications"}
          </h2>
          <span className="paper-sec-meta">
            {locale === "zh" ? "表 1 · 规格与归属" : "Table 1 · Identity & specs"}
          </span>
        </div>

        <div className="paper-two-col-table">
          {matrixRows.map((row) => (
            <div className="paper-kv" key={row.label}>
              <span>{row.label}</span>
              <strong>{row.value}</strong>
            </div>
          ))}
          {specRows.map((row) => (
            <div className="paper-kv" key={`spec-${row.label}`}>
              <span>{row.label}</span>
              <strong className="tabular">{row.value}</strong>
            </div>
          ))}
        </div>

        {(nicotine?.brandScale || calculation) && (
          <div className="paper-table-footnotes">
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

      {/* Section 2: Catalog Distribution (Fig. 1) */}
      <section className="paper-section">
        <div className="paper-section-head">
          <h2>
            <span className="paper-sec-num tabular">2</span>
            {locale === "zh" ? "库内同类定量分布" : "Catalog dose distribution"}
          </h2>
        </div>
        <CatalogStrengthDistributionChart product={product} locale={locale} />
      </section>

      {/* Section 3: Historical Lab Data (if SKU-specific) + Peer-Reviewed Literature Evidence */}
      <section className="paper-section">
        <div className="paper-section-head">
          <h2>
            <span className="paper-sec-num tabular">3</span>
            {locale === "zh" ? "实验测试与文献基准" : "Experimental & literature data"}
          </h2>
          <span className={`paper-evidence-tag${matchedBenchmark ? " is-brand-match" : ""}`}>
            {matchedBenchmark
              ? locale === "zh"
                ? `含同品牌文献实测（${matchedBenchmark.testedProduct}，需区分批次）`
                : `Includes brand-level study data (${matchedBenchmark.testedProduct})`
              : locale === "zh"
                ? "本单品暂无公开实验室报告 · 下方为行业文献基准"
                : "No SKU-specific lab report · showing peer-reviewed baselines"}
          </span>
        </div>

        {product.historicalMeasurements && (
          <div className="paper-sku-lab-box">
            <strong>{tr(locale, "Historical laboratory measurements")}</strong>
            <dl className="paper-kpi-grid is-compact">
              <div>
                <dt>{tr(locale, "Sample period")}</dt>
                <dd>{product.historicalMeasurements.samplePeriod[locale]}</dd>
              </div>
              <div>
                <dt>{locale === "zh" ? "湿重尼古丁" : "Nicotine (wet)"}</dt>
                <dd className="tabular">{product.historicalMeasurements.nicotineMgPerGWet} mg/g</dd>
              </div>
              <div>
                <dt>{tr(locale, "Measured pH")}</dt>
                <dd className="tabular">{product.historicalMeasurements.ph}</dd>
              </div>
              <div>
                <dt>{tr(locale, "Measured moisture")}</dt>
                <dd className="tabular">{product.historicalMeasurements.moisturePercent}%</dd>
              </div>
            </dl>
            <p className="paper-caption-muted">{product.historicalMeasurements.notes[locale]}</p>
          </div>
        )}

        {(isPouchCategory || matchedBenchmark) ? (
          <>
            <div className="paper-charts-grid">
              <DissolutionKineticsChart matched={matchedBenchmark} locale={locale} />
              <PhFreeBaseCurveChart matched={matchedBenchmark} locale={locale} />
            </div>

            <PhysChemReferenceTable matched={matchedBenchmark} locale={locale} />

            <div className="paper-sensory-spacer">
              <SensoryEvaluationChart locale={locale} />
            </div>
          </>
        ) : (
          <div className="paper-charts-grid">
            <PhFreeBaseCurveChart locale={locale} />
            <div className="paper-figure paper-empty-lab">
              <strong>
                {locale === "zh"
                  ? "非袋装形态文献数据待补"
                  : "Non-pouch lab kinetics pending"}
              </strong>
              <p>
                {locale === "zh"
                  ? "当前开放获取的体外溶出曲线（PMC12864968）集中于尼古丁袋。含片、口香糖、口溶珠与口含膜的定量溶出与感官数据将在后续收录真实同行评审文献后接入。"
                  : "Open-access dissolution curves (PMC12864968) currently cover nicotine pouches. Verified peer-reviewed kinetics for lozenges, gum, pearls, and films will be integrated as sourced."}
              </p>
            </div>
          </div>
        )}

        <div className="paper-study-strip">
          <div className="tabular">
            <strong>{locale === "zh" ? "BfR 独立样本概览" : "BfR independent survey"}</strong>{" "}
            n = {MALLOCK_STUDY.sampleSize} ({MALLOCK_STUDY.manufacturers} mfrs) ·{" "}
            {MALLOCK_STUDY.nicotineMinMg}–{MALLOCK_STUDY.nicotineMaxMg} mg/pouch · pH {MALLOCK_STUDY.medianPh} ·{" "}
            Free-base {MALLOCK_STUDY.medianFreeBasePct}% · TSNAs {MALLOCK_STUDY.tsnaDetectedCount}/{MALLOCK_STUDY.sampleSize} (max {MALLOCK_STUDY.maxNnnNgPerPouch} ng NNN)
          </div>
          <a href={MALLOCK_STUDY.url} target="_blank" rel="noreferrer" className="paper-cite-link">
            PMID {MALLOCK_STUDY.pmid} <ArrowUpRight size={12} aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* Section 4: Market Status & Numbered References */}
      <section className="paper-section">
        <div className="paper-section-head">
          <h2>
            <span className="paper-sec-num tabular">4</span>
            {locale === "zh" ? "市场状态与参考文献" : "Market status & references"}
          </h2>
        </div>

        <ProductMarketStatusDetails product={product} locale={locale} />

        {(product.recordContext?.[locale] ||
          product.researchNotes?.[locale] ||
          listingNotes.length > 0) && (
          <div className="paper-table-footnotes">
            {product.recordContext?.[locale] && <p>{product.recordContext[locale]}</p>}
            {product.researchNotes?.[locale] && <p>{product.researchNotes[locale]}</p>}
            {listingNotes.map((note, idx) => (
              <p key={idx}>{note}</p>
            ))}
          </div>
        )}

        <ol className="paper-ref-list">
          {deduplicatedRefs.map((src, idx) => (
            <li key={src.sourceUrl ?? src.id}>
              <span className="tabular">[{idx + 1}]</span>{" "}
              {src.sourceUrl ? (
                <a href={src.sourceUrl} target="_blank" rel="noreferrer">
                  {src.sourceName} <ArrowUpRight size={11} aria-hidden="true" />
                </a>
              ) : (
                <span>{src.sourceName}</span>
              )}{" "}
              <small>
                ({src.sourceType}, {src.accessedAt})
              </small>
            </li>
          ))}
          <li>
            <span className="tabular">[{deduplicatedRefs.length + 1}]</span>{" "}
            <a href={DISSOLUTION_STUDY.url} target="_blank" rel="noreferrer">
              {DISSOLUTION_STUDY.citation} <ArrowUpRight size={11} aria-hidden="true" />
            </a>
          </li>
          <li>
            <span className="tabular">[{deduplicatedRefs.length + 2}]</span>{" "}
            <a href={PERMEATION_STUDY.url} target="_blank" rel="noreferrer">
              {PERMEATION_STUDY.citation} <ArrowUpRight size={11} aria-hidden="true" />
            </a>
          </li>
          <li>
            <span className="tabular">[{deduplicatedRefs.length + 3}]</span>{" "}
            <a href={MALLOCK_STUDY.url} target="_blank" rel="noreferrer">
              {MALLOCK_STUDY.citation} <ArrowUpRight size={11} aria-hidden="true" />
            </a>
          </li>
          <li>
            <span className="tabular">[{deduplicatedRefs.length + 4}]</span>{" "}
            <a href={SENSORY_STUDY.url} target="_blank" rel="noreferrer">
              {SENSORY_STUDY.citation} <ArrowUpRight size={11} aria-hidden="true" />
            </a>
          </li>
          <li>
            <span className="tabular">[{deduplicatedRefs.length + 5}]</span>{" "}
            <a href={COOLING_STUDY.url} target="_blank" rel="noreferrer">
              {COOLING_STUDY.citation} <ArrowUpRight size={11} aria-hidden="true" />
            </a>
          </li>
        </ol>
      </section>
    </div>
  );
}
