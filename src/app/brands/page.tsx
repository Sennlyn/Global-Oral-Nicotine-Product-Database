"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight, Search, X } from "lucide-react";
import { BrandCard } from "@/components/brands/brand-card";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { EmptyState } from "@/components/ui/empty-state";
import { useLanguage } from "@/components/layout/language-provider";
import {
  brandDirectoryEntries,
  consumerOralNicotineBrands,
  currentTobaccoBrands,
  historicalArchiveBrands,
  nrtOralBrands,
  type BrandDirectoryEntry,
} from "@/lib/brands";
import { tr } from "@/lib/i18n";

type BrandTierTab = "all" | "oral-nicotine" | "oral-nrt" | "oral-tobacco" | "archive";
type FormatFilter = "all" | "pouch" | "film" | "gum-lozenge" | "other";

const INITIAL_LEDGER_ROWS = 10;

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
  const [showAllSurveillance, setShowAllSurveillance] = useState(false);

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

  const consumer = tierTab === "all" || tierTab === "oral-nicotine" ? filterList(consumerOralNicotineBrands) : [];
  const nrt = tierTab === "all" || tierTab === "oral-nrt" ? filterList(nrtOralBrands) : [];
  const tobacco = tierTab === "all" || tierTab === "oral-tobacco" ? filterList(currentTobaccoBrands) : [];
  const historicalNicotine =
    tierTab === "all" || tierTab === "archive"
      ? filterList(historicalArchiveBrands.filter((entry) => entry.subGroup === "historical-nicotine"))
      : [];
  const historicalTobacco =
    tierTab === "all" || tierTab === "archive"
      ? filterList(historicalArchiveBrands.filter((entry) => entry.subGroup === "historical-tobacco"))
      : [];
  const surveillanceArchive =
    tierTab === "all" || tierTab === "archive"
      ? filterList(historicalArchiveBrands.filter((entry) => entry.subGroup === "surveillance-archive"))
      : [];

  const totalMatches =
    consumer.length +
    nrt.length +
    tobacco.length +
    historicalNicotine.length +
    historicalTobacco.length +
    surveillanceArchive.length;

  const isExpanded = showAllSurveillance || Boolean(query.trim());
  const visibleSurveillance = isExpanded
    ? surveillanceArchive
    : surveillanceArchive.slice(0, INITIAL_LEDGER_ROWS);

  const tierTabs: { id: BrandTierTab; en: string; zh: string }[] = [
    { id: "all", en: "All", zh: "全部" },
    { id: "oral-nicotine", en: "Oral Nicotine", zh: "口含尼古丁" },
    { id: "oral-nrt", en: "OTC NRT", zh: "医药 NRT" },
    { id: "oral-tobacco", en: "Oral Tobacco", zh: "口含烟草" },
    { id: "archive", en: "Archive", zh: "历史档案" },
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
            ? `${brandDirectoryEntries.length} 个品牌 · ${consumerOralNicotineBrands.length + nrtOralBrands.length} 现行 · ${currentTobaccoBrands.length} 传统烟草 · ${historicalArchiveBrands.length} 历史档案`
            : `${brandDirectoryEntries.length} brands · ${consumerOralNicotineBrands.length + nrtOralBrands.length} active · ${currentTobaccoBrands.length} tobacco · ${historicalArchiveBrands.length} archived`}
        </p>
      </div>

      {/* Unified Apple single-row control bar: segmented tier selector + inline search & format dropdown */}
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

          <select
            className="brands-format-select"
            value={formatFilter}
            aria-label={tr(locale, "Product format")}
            onChange={(event) => setFormatFilter(event.target.value as FormatFilter)}
          >
            {formatOptions.map((option) => (
              <option key={option.id} value={option.id}>
                {option[locale]}
              </option>
            ))}
          </select>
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
          {consumer.length > 0 && (
            <section id="oral-nicotine" className="brands-tier-section">
              <div className="brands-tier-heading">
                <h2>{locale === "zh" ? "口含尼古丁品牌" : "Oral Nicotine"}</h2>
                <span className="brands-tier-count tabular">{consumer.length}</span>
              </div>
              <div className="brand-gallery-grid">
                {consumer.map((entry) => (
                  <BrandCard key={entry.brand.id} entry={entry} />
                ))}
              </div>
            </section>
          )}

          {nrt.length > 0 && (
            <section id="oral-nrt" className="brands-tier-section">
              <div className="brands-tier-heading">
                <h2>{locale === "zh" ? "医药 NRT 品牌" : "Medicated Oral NRT"}</h2>
                <span className="brands-tier-count tabular">{nrt.length}</span>
              </div>
              <div className="brand-gallery-grid">
                {nrt.map((entry) => (
                  <BrandCard key={entry.brand.id} entry={entry} />
                ))}
              </div>
            </section>
          )}

          {tobacco.length > 0 && (
            <section id="oral-tobacco" className="brands-tier-section">
              <div className="brands-tier-heading">
                <h2>{locale === "zh" ? "传统口含烟草" : "Oral Smokeless Tobacco"}</h2>
                <span className="brands-tier-count tabular">{tobacco.length}</span>
              </div>
              <div className="brand-gallery-grid">
                {tobacco.map((entry) => (
                  <BrandCard key={entry.brand.id} entry={entry} />
                ))}
              </div>
            </section>
          )}

          {(historicalNicotine.length > 0 ||
            historicalTobacco.length > 0 ||
            surveillanceArchive.length > 0) && (
            <section id="historical-archive" className="brands-tier-section is-archive-zone">
              <div className="brands-tier-heading">
                <h2>
                  {locale === "zh" ? "历史与停售档案" : "Discontinued & Historical Archive"}
                </h2>
                <span className="brands-tier-count tabular">
                  {historicalNicotine.length + historicalTobacco.length + surveillanceArchive.length}
                </span>
              </div>

              {historicalNicotine.length > 0 && (
                <div className="archive-subblock">
                  <h3>{locale === "zh" ? "历史口含尼古丁" : "Historical Oral Nicotine"}</h3>
                  <div className="brand-gallery-grid">
                    {historicalNicotine.map((entry) => (
                      <BrandCard key={entry.brand.id} entry={entry} />
                    ))}
                  </div>
                </div>
              )}

              {historicalTobacco.length > 0 && (
                <div className="archive-subblock">
                  <h3>
                    {locale === "zh"
                      ? "美／日历史口含烟草"
                      : "Historical Oral Tobacco (US / JP)"}
                  </h3>
                  <div className="brand-gallery-grid">
                    {historicalTobacco.map((entry) => (
                      <BrandCard key={entry.brand.id} entry={entry} />
                    ))}
                  </div>
                </div>
              )}

              {surveillanceArchive.length > 0 && (
                <div className="archive-subblock">
                  <div className="archive-ledger-panel">
                    <div className="archive-ledger-head">
                      <div>
                        <h3>
                          {locale === "zh"
                            ? "2019 孟买市场采样索引"
                            : "Mumbai 2019 Surveillance Index"}
                        </h3>
                        <p>
                          {locale === "zh"
                            ? "学术研究记录的 2019 年印度孟买零售无烟烟草采样，按品牌归档。"
                            : "Smokeless tobacco retail samples documented in Mumbai in 2019, indexed by brand."}
                        </p>
                      </div>
                      <span className="brands-tier-count tabular">
                        {surveillanceArchive.length}
                      </span>
                    </div>

                    <div className="archive-table-scroll">
                      <table className="archive-ledger-table">
                        <thead>
                          <tr>
                            <th>{tr(locale, "Brand")}</th>
                            <th>{tr(locale, "Category")}</th>
                            <th className="is-num">{tr(locale, "Records")}</th>
                            <th className="is-action" aria-hidden="true" />
                          </tr>
                        </thead>
                        <tbody>
                          {visibleSurveillance.map((entry) => (
                            <tr key={entry.brand.id}>
                              <td>
                                <Link href={`/brands/${entry.brand.slug}`} className="ledger-row-link">
                                  {entry.brand.name}
                                </Link>
                              </td>
                              <td className="ledger-muted">
                                {entry.products[0]?.subcategory ?? entry.formats[0]?.name[locale]}
                              </td>
                              <td className="is-num tabular">{entry.products.length}</td>
                              <td className="is-action">
                                <Link
                                  href={`/brands/${entry.brand.slug}`}
                                  aria-label={entry.brand.name}
                                  className="ledger-arrow-link"
                                >
                                  <ArrowUpRight size={14} aria-hidden="true" />
                                </Link>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {surveillanceArchive.length > INITIAL_LEDGER_ROWS && !query.trim() && (
                      <div className="archive-ledger-foot">
                        <button
                          type="button"
                          className="button button-secondary"
                          onClick={() => setShowAllSurveillance((prev) => !prev)}
                        >
                          {showAllSurveillance
                            ? tr(locale, "Collapse")
                            : `${tr(locale, "Show all")} ${surveillanceArchive.length}`}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </section>
          )}
        </div>
      )}
    </div>
  );
}
