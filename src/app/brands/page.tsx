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

  const consumer = filterList(consumerOralNicotineBrands);
  const nrt = filterList(nrtOralBrands);
  const tobacco = filterList(currentTobaccoBrands);
  const historicalNicotine = filterList(
    historicalArchiveBrands.filter((entry) => entry.subGroup === "historical-nicotine"),
  );
  const historicalTobacco = filterList(
    historicalArchiveBrands.filter((entry) => entry.subGroup === "historical-tobacco"),
  );
  const surveillanceArchive = filterList(
    historicalArchiveBrands.filter((entry) => entry.subGroup === "surveillance-archive"),
  );

  const totalMatches =
    consumer.length +
    nrt.length +
    tobacco.length +
    historicalNicotine.length +
    historicalTobacco.length +
    surveillanceArchive.length;

  const formatOptions: { id: FormatFilter; en: string; zh: string }[] = [
    { id: "all", en: "All", zh: "全部" },
    { id: "pouch", en: "Pouches", zh: "袋装" },
    { id: "film", en: "Films", zh: "口含膜" },
    { id: "gum-lozenge", en: "Gum & Lozenges", zh: "口香糖与含片" },
    { id: "other", en: "Other", zh: "其他" },
  ];

  return (
    <div className="container page-shell">
      <Breadcrumb items={[{ label: "Brands" }]} />

      <div className="page-heading brands-directory-head">
        <h1>{tr(locale, "Brands")}</h1>
        <p className="tabular">
          {locale === "zh"
            ? `${consumerOralNicotineBrands.length + nrtOralBrands.length} 现行口含尼古丁 · ${currentTobaccoBrands.length} 传统口含烟草 · ${historicalArchiveBrands.length} 历史与停售档案`
            : `${consumerOralNicotineBrands.length + nrtOralBrands.length} Oral Nicotine · ${currentTobaccoBrands.length} Oral Tobacco · ${historicalArchiveBrands.length} Archived`}
        </p>

        <nav className="page-jump-links" aria-label={tr(locale, "Brand directory tiers")}>
          <a href="#oral-nicotine">
            {locale === "zh"
              ? `口含尼古丁 (${consumerOralNicotineBrands.length})`
              : `Oral Nicotine (${consumerOralNicotineBrands.length})`}
          </a>
          <a href="#oral-nrt">
            {locale === "zh"
              ? `医药 NRT (${nrtOralBrands.length})`
              : `OTC NRT (${nrtOralBrands.length})`}
          </a>
          <a href="#oral-tobacco">
            {locale === "zh"
              ? `口含烟草 (${currentTobaccoBrands.length})`
              : `Oral Tobacco (${currentTobaccoBrands.length})`}
          </a>
          <a href="#historical-archive">
            {locale === "zh"
              ? `历史档案 (${historicalArchiveBrands.length})`
              : `Archive (${historicalArchiveBrands.length})`}
          </a>
        </nav>
      </div>

      <div className="brands-filter-bar">
        <label className="brands-search-box">
          <Search size={17} aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={
              locale === "zh" ? "筛选品牌、国家或剂型..." : "Filter brands, formats..."
            }
            aria-label={tr(locale, "Filter brands")}
          />
          {query && (
            <button
              type="button"
              className="brands-search-clear"
              onClick={() => setQuery("")}
              aria-label={tr(locale, "Clear all")}
            >
              <X size={14} aria-hidden="true" />
            </button>
          )}
        </label>

        <div className="brands-format-pills" role="group" aria-label={tr(locale, "Product format")}>
          {formatOptions.map((option) => (
            <button
              key={option.id}
              type="button"
              className={`hero-jump-chip${formatFilter === option.id ? " is-selected" : ""}`}
              aria-pressed={formatFilter === option.id}
              onClick={() => setFormatFilter(option.id)}
            >
              {option[locale]}
            </button>
          ))}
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
                <h2>
                  {locale === "zh" ? "口含尼古丁品牌" : "Oral Nicotine"}
                </h2>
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
                <h2>{locale === "zh" ? "历史与停售档案" : "Discontinued & Historical Archive"}</h2>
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
                  <h3>{locale === "zh" ? "美／日历史口含烟草" : "Historical Oral Tobacco (US / JP)"}</h3>
                  <div className="brand-gallery-grid">
                    {historicalTobacco.map((entry) => (
                      <BrandCard key={entry.brand.id} entry={entry} />
                    ))}
                  </div>
                </div>
              )}

              {surveillanceArchive.length > 0 && (
                <div className="archive-subblock">
                  <h3>
                    {locale === "zh"
                      ? `2019 孟买市场抽样索引 (${surveillanceArchive.length})`
                      : `Mumbai 2019 Surveillance Index (${surveillanceArchive.length})`}
                  </h3>
                  <div className="surveillance-archive-grid">
                    {surveillanceArchive.map((entry) => (
                      <Link
                        key={entry.brand.id}
                        href={`/brands/${entry.brand.slug}`}
                        className="surveillance-archive-row"
                      >
                        <div>
                          <strong>{entry.brand.name}</strong>
                          <span>
                            {entry.products[0]?.subcategory ?? entry.formats[0]?.name[locale]}
                          </span>
                        </div>
                        <span className="surveillance-row-meta tabular">
                          {entry.products.length}
                          <ArrowUpRight size={14} aria-hidden="true" />
                        </span>
                      </Link>
                    ))}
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
