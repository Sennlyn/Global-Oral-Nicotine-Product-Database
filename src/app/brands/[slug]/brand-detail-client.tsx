"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowRightLeft, ArrowUpRight, Search, SlidersHorizontal, X } from "lucide-react";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { EmptyState } from "@/components/ui/empty-state";
import { CustomSelect } from "@/components/ui/custom-select";
import { ProductFamilyCard } from "@/components/products/product-family-card";
import { ProductSources } from "@/components/products/product-sources";
import { categories, resolveCategoryId } from "@/data/categories";
import { formats, resolveFormatId } from "@/data/formats";
import { manufacturers, markets, products } from "@/data/products";
import { BRAND_TIER_LABELS, getBrandDirectoryEntry } from "@/lib/brands";
import {
  matchesStrengthTier,
  normalizedFlavorGroup,
  unitNicotineMg,
} from "@/lib/catalog";
import { groupProductFamilies } from "@/lib/product-families";
import { hasVariantImage } from "@/lib/product-image-policy";
import { useLanguage } from "@/components/layout/language-provider";
import { tr } from "@/lib/i18n";
import type { Brand } from "@/types/catalog";

type SortMode = "name" | "strength-asc" | "strength-desc";

const FLAVOR_GROUP_LABELS: Record<string, { en: string; zh: string }> = {
  mint: { en: "Mint", zh: "薄荷" },
  fruit: { en: "Fruit & Berry", zh: "水果与浆果" },
  citrus: { en: "Citrus", zh: "柑橘" },
  coffee: { en: "Coffee", zh: "咖啡" },
  tea: { en: "Tea & Matcha", zh: "茶韵与抹茶" },
  spice: { en: "Spice & Licorice", zh: "香料与甘草" },
  specialty: { en: "Beverage & Specialty", zh: "饮品与特调" },
  tobacco: { en: "Tobacco & Original", zh: "烟草与原味" },
  unflavored: { en: "Unflavored", zh: "无味" },
};

