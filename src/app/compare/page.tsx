"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { EmptyState } from "@/components/ui/empty-state";
import { CustomSelect } from "@/components/ui/custom-select";
import { ProductPicture } from "@/components/products/product-picture";
import { categories, resolveCategoryId } from "@/data/categories";
import { formats, resolveFormatId } from "@/data/formats";
import { brands, manufacturers, markets, products } from "@/data/products";
import { containsTobacco, nicotineStrengthLabel, specificationRows } from "@/lib/catalog";
import { tr } from "@/lib/i18n";
import { useLanguage } from "@/components/layout/language-provider";
import type { Product } from "@/types/catalog";
import { getMarketListingStatus, marketListingLabel } from "@/lib/market-listings";

const fields = [
  "Brand",
  "Brand country",
  "Manufacturer",
  "Parent company / group",
  "Product category",
  "Subcategory",
  "Product format",
  "Form shape",
  "Unitization",
  "Use mode",
  "Nicotine strength",
  "Nicotine per unit",
  "Nicotine per gram",
  "Total nicotine per pack",
  "Nicotine form",
  "Brand strength scale",
  "Contains tobacco",
  "Nicotine source",
  "Flavor",
  "Flavor category",
  "Cooling",
  "Sweetness",
  "Unit weight",
  "Country of origin",
  "Markets",
  "Market listing status",
  "Delivery route",
  "Product lifecycle",
  "Historical sample period",
  "Historical nicotine · mg/g wet",
  "Historical measured pH",
  "Historical moisture · %",
];

const OMITTED_VALUES = new Set([
  "Not documented in reviewed sources",
  "No standardized sweetness rating documented",
  "Flavor designation recorded above; no additional sensory assessment documented",
  "No standardized sensory rating documented",
]);

function cleanText(value: string | undefined, locale: "en" | "zh"): string | undefined {
  if (!value || OMITTED_VALUES.has(value)) return undefined;
  return tr(locale, value);
}

function productValue(product: Product, field: string, locale: "en" | "zh"): string {
  const category = categories.find((item) => item.id === resolveCategoryId(product.categoryId));
  const format = formats.find((item) => item.id === resolveFormatId(product.formatId));
  const brand = brands.find((item) => item.id === product.brandId);
  const mfrName = manufacturers.find((item) => item.id === product.manufacturerId)?.name;

  const values: Record<string, string | undefined> = {
    Brand: brand?.name,
    "Brand country": cleanText(brand?.brandCountry, locale),
    Manufacturer: cleanText(mfrName, locale),
    "Parent company / group": cleanText(product.parentCompany, locale),
    "Product category": category?.name[locale],
    Subcategory: cleanText(product.subcategory, locale),
    "Product format": format?.name[locale],
    "Form shape": cleanText(product.physicalFormDetails?.shape, locale),
    Unitization: cleanText(product.physicalFormDetails?.unitization, locale),
    "Use mode": cleanText(product.physicalFormDetails?.useMode, locale),
    "Nicotine strength": nicotineStrengthLabel(product, locale),
    "Nicotine per unit":
      product.nicotine?.nicotinePerUnit === undefined
        ? product.physicalFormDetails?.unitization === "loose"
          ? tr(locale, "Not applicable (loose)")
          : undefined
        : `${product.nicotine.nicotinePerUnit} mg`,
    "Nicotine per gram":
      product.nicotine?.nicotinePerGram === undefined
        ? undefined
        : `${product.nicotine.nicotinePerGram} mg/g`,
    "Total nicotine per pack":
      product.nicotine?.totalNicotine === undefined
        ? undefined
        : `${product.nicotine.totalNicotine} mg`,
    "Nicotine form": cleanText(product.nicotine?.nicotineForm, locale),
    "Brand strength scale": product.nicotine?.brandScale ? tr(locale, product.nicotine.brandScale) : undefined,
    "Contains tobacco":
      containsTobacco(product) === undefined
        ? undefined
        : tr(locale, containsTobacco(product) ? "Yes" : "No"),
    "Nicotine source":
      product.nicotine?.nicotineSource && product.nicotine.nicotineSource !== "unknown"
        ? tr(locale, product.nicotine.nicotineSource.replaceAll("-", " "))
        : undefined,
    Flavor: cleanText(product.flavor?.name, locale),
    "Flavor category": cleanText(product.flavor?.category, locale),
    Cooling:
      product.flavor?.cooling === undefined
        ? undefined
        : tr(locale, product.flavor.cooling ? "Yes" : "No"),
    Sweetness: cleanText(product.flavor?.sweetness, locale),
    "Unit weight":
      product.specifications.unitWeightMg === undefined
        ? undefined
        : `${product.specifications.unitWeightMg} mg`,
    "Country of origin": cleanText(product.countryOfOrigin, locale),
    Markets:
      product.markets
        .map((slug) => markets.find((market) => market.slug === slug)?.name[locale] ?? slug)
        .join(", ") || undefined,
    "Market listing status":
      product.markets
        .map(
          (slug) =>
            `${markets.find((market) => market.slug === slug)?.name[locale] ?? slug} · ${marketListingLabel(locale, getMarketListingStatus(product, slug))}`,
        )
        .join("; ") || undefined,
    "Delivery route": product.deliveryRoute
      ?.map((route) => tr(locale, route.replaceAll("-", " ")))
      .join(", "),
    "Product lifecycle": product.status !== "unknown" ? tr(locale, product.status) : undefined,
    "Historical sample period": product.historicalMeasurements?.samplePeriod[locale],
    "Historical nicotine · mg/g wet": product.historicalMeasurements
      ? `${product.historicalMeasurements.nicotineMgPerGWet} mg/g`
      : undefined,
    "Historical measured pH": product.historicalMeasurements
      ? String(product.historicalMeasurements.ph)
      : undefined,
    "Historical moisture · %": product.historicalMeasurements
      ? `${product.historicalMeasurements.moisturePercent} %`
      : undefined,
  };

  return values[field] || "—";
}

