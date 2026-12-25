"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRightLeft, ChevronDown, Grid2X2, List, Search } from "lucide-react";
import { categories, resolveCategoryId } from "@/data/categories";
import { formats, resolveFormatId } from "@/data/formats";
import { products } from "@/data/products";
import { brandDirectoryEntries } from "@/lib/brands";
import { countryProfiles } from "@/lib/countries";
import { searchProducts, type ProductQuery } from "@/lib/catalog";
import { EmptyState } from "@/components/ui/empty-state";
import { CustomSelect } from "@/components/ui/custom-select";
import { ProductCard } from "@/components/products/product-card";
import { ProductFamilyCard } from "@/components/products/product-family-card";
import { groupProductFamilies } from "@/lib/product-families";
import { useLanguage } from "@/components/layout/language-provider";
import { tr, type Locale } from "@/lib/i18n";

const sourceOptions = ["tobacco-derived", "synthetic", "tobacco-material", "unknown", "other"];
const routeOptions = [
  "buccal",
  "gingival",
  "sublingual",
  "oral-dissolution",
  "chewing",
  "oral-mucosal",
  "mixed",
  "other",
];

const flavorCategoryOptions = [
  { value: "mint", label: "Mint" },
  { value: "fruit", label: "Fruit & Berry" },
  { value: "citrus", label: "Citrus" },
  { value: "coffee", label: "Coffee" },
  { value: "tea", label: "Tea & Matcha" },
  { value: "spice", label: "Spice & Licorice" },
  { value: "specialty", label: "Beverage & Specialty" },
  { value: "tobacco", label: "Tobacco & Original" },
  { value: "unflavored", label: "Unflavored" },
];
const strengthTierOptions = [
  { value: "light", label: "Light (≤4 mg)" },
  { value: "normal", label: "Normal (4.1–8 mg)" },
  { value: "strong", label: "Strong (8.1–15 mg)" },
  { value: "extra", label: "Extra / Ultra (>15 mg)" },
  { value: "unquantified", label: "Loose / mg/g / Unspecified" },
];
const pouchSizeOptions = [
  { value: "mini", label: "Mini" },
  { value: "slim", label: "Slim" },
  { value: "super-slim", label: "Super Slim" },
  { value: "regular", label: "Regular / Large" },
];
const moistureOptions = [
  { value: "dry", label: "Dry" },
  { value: "moist", label: "Moist" },
];

function FilterSelect({
  name,
  label,
  value,
  options,
  locale,
}: {
  name: string;
  label: string;
  value?: string;
  options: { value: string; label: string }[];
  locale: Locale;
}) {
  const [current, setCurrent] = useState(value ?? "");
  return (
    <div className="filter-field">
      <span>{tr(locale, label)}</span>
      <CustomSelect
        name={name}
        value={current}
        onChange={setCurrent}
        ariaLabel={tr(locale, label)}
        options={[
          { value: "", label: locale === "zh" ? "全部" : "All" },
          ...options.map((item) => ({
            value: item.value,
            label: tr(locale, item.label),
          })),
        ]}
      />
    </div>
  );
}

function FilterInput({
  name,
  label,
  value,
  placeholder,
  locale,
}: {
  name: string;
  label: string;
  value?: string;
  placeholder?: string;
  locale: Locale;
}) {
  return (
    <label className="filter-field">
      <span>{tr(locale, label)}</span>
      <input
        name={name}
        defaultValue={value ?? ""}
        placeholder={placeholder ? tr(locale, placeholder) : locale === "zh" ? "不限" : "Any"}
      />
    </label>
  );
}