const STRENGTH_TIERS = [
  { id: "light", en: "Light (≤4 mg)", zh: "轻度 (≤4 mg)" },
  { id: "normal", en: "Normal (4.1–8 mg)", zh: "常规 (4.1–8 mg)" },
  { id: "strong", en: "Strong (8.1–15 mg)", zh: "较强 (8.1–15 mg)" },
  { id: "extra", en: "Extra (>15 mg)", zh: "特强 (>15 mg)" },
  { id: "unquantified", en: "Unquantified / mg/g", zh: "散装 / 仅标 mg/g" },
];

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
      const aHist = a.variants.every(
        (v) => v.recordKind === "historical" || v.status === "discontinued",
      );
      const bHist = b.variants.every(
        (v) => v.recordKind === "historical" || v.status === "discontinued",
      );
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

  const brandSeriesList = useMemo(() => {
    const counts = new Map<string, number>();
    for (const family of orderedFamilies) {
      const s = family.variants[0]?.series?.trim();
      if (s) counts.set(s, (counts.get(s) ?? 0) + 1);
    }
    return [...counts.entries()].sort((a, b) => b[1] - a[1]);
  }, [orderedFamilies]);

  const flavorGroupCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const family of orderedFamilies) {
      const grp = normalizedFlavorGroup(family.variants[0]);
      if (grp) counts.set(grp, (counts.get(grp) ?? 0) + 1);
    }
    return [...counts.entries()].sort((a, b) => b[1] - a[1]);
  }, [orderedFamilies]);

  const strengthTierCounts = useMemo(() => {
    return STRENGTH_TIERS.map((tier) => ({
      ...tier,
      count: orderedFamilies.filter((family) =>
        family.variants.some((v) => matchesStrengthTier(v, tier.id)),
      ).length,
    })).filter((item) => item.count > 0);
  }, [orderedFamilies]);

  const [query, setQuery] = useState("");
  const [formatTab, setFormatTab] = useState<string>("all");
  const [seriesFilter, setSeriesFilter] = useState<string>("all");
  const [flavorFilter, setFlavorFilter] = useState<string>("all");
  const [strengthFilter, setStrengthFilter] = useState<string>("all");
  const [photosOnly, setPhotosOnly] = useState(false);
  const [sortMode, setSortMode] = useState<SortMode>("name");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [showAllFamilies, setShowAllFamilies] = useState(false);

  // Sync optional ?flavor= deep link safely after hydration (static-export compatible).
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const flv = params.get("flavor");
    if (!flv || !FLAVOR_GROUP_LABELS[flv]) return;
    const frame = window.requestAnimationFrame(() => setFlavorFilter(flv));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const hasActiveFilters =
    Boolean(query.trim()) ||
    formatTab !== "all" ||
    seriesFilter !== "all" ||
    flavorFilter !== "all" ||
    strengthFilter !== "all" ||
    photosOnly;

  const resetFilters = () => {
    setQuery("");
    setFormatTab("all");
    setSeriesFilter("all");
    setFlavorFilter("all");
    setStrengthFilter("all");
    setPhotosOnly(false);
  };

  const filteredFamilies = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = orderedFamilies.filter((family) => {
      if (q) {
        const hay = [
          family.name,
          ...family.variants.flatMap((v) => [
            v.productName,
            v.flavor?.name,
            v.series,
            v.nicotine?.strengthLabel,
          ]),
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (
        formatTab !== "all" &&
        !family.variants.some((v) => resolveFormatId(v.formatId) === formatTab)
      ) {
        return false;
      }
      if (
        seriesFilter !== "all" &&
        !family.variants.some((v) => v.series?.trim() === seriesFilter)
      ) {
        return false;
      }
      if (
        flavorFilter !== "all" &&
        !family.variants.some((v) => normalizedFlavorGroup(v) === flavorFilter)
      ) {
        return false;
      }
      if (
        strengthFilter !== "all" &&
        !family.variants.some((v) => matchesStrengthTier(v, strengthFilter))
      ) {
        return false;
      }
      if (photosOnly && !family.variants.some(hasVariantImage)) {
        return false;
      }
      return true;
    });

    if (sortMode === "name") return list;

    return [...list].sort((a, b) => {
      const aVals = a.variants
        .map(unitNicotineMg)
        .filter((n): n is number => n !== undefined && Number.isFinite(n));
      const bVals = b.variants
        .map(unitNicotineMg)
        .filter((n): n is number => n !== undefined && Number.isFinite(n));
      const aScore =
        aVals.length === 0
          ? sortMode === "strength-asc"
            ? Infinity
            : -Infinity
          : sortMode === "strength-asc"
            ? Math.min(...aVals)
            : Math.max(...aVals);
      const bScore =
        bVals.length === 0
          ? sortMode === "strength-asc"
            ? Infinity
            : -Infinity
          : sortMode === "strength-asc"
            ? Math.min(...bVals)
            : Math.max(...bVals);
      if (aScore !== bScore) {
        return sortMode === "strength-asc" ? aScore - bScore : bScore - aScore;
      }
      return a.name.localeCompare(b.name);
    });
  }, [orderedFamilies, query, formatTab, seriesFilter, flavorFilter, strengthFilter, photosOnly, sortMode]);

  const matchingVariantCount = filteredFamilies.reduce(
    (sum, family) => sum + family.variants.length,
    0,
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

  const tierLabel = entry ? BRAND_TIER_LABELS[entry.tier][locale] : undefined;
  const showSidebar = records.length > 0;

  return (
    <div className="container page-shell brand-store-page">
      <Breadcrumb items={[{ label: "Brands", href: "/brands" }, { label: brand.name }]} />

      <header className="brand-store-header">
        <div className="brand-store-title-block">
          <div className="brand-detail-title-row">
            <h1>{brand.name}</h1>
            {tierLabel && <span className="brand-detail-tier-badge">{tierLabel}</span>}
          </div>
          {description && <p className="brand-store-desc">{description}</p>}
        </div>

        <div className="brand-store-stats tabular">
          <div>
            <strong>{orderedFamilies.length}</strong>
            <span>{tr(locale, "Product families")}</span>
          </div>
          <div>
            <strong>{records.length}</strong>
            <span>{tr(locale, "variants")}</span>
          </div>
          {strengthSpan && (
            <div>
              <strong>{strengthSpan}</strong>
              <span>{locale === "zh" ? "剂量范围" : "Dose range"}</span>
            </div>
          )}
          <div className="brand-store-header-actions">
            <Link href="/compare" className="hero-jump-chip">
              <ArrowRightLeft size={14} aria-hidden="true" />
              {tr(locale, "Compare")}
            </Link>
            {brand.officialWebsite && (
              <a
                href={brand.officialWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-jump-chip"
              >
                {locale === "zh" ? "官网" : "Official"}
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </header>

      {showSidebar ? (
        <div className="brand-store-layout">
          <button
            type="button"
            className="brand-mobile-filter-toggle"
            aria-expanded={mobileFiltersOpen}
            onClick={() => setMobileFiltersOpen((prev) => !prev)}
          >
            <SlidersHorizontal size={15} aria-hidden="true" />
            {locale === "zh" ? "筛选口味与规格" : "Filter flavors & specs"}
            {hasActiveFilters && <span className="brand-filter-dot" aria-hidden="true" />}
          </button>

          <aside
            className={`brand-filter-sidebar${mobileFiltersOpen ? " is-open" : ""}`}
            aria-label={locale === "zh" ? "品牌内筛选" : "Brand filters"}
          >
            <label className="brand-sidebar-search">
              <Search size={15} aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={locale === "zh" ? "快速找口味..." : "Find a flavor..."}
                aria-label={locale === "zh" ? "搜索口味或产品名" : "Search flavor or product"}
              />
              {query && (
                <button
                  type="button"
                  className="brands-search-clear"
                  onClick={() => setQuery("")}
                  aria-label={tr(locale, "Clear all")}
                >
                  <X size={13} aria-hidden="true" />
                </button>
              )}
            </label>

            {flavorGroupCounts.length > 1 && (
              <div className="brand-filter-group">
                <h3>{tr(locale, "Flavor family")}</h3>
                <ul>
                  <li>
                    <button
                      type="button"
                      className={flavorFilter === "all" ? "is-active" : undefined}
                      onClick={() => setFlavorFilter("all")}
                    >
                      <span>{locale === "zh" ? "全部风味" : "All flavors"}</span>
                      <em className="tabular">{orderedFamilies.length}</em>
                    </button>
                  </li>
                  {flavorGroupCounts.map(([grp, count]) => (
                    <li key={grp}>
                      <button
                        type="button"
                        className={flavorFilter === grp ? "is-active" : undefined}
                        onClick={() => setFlavorFilter(grp)}
                      >
                        <span>{FLAVOR_GROUP_LABELS[grp]?.[locale] ?? tr(locale, grp)}</span>
                        <em className="tabular">{count}</em>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {brandSeriesList.length > 1 && (
              <div className="brand-filter-group">
                <h3>{tr(locale, "Series")}</h3>
                <ul>
                  <li>
                    <button
                      type="button"
                      className={seriesFilter === "all" ? "is-active" : undefined}
                      onClick={() => setSeriesFilter("all")}
                    >
                      <span>{locale === "zh" ? "全部系列" : "All series"}</span>
                      <em className="tabular">{orderedFamilies.length}</em>
                    </button>
                  </li>
                  {brandSeriesList.map(([series, count]) => (
                    <li key={series}>
                      <button
                        type="button"
                        className={seriesFilter === series ? "is-active" : undefined}
                        onClick={() => setSeriesFilter(series)}
                      >
                        <span>{series}</span>
                        <em className="tabular">{count}</em>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {brandFormatIds.length > 1 && (
              <div className="brand-filter-group">
                <h3>{tr(locale, "Product format")}</h3>
                <ul>
                  <li>
                    <button
                      type="button"
                      className={formatTab === "all" ? "is-active" : undefined}
                      onClick={() => setFormatTab("all")}
                    >
                      <span>{locale === "zh" ? "全部剂型" : "All formats"}</span>
                      <em className="tabular">{orderedFamilies.length}</em>
                    </button>
                  </li>
                  {brandFormatIds.map((fmtId) => {
                    const fmt = formats.find((item) => item.id === fmtId);
                    const count = orderedFamilies.filter((f) =>
                      f.variants.some((v) => resolveFormatId(v.formatId) === fmtId),
                    ).length;
                    return (
                      <li key={fmtId}>
                        <button
                          type="button"
                          className={formatTab === fmtId ? "is-active" : undefined}
                          onClick={() => setFormatTab(fmtId)}
                        >
                          <span>{fmt?.name[locale] ?? fmtId}</span>
                          <em className="tabular">{count}</em>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}

            {strengthTierCounts.length > 1 && (
              <div className="brand-filter-group">
                <h3>{tr(locale, "Strength tier")}</h3>
                <ul>
                  <li>
                    <button
                      type="button"
                      className={strengthFilter === "all" ? "is-active" : undefined}
                      onClick={() => setStrengthFilter("all")}
                    >
                      <span>{locale === "zh" ? "全部强度" : "All strengths"}</span>
                      <em className="tabular">{orderedFamilies.length}</em>
                    </button>
                  </li>
                  {strengthTierCounts.map((tier) => (
                    <li key={tier.id}>
                      <button
                        type="button"
                        className={strengthFilter === tier.id ? "is-active" : undefined}
                        onClick={() => setStrengthFilter(tier.id)}
                      >
                        <span>{tier[locale]}</span>
                        <em className="tabular">{tier.count}</em>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {entry && entry.photoCount > 0 && entry.photoCount < records.length && (
              <label className="brand-photo-check">
                <input
                  type="checkbox"
                  checked={photosOnly}
                  onChange={(event) => setPhotosOnly(event.target.checked)}
                />
                <span>{locale === "zh" ? "仅看有实拍图" : "With matched photo"}</span>
              </label>
            )}

            {hasActiveFilters && (
              <button
                type="button"
                className="brand-reset-btn"
                onClick={resetFilters}
              >
                {tr(locale, "Clear all")}
              </button>
            )}
          </aside>

          <div className="brand-catalog-main">
            <div className="brand-results-bar">
              <p className="tabular">
                {locale === "zh"
                  ? `显示 ${filteredFamilies.length} 个口味系列 · 共 ${matchingVariantCount} 款规格`
                  : `${filteredFamilies.length} families · ${matchingVariantCount} variants`}
              </p>

              <div className="brand-results-actions">
                <CustomSelect
                  className="brands-format-custom-select"
                  align="right"
                  value={sortMode}
                  ariaLabel={tr(locale, "Sort")}
                  onChange={(val) => setSortMode(val as SortMode)}
                  options={[
                    { value: "name", label: locale === "zh" ? "按名称排序" : "Sort: Name" },
                    { value: "strength-asc", label: tr(locale, "Strength: Low to High") },
                    { value: "strength-desc", label: tr(locale, "Strength: High to Low") },
                  ]}
                />
                <Link href={`/products?brand=${brand.id}`} className="text-link">
                  {tr(locale, "Filter in catalog")}
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>

            {visibleFamilies.length ? (
              <>
                <div className="product-grid brand-store-grid">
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
                        ? `展开全部 ${filteredFamilies.length} 个口味系列`
                        : `Show all ${filteredFamilies.length} families`}
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="brand-empty-wrap">
                <EmptyState
                  title="No matching products."
                  description="Try clearing a flavor or strength filter."
                />
                {hasActiveFilters && (
                  <button
                    type="button"
                    className="button button-secondary"
                    onClick={resetFilters}
                  >
                    {tr(locale, "Clear all")}
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      ) : (
        <EmptyState
          title="No cataloged product records."
          description="Brand and corporate disclosures are preserved; individual product specifications have been removed or remain unrecorded."
        />
      )}

      {(profileRows.length > 0 || brand.sources.length > 0) && (
        <div className="brand-store-footer-meta">
          {profileRows.length > 0 && (
            <section className="brand-meta-col">
              <h2>{tr(locale, "Brand profile")}</h2>
              <div className="paper-two-col-table is-single-col">
                {profileRows.map(([label, value]) => (
                  <div className="paper-kv" key={label}>
                    <span>{tr(locale, label)}</span>
                    <strong>{value}</strong>
                  </div>
                ))}
              </div>
            </section>
          )}

          {brand.sources.length > 0 && (
            <section className="brand-meta-col">
              <h2>{tr(locale, "Brand sources")}</h2>
              <ProductSources sources={brand.sources} />
            </section>
          )}
        </div>
      )}
    </div>
  );
}