export default function ComparePage() {
  const { locale } = useLanguage();
  const [selectedIds, setSelectedIds] = useState(["", "", "", ""]);
  const selectedProducts = selectedIds.map((id) => products.find((product) => product.id === id));
  const selectedRecords = selectedProducts.filter(
    (product): product is Product => product !== undefined,
  );
  const chooseProduct = (slot: number, id: string) =>
    setSelectedIds((current) => current.map((selected, index) => (index === slot ? id : selected)));
  const sortedProducts = [...products].sort((a, b) => a.productName.localeCompare(b.productName));

  return (
    <div className="container page-shell">
      <Breadcrumb items={[{ label: "Products", href: "/products" }, { label: "Compare" }]} />

      <div className="page-heading">
        <h1 id="compare-heading">{tr(locale, "Product comparison")}</h1>
        <p>{tr(locale, "Select up to four products to compare specifications side by side.")}</p>
      </div>

      <div className="compare-selectors">
        {selectedIds.map((selectedId, index) => {
          const opts = [
            { value: "", label: tr(locale, "Select a product") },
            ...sortedProducts
              .filter((product) => product.id === selectedId || !selectedIds.includes(product.id))
              .map((product) => ({
                value: product.id,
                label: product.productName,
                meta: brands.find((brand) => brand.id === product.brandId)?.name,
              })),
          ];
          return (
            <div className="compare-select" key={index}>
              <span>
                {tr(locale, "Product slot")} {index + 1}
              </span>
              <CustomSelect
                ariaLabel={`${tr(locale, "Select a product")} ${index + 1}`}
                value={selectedId}
                onChange={(val) => chooseProduct(index, val)}
                options={opts}
                placeholder={tr(locale, "Select a product")}
              />
            </div>
          );
        })}
      </div>

      {selectedRecords.length ? (
        <>
          <div
            className="compare-table-wrap"
            tabIndex={0}
            role="region"
            aria-labelledby="compare-heading"
          >
            <table className="compare-table">
              <thead>
                <tr>
                  <th scope="col">{tr(locale, "Attribute")}</th>
                  {selectedProducts.map((product, index) => (
                    <th scope="col" key={index}>
                      <div className="compare-slot">
                        {product && (
                          <div className="compare-slot-thumb">
                            <ProductPicture product={product} />
                          </div>
                        )}
                        <strong>{product?.productName ?? tr(locale, "No product selected")}</strong>
                        {product && (
                          <small>
                            {brands.find((brand) => brand.id === product.brandId)?.name}
                          </small>
                        )}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {fields.map((field) => (
                  <tr key={field}>
                    <th scope="row">{tr(locale, field)}</th>
                    {selectedProducts.map((product, index) => (
                      <td key={index}>{product ? productValue(product, field, locale) : "—"}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="compare-specifications">
            <h2>{tr(locale, "Format-specific specifications")}</h2>
            <div className="compare-spec-grid">
              {selectedProducts.map((product) => {
                if (!product) return null;
                const rows = specificationRows(product.specifications, locale);
                return (
                  <section className="content-panel" key={product.id}>
                    <div className="panel-title-row">
                      <h3>{product.productName}</h3>
                      <Link className="text-link" href={`/products/${product.slug}`}>
                        {tr(locale, "View record")} <ArrowUpRight size={14} aria-hidden="true" />
                      </Link>
                    </div>
                    {rows.length ? (
                      <div className="spec-table">
                        {rows.map((row) => (
                          <div className="spec-row" key={row.label}>
                            <span>{row.label}</span>
                            <strong>{row.value}</strong>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="muted-copy">—</p>
                    )}
                  </section>
                );
              })}
            </div>
          </div>
        </>
      ) : (
        <div className="section-spacer">
          <EmptyState
            title="Select products above to compare attributes and specifications."
            description=""
            action={{ label: "Browse catalog", href: "/products" }}
          />
        </div>
      )}
    </div>
  );
}