export function ProductExplorer({ initial }: { initial: ProductQuery }) {
  const { locale } = useLanguage();
  const router = useRouter();
  const [view, setView] = useState<"grid" | "list">("grid");
  const [limit, setLimit] = useState(24);
  const result = searchProducts(initial, products);
  const families = groupProductFamilies(result);
  const showVariants = initial.display === "variants";
  const visibleCount = showVariants ? result.length : families.length;
  const selectedCategory = initial.category ? resolveCategoryId(initial.category) : undefined;
  const selectedFormat = initial.format ? resolveFormatId(initial.format) : undefined;
  const hasMoreFilters = [
    initial.flavor,
    initial.strength,
    initial.pouchSize,
    initial.moisture,
    initial.manufacturer,
    initial.country,
    initial.marketStatus,
    initial.nicotineSource,
    initial.containsTobacco,
    initial.tobaccoFree,
    initial.deliveryRoute,
    initial.recordKind,
    initial.status,
    initial.imageStatus,
  ].some(Boolean);

  const navigate = (params: URLSearchParams) =>
    router.push(`/products${params.size ? `?${params.toString()}` : ""}`);

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const params = new URLSearchParams();
    new FormData(event.currentTarget).forEach((value, key) => {
      if (String(value).trim()) params.set(key, String(value).trim());
    });
    navigate(params);
  };

  const search = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const query = String(new FormData(event.currentTarget).get("query") ?? "").trim();
    const params = new URLSearchParams(window.location.search);
    if (query) params.set("query", query);
    else params.delete("query");
    navigate(params);
  };

  return (
    <div className="products-explorer">
      <div className="products-toolbar">
        <div className="products-toolbar-top">
          <div>
            <h1>{tr(locale, "Product database")}</h1>
            <p className="results-summary">
              {families.length} {tr(locale, "Product families")} · {result.length}{" "}
              {tr(locale, "variants")}
            </p>
          </div>
          <Link href="/compare" className="button button-secondary compare-entry">
            <ArrowRightLeft size={15} aria-hidden="true" />
            <span>{tr(locale, "Compare products")}</span>
          </Link>
        </div>

        <form className="products-search" onSubmit={search} role="search">
          <Search size={18} aria-hidden="true" />
          <input
            name="query"
            defaultValue={initial.query ?? ""}
            placeholder={tr(locale, "Search products, brands, flavors...")}
            aria-label={tr(locale, "Search products")}
          />
          <button type="submit" className="button button-primary">
            {tr(locale, "Search")}
          </button>
        </form>
      </div>

      {initial.market && (
        <p className="legacy-filter-note">{tr(locale, "Legacy market filter applied.")}</p>
      )}

      <div className="products-stack">
        <form
          className="filter-form filters-horizontal"
          onSubmit={submit}
          aria-label={tr(locale, "Filters")}
        >
          <input type="hidden" name="query" value={initial.query ?? ""} />
          {initial.market && <input type="hidden" name="market" value={initial.market} />}
          <input type="hidden" name="sort" value={initial.sort ?? ""} />
          <input type="hidden" name="display" value={initial.display ?? "families"} />

          <div className="filter-body">
            <div className="filter-primary-grid">
              <FilterSelect
                locale={locale}
                name="category"
                label="Product category"
                value={selectedCategory}
                options={categories.map((item) => ({ value: item.id, label: item.name[locale] }))}
              />
              <FilterSelect
                locale={locale}
                name="format"
                label="Product format"
                value={selectedFormat}
                options={formats.map((item) => ({ value: item.id, label: item.name[locale] }))}
              />
              <FilterSelect
                locale={locale}
                name="brand"
                label="Brand"
                value={initial.brand}
                options={brandDirectoryEntries.map((entry) => ({
                  value: entry.brand.id,
                  label: entry.brand.name,
                }))}
              />
              <FilterSelect
                locale={locale}
                name="brandCountry"
                label="Brand country / region"
                value={initial.brandCountry}
                options={countryProfiles.map((item) => ({
                  value: item.slug,
                  label: item.name[locale],
                }))}
              />
              <FilterSelect
                locale={locale}
                name="flavorCategory"
                label="Flavor family"
                value={initial.flavorCategory}
                options={flavorCategoryOptions}
              />
              <FilterSelect
                locale={locale}
                name="strengthTier"
                label="Strength tier"
                value={initial.strengthTier}
                options={strengthTierOptions}
              />
            </div>

            <details className="filter-more" open={hasMoreFilters}>
              <summary>
                <span>{tr(locale, "More filters")}</span>
                <ChevronDown size={15} aria-hidden="true" />
              </summary>
              <div className="filter-extra-grid">
                <FilterSelect
                  locale={locale}
                  name="pouchSize"
                  label="Pouch size"
                  value={initial.pouchSize}
                  options={pouchSizeOptions}
                />
                <FilterSelect
                  locale={locale}
                  name="moisture"
                  label="Moisture"
                  value={initial.moisture}
                  options={moistureOptions}
                />
                <FilterInput locale={locale} name="flavor" label="Flavor" value={initial.flavor} />
                <FilterInput
                  locale={locale}
                  name="strength"
                  label="Nicotine strength"
                  value={initial.strength}
                  placeholder="e.g. 6 mg"
                />
                <FilterSelect
                  locale={locale}
                  name="imageStatus"
                  label="Image coverage"
                  value={initial.imageStatus}
                  options={[
                    { value: "exact", label: "Matched variant image" },
                    { value: "reference", label: "Reference evidence only" },
                    { value: "missing", label: "No image recorded" },
                  ]}
                />
                <FilterInput
                  locale={locale}
                  name="manufacturer"
                  label="Manufacturer"
                  value={initial.manufacturer}
                />
                <FilterInput
                  locale={locale}
                  name="country"
                  label="Country of origin"
                  value={initial.country}
                />
                <FilterSelect
                  locale={locale}
                  name="marketStatus"
                  label="Market listing status"
                  value={initial.marketStatus}
                  options={[
                    { value: "marketed", label: "On market" },
                    { value: "pending", label: "No market record" },
                  ]}
                />
                <FilterSelect
                  locale={locale}
                  name="nicotineSource"
                  label="Nicotine source"
                  value={initial.nicotineSource}
                  options={sourceOptions.map((item) => ({
                    value: item,
                    label: item.replaceAll("-", " "),
                  }))}
                />
                <FilterSelect
                  locale={locale}
                  name="containsTobacco"
                  label="Contains tobacco"
                  value={
                    initial.containsTobacco ??
                    (initial.tobaccoFree === "true"
                      ? "false"
                      : initial.tobaccoFree === "false"
                        ? "true"
                        : undefined)
                  }
                  options={[
                    { value: "true", label: "Yes" },
                    { value: "false", label: "No" },
                  ]}
                />
                <FilterSelect
                  locale={locale}
                  name="deliveryRoute"
                  label="Delivery route"
                  value={initial.deliveryRoute}
                  options={routeOptions.map((item) => ({
                    value: item,
                    label: item.replaceAll("-", " "),
                  }))}
                />
                <FilterSelect
                  locale={locale}
                  name="recordKind"
                  label="Record scope"
                  value={initial.recordKind}
                  options={[
                    { value: "current", label: "Current record" },
                    { value: "historical", label: "Historical record" },
                  ]}
                />
                <FilterSelect
                  locale={locale}
                  name="status"
                  label="Product lifecycle"
                  value={initial.status}
                  options={[
                    { value: "active", label: "Active" },
                    { value: "discontinued", label: "Discontinued" },
                    { value: "unknown", label: "Unknown" },
                  ]}
                />
              </div>
            </details>
          </div>

          <div className="filter-actions">
            <button type="button" className="clear-button" onClick={() => router.push("/products")}>
              {tr(locale, "Clear all")}
            </button>
            <button type="submit" className="button button-primary">
              {tr(locale, "Apply filters")}
            </button>
          </div>
        </form>

        <div className="brands-format-pills explorer-quick-pills" role="navigation" aria-label={tr(locale, "Quick jump")}>
          <button
            type="button"
            className={`hero-jump-chip${!initial.containsTobacco && !initial.recordKind && !initial.imageStatus && !selectedCategory ? " is-selected" : ""}`}
            onClick={() => router.push("/products")}
          >
            {locale === "zh" ? "全部规格" : "All products"}
          </button>
          <button
            type="button"
            className={`hero-jump-chip${initial.containsTobacco === "false" && initial.recordKind !== "historical" ? " is-selected" : ""}`}
            onClick={() => router.push("/products?containsTobacco=false&recordKind=current")}
          >
            {locale === "zh" ? "现行无烟草口含尼古丁" : "Active Oral Nicotine"}
          </button>
          <button
            type="button"
            className={`hero-jump-chip${initial.imageStatus === "exact" ? " is-selected" : ""}`}
            onClick={() => router.push("/products?imageStatus=exact")}
          >
            {locale === "zh" ? "仅看有匹配实拍图" : "Matched Photos Only"}
          </button>
          <button
            type="button"
            className={`hero-jump-chip${selectedCategory === "nicotine-films" ? " is-selected" : ""}`}
            onClick={() => router.push("/products?category=nicotine-films")}
          >
            {locale === "zh" ? "口含膜" : "Oral Films"}
          </button>
          <button
            type="button"
            className={`hero-jump-chip${selectedCategory === "oral-smokeless-tobacco" ? " is-selected" : ""}`}
            onClick={() => router.push("/products?category=oral-smokeless-tobacco")}
          >
            {tr(locale, "Traditional Oral Tobacco")}
          </button>
          <button
            type="button"
            className={`hero-jump-chip${selectedCategory === "nicotine-gum-confectionery" ? " is-selected" : ""}`}
            onClick={() => router.push("/products?category=nicotine-gum-confectionery")}
          >
            {locale === "zh" ? "口香糖与糖果" : "Gum & Confectionery"}
          </button>
        </div>

        <div className="results-controls">
          <div className="family-display-control">
            <div className="inline-select-pair">
              <span>{tr(locale, "Display")}</span>
              <CustomSelect
                compact
                ariaLabel={tr(locale, "Display")}
                value={showVariants ? "variants" : "families"}
                onChange={(val) => {
                  const params = new URLSearchParams(window.location.search);
                  params.set("display", val);
                  navigate(params);
                }}
                options={[
                  { value: "families", label: tr(locale, "Group by family") },
                  { value: "variants", label: tr(locale, "Individual variants") },
                ]}
              />
            </div>
            <span className="showing-count">
              {Math.min(limit, visibleCount)} / {visibleCount}
            </span>
          </div>

          <div className="controls-right">
            <div className="inline-select-pair">
              <span>{tr(locale, "Sort")}</span>
              <CustomSelect
                compact
                align="right"
                ariaLabel={tr(locale, "Sort")}
                value={initial.sort ?? "featured"}
                onChange={(val) => {
                  const params = new URLSearchParams(window.location.search);
                  params.set("sort", val);
                  navigate(params);
                }}
                options={[
                  { value: "featured", label: tr(locale, "Recommended · Oral Nicotine First") },
                  { value: "strength-asc", label: tr(locale, "Strength: Low to High") },
                  { value: "strength-desc", label: tr(locale, "Strength: High to Low") },
                  { value: "name-asc", label: tr(locale, "Name A–Z") },
                  { value: "name-desc", label: tr(locale, "Name Z–A") },
                ]}
              />
            </div>
            <div className="view-toggle" role="group" aria-label={tr(locale, "Result view")}>
              <button
                type="button"
                className={view === "grid" ? "selected" : ""}
                onClick={() => setView("grid")}
                aria-label={tr(locale, "Grid view")}
                aria-pressed={view === "grid"}
              >
                <Grid2X2 size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                className={view === "list" ? "selected" : ""}
                onClick={() => setView("list")}
                aria-label={tr(locale, "List view")}
                aria-pressed={view === "list"}
              >
                <List size={17} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div className="products-results">
          {result.length ? (
            <div className={`product-grid ${view === "list" ? "list-view" : ""}`}>
              {showVariants
                ? result.slice(0, limit).map((product) => (
                    <ProductCard key={product.id} product={product} view={view} />
                  ))
                : families.slice(0, limit).map((family) => (
                    <ProductFamilyCard key={family.id} family={family} view={view} />
                  ))}
            </div>
          ) : (
            <EmptyState
              title="No matching products."
              description="Try adjusting your search or filters."
              action={{ label: "Clear all", href: "/products" }}
            />
          )}

          {limit < visibleCount && (
            <div className="family-load-more">
              <button
                type="button"
                className="button button-secondary"
                onClick={() => setLimit((value) => value + 24)}
              >
                {tr(locale, "Show more")} · {visibleCount - limit}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
