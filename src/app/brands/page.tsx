"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { BrandCard } from "@/components/brands/brand-card";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { EmptyState } from "@/components/ui/empty-state";
import { CustomSelect } from "@/components/ui/custom-select";
import { useLanguage } from "@/components/layout/language-provider";
import {
  BRAND_TIER_LABELS,
  brandDirectoryEntries,
  classicBrands,
  emergingBrands,
  pharmaBrands,
  traditionalTobaccoBrands,
  type BrandDirectoryEntry,
} from "@/lib/brands";
import { tr } from "@/lib/i18n";

type BrandTierTab = "all" | "classic" | "emerging" | "pharma" | "traditional-tobacco";
type FormatFilter = "all" | "pouch" | "film" | "gum-lozenge" | "other";

function matchesFormatFilter(entry: BrandDirectoryEntry, format: FormatFilter): boolean {
  if (format === "all") return true;
  const ids = entry.formats.map((item) => item.id);
  if (format === "pouch") return ids.includes("pouch");
  if (format === "film") return ids.includes("film");
  if (format === "gum-lozenge") {
    return ids.some((id) => ["gum", "lozenge", "tablet", "hard-candy", "gummy"].includes(id));
  }
  return ids.some((id) => ["stick", "loose", "bead-pellet", "granule", "powder", "plug"].includes(id));
}

export default function BrandsPage() {
  const { locale } = useLanguage();
  const [tierTab, setTierTab] = useState<BrandTierTab>("all");
  const [query, setQuery] = useState("");
  const [formatFilter, setFormatFilter] = useState<FormatFilter>("all");

  const filteredIds = useMemo(() => {
    const q = query.trim().toLowerCase();
    return new Set(
      brandDirectoryEntries
        .filter((entry) => {
          if (!matchesFormatFilter(entry, formatFilter)) return false;
          if (!q) return true;
          const haystack = [
            entry.brand.name,
            entry.brand.parentCompany,
            entry.country.name.en,
            entry.country.name.zh,
            ...entry.formats.flatMap((f) => [f.name.en, f.name.zh]),
            ...entry.products.slice(0, 6).map((p) => p.productName),
          ]
            .filter(Boolean)
            .join(" ")
            .toLowerCase();
          return haystack.includes(q);
        })
        .map((entry) => entry.brand.id),
    );
  }, [query, formatFilter]);

  const filterList = (list: BrandDirectoryEntry[]) =>
    list.filter((entry) => filteredIds.has(entry.brand.id));

  const sections: { id: Exclude<BrandTierTab, "all">; items: BrandDirectoryEntry[] }[] = [
    {
      id: "classic",
      items: tierTab === "all" || tierTab === "classic" ? filterList(classicBrands) : [],
    },
    {
      id: "emerging",
      items: tierTab === "all" || tierTab === "emerging" ? filterList(emergingBrands) : [],
    },
    {
      id: "pharma",
      items: tierTab === "all" || tierTab === "pharma" ? filterList(pharmaBrands) : [],
    },
    {
      id: "traditional-tobacco",
      items:
        tierTab === "all" || tierTab === "traditional-tobacco"
          ? filterList(traditionalTobaccoBrands)
          : [],
    },
  ];

  const totalMatches = sections.reduce((sum, s) => sum + s.items.length, 0);

  const tierTabs: { id: BrandTierTab; en: string; zh: string }[] = [
    { id: "all", en: "All Categories", zh: "全部分类" },
    { id: "classic", en: "Classics", zh: "经典品牌" },
    { id: "emerging", en: "Emerging & Popular", zh: "新兴热门" },
    { id: "pharma", en: "Pharmaceutical / NRT", zh: "医药相关" },
    { id: "traditional-tobacco", en: "Traditional Oral Tobacco", zh: "传统口含烟草" },
  ];

  const formatOptions: { id: FormatFilter; en: string; zh: string }[] = [
    { id: "all", en: "All formats", zh: "全部形态" },
    { id: "pouch", en: "Pouches", zh: "袋装" },
    { id: "film", en: "Oral Films", zh: "口含膜" },
    { id: "gum-lozenge", en: "Gum & Lozenges", zh: "口香糖与含片" },
    { id: "other", en: "Other formats", zh: "其他形态" },
  ];

  return (
    <div className="container page-shell">
      <Breadcrumb items={[{ label: "Brands" }]} />

      <div className="page-heading brands-directory-head">
        <h1>{tr(locale, "Brands")}</h1>
        <p className="tabular">
          {locale === "zh"
            ? `${brandDirectoryEntries.length} 个品牌 · ${classicBrands.length} 经典 · ${emergingBrands.length} 新兴热门 · ${pharmaBrands.length} 医药相关 · ${traditionalTobaccoBrands.length} 传统口含烟草`
            : `${brandDirectoryEntries.length} brands · ${classicBrands.length} classics · ${emergingBrands.length} emerging · ${pharmaBrands.length} pharmaceutical · ${traditionalTobaccoBrands.length} traditional tobacco`}
        </p>
      </div>

      {/* Unified Apple single-row control bar */}
      <div className="brands-unified-toolbar">
        <div
          className="apple-segmented-tabs"
          role="tablist"
          aria-label={tr(locale, "Brand directory tiers")}
        >
          {tierTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={tierTab === tab.id}
              className={tierTab === tab.id ? "is-selected" : undefined}
              onClick={() => setTierTab(tab.id)}
            >
              {tab[locale]}
            </button>
          ))}
        </div>

        <div className="brands-toolbar-controls">
          <label className="brands-inline-search">
            <Search size={15} aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={locale === "zh" ? "搜索品牌或国家..." : "Search brand or country..."}
              aria-label={tr(locale, "Filter brands")}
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

          <CustomSelect
            className="brands-format-custom-select"
            align="right"
            value={formatFilter}
            ariaLabel={tr(locale, "Product format")}
            onChange={(val) => setFormatFilter(val as FormatFilter)}
            options={formatOptions.map((option) => ({
              value: option.id,
              label: option[locale],
            }))}
          />
        </div>
      </div>

      {totalMatches === 0 ? (
        <EmptyState
          title="No matching brands."
          description="Try clearing the keyword or format filter."
          action={{ label: "Reset filters", href: "/brands" }}
        />
      ) : (
        <div className="brands-tier-stack">
          {sections
            .filter((section) => section.items.length > 0)
            .map((section) => (
              <section key={section.id} id={section.id} className="brands-tier-section">
                <div className="brands-tier-heading">
                  <h2>{BRAND_TIER_LABELS[section.id][locale]}</h2>
                  <span className="brands-tier-count tabular">{section.items.length}</span>
                </div>
                <div className="brand-gallery-grid">
                  {section.items.map((entry) => (
                    <BrandCard key={entry.brand.id} entry={entry} />
                  ))}
                </div>
              </section>
            ))}
        </div>
      )}
    </div>
  );
}
