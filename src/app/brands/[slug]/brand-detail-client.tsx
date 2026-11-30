"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRightLeft, ArrowUpRight } from "lucide-react";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { EmptyState } from "@/components/ui/empty-state";
import { ProductFamilyCard } from "@/components/products/product-family-card";
import { ProductSources } from "@/components/products/product-sources";
import { categories, resolveCategoryId } from "@/data/categories";
import { formats, resolveFormatId } from "@/data/formats";
import { manufacturers, markets, products } from "@/data/products";
import { getBrandDirectoryEntry } from "@/lib/brands";
import { groupProductFamilies } from "@/lib/product-families";
import { hasVariantImage } from "@/lib/product-image-policy";
import { useLanguage } from "@/components/layout/language-provider";
import { tr } from "@/lib/i18n";
import type { Brand } from "@/types/catalog";

export function BrandDetailClient({ brand }: { brand: Brand }) {
  const { locale } = useLanguage();
  const entry = getBrandDirectoryEntry(brand.id);
  const records = useMemo(
    () => products.filter((product) => product.brandId === brand.id),
    [brand.id],
  );

  const orderedFamilies = useMemo(() => {
    const grouped = groupProductFamilies(records);
    return grouped.sort((a, b) => {
      const aHist = a.variants.every((v) => v.recordKind === "historical" || v.status === "discontinued");
      const bHist = b.variants.every((v) => v.recordKind === "historical" || v.status === "discontinued");
      if (aHist !== bHist) return Number(aHist) - Number(bHist);
      const aPhoto = a.variants.some(hasVariantImage);
      const bPhoto = b.variants.some(hasVariantImage);
      if (aPhoto !== bPhoto) return Number(bPhoto) - Number(aPhoto);
      return a.name.localeCompare(b.name);
    });
  }, [records]);

  const brandFormatIds = useMemo(
    () => [...new Set(records.map((item) => resolveFormatId(item.formatId)))],
    [records],
  );

  const [formatTab, setFormatTab] = useState<string>("all");
  const [photosOnly, setPhotosOnly] = useState(false);
  const [showAllFamilies, setShowAllFamilies] = useState(false);

  const filteredFamilies = useMemo(
    () =>
      orderedFamilies.filter((family) => {
        if (
          formatTab !== "all" &&
          !family.variants.some((v) => resolveFormatId(v.formatId) === formatTab)
        ) {
          return false;
        }
        if (photosOnly && !family.variants.some(hasVariantImage)) {
          return false;
        }
        return true;
      }),
    [orderedFamilies, formatTab, photosOnly],
  );

  const visibleFamilies = showAllFamilies
    ? filteredFamilies
    : filteredFamilies.slice(0, 60);

  const marketNames = (brand.marketIds ?? []).map(
    (id) => markets.find((market) => market.slug === id)?.name[locale] ?? id,
  );
  const categoryNames = (brand.categoryIds ?? []).map(
    (id) =>
      categories.find((category) => category.id === resolveCategoryId(id))?.name[locale] ?? id,
  );
  const formatNames = (brand.formatIds ?? []).map(
    (id) => formats.find((format) => format.id === resolveFormatId(id))?.name[locale] ?? id,
  );
  const manufacturerNames = (brand.manufacturerIds ?? []).map((id) =>
    tr(locale, manufacturers.find((item) => item.id === id)?.name ?? id),
  );

  const profileRows: [string, string | undefined][] = [
    [
      brand.id === "huabao" ? "Parent company / group" : "Parent company",
      brand.parentCompany ? tr(locale, brand.parentCompany) : undefined,
    ],
    ["Manufacturer", manufacturerNames.length ? manufacturerNames.join(" / ") : undefined],
    ["Brand country", brand.brandCountry ? tr(locale, brand.brandCountry) : undefined],
    ["Brand country basis", brand.brandCountryBasis?.[locale]],
    ["Categories", categoryNames.length ? categoryNames.join(", ") : undefined],
    ["Formats", formatNames.length ? formatNames.join(", ") : undefined],
    ["Markets", marketNames.length ? marketNames.join(", ") : undefined],
  ].filter(([, value]) => Boolean(value)) as [string, string][];

  const description = brand.localizedDescription?.[locale] ?? brand.description;
  const strengthSpan = entry?.strengthRange
    ? entry.strengthRange.min === entry.strengthRange.max
      ? `${entry.strengthRange.min} mg`
      : `${entry.strengthRange.min}–${entry.strengthRange.max} mg`
    : undefined;

  const tierLabel = (() => {
    if (!entry) return undefined;
    if (entry.subGroup === "nrt-medicine") return locale === "zh" ? "医药 NRT 品牌" : "OTC NRT Medicine";
    if (entry.subGroup === "current-tobacco") return locale === "zh" ? "现行传统口含烟草" : "Current Oral Tobacco";
    if (entry.isDiscontinuedOrHistorical) {
      const allDisc = records.every((r) => r.status === "discontinued");
      return allDisc
        ? locale === "zh"
          ? "已停产档案"
          : "Discontinued Archive"
        : locale === "zh"
          ? "历史研究档案"
          : "Historical Archive";
    }
    return locale === "zh" ? "现行口含尼古丁品牌" : "Current Oral Nicotine Brand";
  })();

  return (
    <div className="container page-shell">
      <Breadcrumb items={[{ label: "Brands", href: "/brands" }, { label: brand.name }]} />

      <div className="page-heading">
        <div className="brand-detail-title-row">
          <h1>{brand.name}</h1>
          {tierLabel && (
            <span
              className={`brand-detail-tier-badge${
                entry?.isDiscontinuedOrHistorical ? " is-historical" : ""
              }`}
            >
              {tierLabel}
            </span>
          )}
        </div>
        {description && <p>{description}</p>}

        <div className="brand-detail-metrics">
          <span>
            <strong className="tabular">{records.length}</strong>{" "}
            {tr(locale, "variants")}
          </span>
          <span>
            <strong className="tabular">{orderedFamilies.length}</strong>{" "}
            {tr(locale, "Product families")}
          </span>
          {entry && entry.photoCount > 0 && (
            <span>
              <strong className="tabular">{entry.photoCount}</strong>{" "}
              {locale === "zh" ? "张实拍匹配图" : "matched photos"}
            </span>
          )}
          {strengthSpan && (
            <span>
              <strong className="tabular">{strengthSpan}</strong>{" "}
              {locale === "zh" ? "尼古丁覆盖" : "nicotine range"}
            </span>
          )}
          <Link href="/compare" className="hero-jump-chip">
            <ArrowRightLeft size={14} aria-hidden="true" />
            {tr(locale, "Compare products")}
          </Link>
        </div>
      </div>

      <div className="detail-main">
        <section className="content-panel brand-products-panel">
          <div className="panel-title-row">
            <h2>
              {tr(locale, "Products")} · {filteredFamilies.length}{" "}
              {tr(locale, "Product families")}
              <small className="family-record-count">
                {records.length} {tr(locale, "variants")}
              </small>
            </h2>
            <Link href={`/products?brand=${brand.id}`} className="text-link">
              {tr(locale, "Filter in catalog")} <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>

          {(brandFormatIds.length > 1 || (entry && entry.photoCount > 0 && entry.photoCount < records.length)) && (
            <div className="brand-detail-filters">
              {brandFormatIds.length > 1 && (
                <div className="brands-format-pills" role="group" aria-label={tr(locale, "Product format")}>
                  <button
                    type="button"
                    className={`hero-jump-chip${formatTab === "all" ? " is-selected" : ""}`}
                    aria-pressed={formatTab === "all"}
                    onClick={() => setFormatTab("all")}
                  >
                    {locale === "zh" ? "全部剂型" : "All formats"}
                  </button>
                  {brandFormatIds.map((fmtId) => {
                    const fmt = formats.find((item) => item.id === fmtId);
                    return (
                      <button
                        key={fmtId}
                        type="button"
                        className={`hero-jump-chip${formatTab === fmtId ? " is-selected" : ""}`}
                        aria-pressed={formatTab === fmtId}
                        onClick={() => setFormatTab(fmtId)}
                      >
                        {fmt?.name[locale] ?? fmtId}
                      </button>
                    );
                  })}
                </div>
              )}

              {entry && entry.photoCount > 0 && entry.photoCount < records.length && (
                <button
                  type="button"
                  className={`hero-jump-chip${photosOnly ? " is-selected" : ""}`}
                  aria-pressed={photosOnly}
                  onClick={() => setPhotosOnly((prev) => !prev)}
                >
                  {locale === "zh"
                    ? `仅看有图 (${orderedFamilies.filter((f) => f.variants.some(hasVariantImage)).length})`
                    : `With photo (${orderedFamilies.filter((f) => f.variants.some(hasVariantImage)).length})`}
                </button>
              )}
            </div>
          )}

          {visibleFamilies.length ? (
            <>
              <div className="product-grid">
                {visibleFamilies.map((family) => (
                  <ProductFamilyCard key={family.id} family={family} />
                ))}
              </div>
              {filteredFamilies.length > 60 && !showAllFamilies && (
                <div className="family-load-more">
                  <button
                    type="button"
                    className="button button-secondary"
                    onClick={() => setShowAllFamilies(true)}
                  >
                    {locale === "zh"
                      ? `展开全部 ${filteredFamilies.length} 个产品系列`
                      : `Show all ${filteredFamilies.length} families`}
                  </button>
                </div>
              )}
            </>
          ) : (
            <EmptyState
              title={records.length === 0 ? "No cataloged product records." : "No matching products."}
              description={
                records.length === 0
                  ? "Brand and corporate disclosures are preserved; individual product specifications have been removed or remain unrecorded."
                  : "Try adjusting your search or filters."
              }
            />
          )}
        </section>

        {(profileRows.length > 0 || brand.officialWebsite) && (
          <section className="content-panel">
            <h2>{tr(locale, "Brand profile")}</h2>
            <div className="spec-table">
              {profileRows.map(([label, value]) => (
                <div className="spec-row" key={label}>
                  <span>{tr(locale, label)}</span>
                  <strong>{value}</strong>
                </div>
              ))}
              {brand.officialWebsite && (
                <div className="spec-row">
                  <span>{tr(locale, "Official website")}</span>
                  <strong>
                    <a href={brand.officialWebsite} target="_blank" rel="noopener noreferrer">
                      {brand.officialWebsite}
                    </a>
                  </strong>
                </div>
              )}
            </div>
          </section>
        )}

        {brand.sources.length > 0 && (
          <section className="content-panel">
            <h2>{tr(locale, "Brand sources")}</h2>
            <ProductSources sources={brand.sources} />
          </section>
        )}
      </div>
    </div>
  );
}
