"use client";

import Link from "next/link";
import type { Product } from "@/types/catalog";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { SpecificationTable } from "@/components/products/specification-table";
import { ProductSources } from "@/components/products/product-sources";
import { ProductMarketStatusDetails } from "@/components/products/market-status";
import { categories, resolveCategoryId } from "@/data/categories";
import { formats, resolveFormatId } from "@/data/formats";
import { brands, manufacturers, products } from "@/data/products";
import { useLanguage } from "@/components/layout/language-provider";
import { tr, type Locale } from "@/lib/i18n";
import { containsTobacco, nicotineStrengthLabel, specificationRows } from "@/lib/catalog";
import { ProductPicture } from "@/components/products/product-picture";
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

function InfoSection({
  title,
  rows,
  locale,
  footnote,
}: {
  title: string;
  rows: [string, Value][];
  locale: Locale;
  footnote?: string;
}) {
  const visible = presentRows(rows, locale);
  if (!visible.length) return null;

  return (
    <section className="content-panel">
      <h2>{tr(locale, title)}</h2>
      <div className="spec-table">
        {visible.map((row) => (
          <div className="spec-row" key={row.label}>
            <span>{row.label}</span>
            <strong>{row.value}</strong>
          </div>
        ))}
      </div>
      {footnote && <p className="detail-note">{footnote}</p>}
    </section>
  );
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
  const lifecycleValue =
    product.status !== "unknown" ? product.status : undefined;
  const tobaccoValue = containsTobacco(product);
  const nicotineSourceValue =
    nicotine?.nicotineSource && nicotine.nicotineSource !== "unknown"
      ? nicotine.nicotineSource.replaceAll("-", " ")
      : undefined;

  const listingNotes = (product.marketListings ?? [])
    .map((listing) => marketListingNotes(locale, listing))
    .filter((note): note is string => Boolean(note));

  const hasResearchNotes = Boolean(
    product.researchNotes?.[locale] ||
      calculation ||
      product.recordContext?.[locale] ||
      product.historicalNames?.length ||
      listingNotes.length,
  );

  return (
    <div className="container page-shell">
      <Breadcrumb
        items={[
          { label: "Brands", href: "/brands" },
          ...(brand ? [{ label: brand.name, href: `/brands/${brand.slug}` }] : []),
          { label: product.productName },
        ]}
      />

      <div className="record-head">
        <div className="record-image">
          <ProductPicture key={product.id} product={product} />
          {hasVariantImage(product) && product.imageCaption?.[locale] && (
            <p className="photo-caption">{product.imageCaption[locale]}</p>
          )}
        </div>

        <div className="record-summary">
          {brand && (
            <p className="record-brand">
              <Link href={`/brands/${brand.slug}`}>{brand.name}</Link>
              {product.series ? ` · ${product.series}` : ""}
            </p>
          )}
          <h1>{product.productName}</h1>
          {(product.localizedShortDescription?.[locale] ?? product.shortDescription) && (
            <p className="record-description">
              {product.localizedShortDescription?.[locale] ?? product.shortDescription}
            </p>
          )}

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
            {product.recordKind === "historical" && (
              <span className="chip-link chip-historical">{tr(locale, "Historical record")}</span>
            )}
            {lifecycleValue && (
              <span className="chip-link">{tr(locale, lifecycleValue)}</span>
            )}
            {product.verificationStatus === "pending" && (
              <span className="chip-link chip-pending">{tr(locale, "Pending verification")}</span>
            )}
          </div>
        </div>
      </div>

      {family && family.variants.length > 1 && (
        <section className="detail-variant-selector">
          <p>{tr(locale, "Other specifications in this family")}</p>
          <div className="family-variants">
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
        </section>
      )}

      <div className="detail-main">
        <InfoSection
          title="Basic information"
          locale={locale}
          rows={[
            ["Brand", brand?.name],
            ["Brand country", brand?.brandCountry],
            ["Series", product.series],
            ["Manufacturer", manufacturer?.name ?? product.manufacturerId],
            [product.brandId === "huabao" ? "Parent company / group" : "Parent company", product.parentCompany],
            ["Country of origin", product.countryOfOrigin],
            ["Manufacturing location basis", product.countryOfOriginBasis?.[locale]],
            ["Product lifecycle", lifecycleValue],
          ]}
        />

        <InfoSection
          title="Classification & delivery"
          locale={locale}
          rows={[
            ["Product category", category?.name[locale]],
            ["Subcategory", product.subcategory],
            ["Product format", format?.name[locale]],
            ["Form shape", product.physicalFormDetails?.shape],
            ["Unitization", product.physicalFormDetails?.unitization],
            ["Use mode", product.physicalFormDetails?.useMode],
            ["Commercial presentation", product.physicalFormDetails?.commercialPresentation],
            [
              "Delivery route",
              product.deliveryRoute?.map((route) => tr(locale, route.replaceAll("-", " "))).join(", "),
            ],
            ["Contains tobacco", tobaccoValue],
            ["Nicotine source", nicotineSourceValue],
            [
              "Product technology",
              product.productTechnology?.map((value) => tr(locale, value)).join(", "),
            ],
          ]}
        />

        <InfoSection
          title="Nicotine"
          locale={locale}
          rows={[
            ["Strength", nicotineStrengthLabel(product, locale)],
            [
              "Strength (mg)",
              nicotine?.nicotineStrengthMg === undefined
                ? undefined
                : `${nicotine.nicotineStrengthMg} mg`,
            ],
            [
              "Nicotine per unit",
              nicotine?.nicotinePerUnit === undefined
                ? undefined
                : `${nicotine.nicotinePerUnit} mg`,
            ],
            [
              "Nicotine per gram",
              nicotine?.nicotinePerGram === undefined
                ? undefined
                : `${nicotine.nicotinePerGram} mg/g`,
            ],
            [
              "Total nicotine per pack",
              nicotine?.totalNicotine === undefined ? undefined : `${nicotine.totalNicotine} mg`,
            ],
            ["Nicotine form", nicotine?.nicotineForm],
            ["Brand strength scale", nicotine?.brandScale],
            [
              "Strength label",
              nicotine?.nicotineStrengthMg === undefined ? nicotine?.strengthLabel : undefined,
            ],
          ]}
          footnote={
            nicotine?.brandScale
              ? tr(
                  locale,
                  "Visual scales (dots/stars/bars) reflect this brand's internal nomenclature only and are not comparable across brands.",
                )
              : undefined
          }
        />

        <InfoSection
          title="Flavor & sensory"
          locale={locale}
          rows={[
            ["Flavor", product.flavor?.name],
            ["Flavor category", product.flavor?.category],
            ["Cooling", product.flavor?.cooling],
            ["Sweetness", product.flavor?.sweetness],
            ["Sensory notes", product.flavor?.sensoryNotes],
          ]}
        />

        {specRows.length > 0 && (
          <section className="content-panel">
            <h2>{tr(locale, "Specifications")}</h2>
            <SpecificationTable specification={product.specifications} />
          </section>
        )}

        {product.historicalMeasurements && (
          <section className="content-panel">
            <h2>{tr(locale, "Historical laboratory measurements")}</h2>
            <div className="spec-table">
              {presentRows(
                [
                  ["Sample period", product.historicalMeasurements.samplePeriod[locale]],
                  [
                    "Nicotine per gram (wet weight)",
                    `${product.historicalMeasurements.nicotineMgPerGWet} mg/g`,
                  ],
                  ["Measured pH", product.historicalMeasurements.ph],
                  ["Measured moisture", `${product.historicalMeasurements.moisturePercent} %`],
                ],
                locale,
              ).map((row) => (
                <div className="spec-row" key={row.label}>
                  <span>{row.label}</span>
                  <strong>{row.value}</strong>
                </div>
              ))}
            </div>
            <p className="detail-note">{product.historicalMeasurements.notes[locale]}</p>
            <ProductSources sources={[product.historicalMeasurements.source]} />
          </section>
        )}

        <section className="content-panel">
          <h2>{tr(locale, "Market status")}</h2>
          <ProductMarketStatusDetails product={product} locale={locale} />
        </section>

        {linkedSources.length > 0 && (
          <section className="content-panel">
            <h2>{tr(locale, "Sources")}</h2>
            <ProductSources sources={linkedSources} />
          </section>
        )}

        {hasResearchNotes && (
          <details className="research-disclosure">
            <summary>{tr(locale, "Research notes")}</summary>
            <div className="research-disclosure-body">
              {product.recordContext?.[locale] && <p>{product.recordContext[locale]}</p>}
              {product.historicalNames?.length ? (
                <p>
                  <strong>{tr(locale, "Historical names")}</strong> ·{" "}
                  {product.historicalNames.join(" / ")}
                </p>
              ) : null}
              {calculation && (
                <p>
                  <strong>{tr(locale, "Calculation basis")}</strong> · {calculation}
                </p>
              )}
              {product.researchNotes?.[locale] && <p>{product.researchNotes[locale]}</p>}
              {listingNotes.map((note, index) => (
                <p key={index}>{note}</p>
              ))}
            </div>
          </details>
        )}
      </div>
    </div>
  );
}
