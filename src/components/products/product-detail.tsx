"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/types/catalog";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { ProductMarketStatusDetails } from "@/components/products/market-status";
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
import { brands, manufacturers, products } from "@/data/products";
import {
  COOLING_STUDY,
  DISSOLUTION_STUDY,
  hasSensoryStudyMatch,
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

  // Strict lab data isolation: ONLY surface experimental literature sections when THIS brand/SKU matches.
  const matchedBenchmark = matchDissolutionBenchmark(product);
  const hasSensoryMatch = hasSensoryStudyMatch(product);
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
      label: moistureVal
        ? locale === "zh"
          ? "湿度类型"
          : "Moisture"
        : locale === "zh"
          ? "物理形态"
          : "Format",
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
    <div className="container page-shell paper-monograph">
      <Breadcrumb
        items={[
          { label: "Brands", href: "/brands" },
          ...(brand ? [{ label: brand.name, href: `/brands/${brand.slug}` }] : []),
          { label: product.productName },
        ]}
      />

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

      {/* FIRST PRIORITY: Only render experimental literature section when THIS product/brand has published measurements */}
      {hasLabData && (
        <section className="paper-section">
          <div className="paper-section-head">
            <h2>{locale === "zh" ? "实测与同品牌文献数据" : "Measured & brand-level study data"}</h2>
            {matchedBenchmark && (
              <span className="paper-evidence-tag is-brand-match">
                {locale === "zh"
                  ? `受测样本：${matchedBenchmark.testedProduct}（需区分批次）`
                  : `Tested sample: ${matchedBenchmark.testedProduct}`}
              </span>
            )}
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

          {matchedBenchmark && (
            <>
              <div className="paper-charts-grid">
                <DissolutionKineticsChart matched={matchedBenchmark} locale={locale} />
                <PhFreeBaseCurveChart matched={matchedBenchmark} locale={locale} />
              </div>
              <PhysChemReferenceTable matched={matchedBenchmark} locale={locale} />
            </>
          )}

          {hasSensoryMatch && (
            <div className="paper-sensory-spacer">
              <SensoryEvaluationChart locale={locale} />
            </div>
          )}
        </section>
      )}

      {/* Bespoke Spec-Derived Engineering & Product Visual Atlas (ALL products, zero borrowed brand lab data) */}
      <section className="paper-section">
        <div className="paper-section-head">
          <h2>{locale === "zh" ? "规格图谱与结构示意" : "Engineering & spec atlas"}</h2>
        </div>

        <div className="atlas-grid-2">
          <PhysicalFormSchematic product={product} locale={locale} />
          <SpecPercentileRadar product={product} locale={locale} />
        </div>

        <div className="atlas-stack-spacer">
          <MassDoseAccountingBar product={product} locale={locale} />
        </div>

        <div className="atlas-stack-spacer">
          <SeriesLadderAndFlavorMap
            product={product}
            brandSlug={brand?.slug}
            brandName={brand?.name}
            locale={locale}
          />
        </div>

        <div className="atlas-stack-spacer">
          <InteractivePhExplorer locale={locale} />
        </div>
      </section>

      {/* Compact Two-Column Nominal Specification Matrix */}
      <section className="paper-section">
        <div className="paper-section-head">
          <h2>{locale === "zh" ? "标称参数明细" : "Specification matrix"}</h2>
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

      {/* Market Status & Numbered References */}
      <section className="paper-section">
        <div className="paper-section-head">
          <h2>{locale === "zh" ? "市场状态与参考文献" : "Market status & references"}</h2>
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
          {paperRefs.map((ref, idx) => (
            <li key={ref.url}>
              <span className="tabular">[{deduplicatedRefs.length + idx + 1}]</span>{" "}
              <a href={ref.url} target="_blank" rel="noreferrer">
                {ref.label} <ArrowUpRight size={11} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
