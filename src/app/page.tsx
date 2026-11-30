"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Search } from "lucide-react";
import { resolveCategoryId } from "@/data/categories";
import { formats, resolveFormatId } from "@/data/formats";
import { brands, products } from "@/data/products";
import { homeMilestones, homeNews, milestoneKinds } from "@/data/home-updates";
import { confirmedCountryProfiles } from "@/lib/countries";
import { nicotineStrengthLabel } from "@/lib/catalog";
import {
  brandDirectoryEntries,
  consumerOralNicotineBrands,
  currentOralNicotineBrands,
  currentTobaccoBrands,
  getBrandDirectoryEntry,
  historicalArchiveBrands,
  nrtOralBrands,
  orderedCategories,
} from "@/lib/brands";
import { useLanguage } from "@/components/layout/language-provider";
import { localize, tr, type Locale } from "@/lib/i18n";
import { BrandCard } from "@/components/brands/brand-card";
import { ProductPicture } from "@/components/products/product-picture";
import { NewsGrid } from "@/components/news/news-grid";
import { HomeCoverageMap } from "@/components/home-coverage-map";
import type { Product } from "@/types/catalog";

const SHELF_BRAND_IDS = [
  "zyn",
  "velo",
  "on-plus",
  "zimo",
  "zar",
  "iceberg",
  "loop",
  "klint",
  "apres",
  "on",
  "lucy",
  "rogue",
  "nicorette",
] as const;

const STAGE_SPECIMEN_SLUGS = [
  "zyn-us-coolmint-1-5mg",
  "zyn-us-ultra-peppermint-frost-11mg",
  "on-plus-mint-6mg",
  "nicorette-uk-microtab-2mg-100",
  "general-sweden-white-portion",
] as const;

type HomeBrandTab = "all-oral" | "consumer" | "films-other" | "nrt";

function buildSpecimenMetrics(product: Product, locale: Locale): { label: string; value: string }[] {
  const format = formats.find((item) => item.id === resolveFormatId(product.formatId));
  const brand = brands.find((item) => item.id === product.brandId);
  const strength = nicotineStrengthLabel(product, locale);
  const rows: { label: string; value: string }[] = [];

  if (brand) rows.push({ label: tr(locale, "Brand"), value: brand.name });
  if (format) rows.push({ label: tr(locale, "Format"), value: format.name[locale] });
  if (strength) rows.push({ label: tr(locale, "Strength"), value: strength });

  const spec = product.specifications;
  if ("portionsPerCan" in spec && spec.portionsPerCan !== undefined) {
    rows.push({
      label: tr(locale, "Portions per can"),
      value: String(spec.portionsPerCan),
    });
  } else if ("unitsPerPack" in spec && spec.unitsPerPack !== undefined) {
    rows.push({
      label: tr(locale, "Units per pack"),
      value: String(spec.unitsPerPack),
    });
  } else if ("piecesPerPack" in spec && spec.piecesPerPack !== undefined) {
    rows.push({
      label: tr(locale, "Pieces per pack"),
      value: String(spec.piecesPerPack),
    });
  }

  return rows.slice(0, 4);
}

export default function Home() {
  const { locale } = useLanguage();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [brandTab, setBrandTab] = useState<HomeBrandTab>("all-oral");
  const timelineRef = useRef<HTMLDivElement>(null);
  const stageRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const shelfBrands = useMemo(
    () =>
      SHELF_BRAND_IDS.map((id) => getBrandDirectoryEntry(id)).filter(
        (entry): entry is NonNullable<typeof entry> => Boolean(entry),
      ),
    [],
  );

  const zynEntry = useMemo(() => getBrandDirectoryEntry("zyn"), []);
  const veloEntry = useMemo(() => getBrandDirectoryEntry("velo"), []);
  const zarEntry = useMemo(() => getBrandDirectoryEntry("zar"), []);
  const onPlusEntry = useMemo(() => getBrandDirectoryEntry("on-plus"), []);
  const zynHeroProduct = useMemo(
    () => products.find((p) => p.slug === "zyn-us-ultra-peppermint-frost-11mg"),
    [],
  );
  const veloHeroProduct = useMemo(
    () => products.find((p) => p.slug === "velo-plus-mint-6-mg"),
    [],
  );
  const zarHeroProduct = useMemo(
    () => products.find((p) => p.slug === "zar-airpouch-fresh-mint-6mg"),
    [],
  );
  const onPlusHeroProduct = useMemo(
    () => products.find((p) => p.slug === "on-plus-mint-6mg"),
    [],
  );

  const visibleHomeBrands = useMemo(() => {
    switch (brandTab) {
      case "consumer":
        return consumerOralNicotineBrands;
      case "films-other":
        return currentOralNicotineBrands.filter((entry) =>
          entry.formats.some((fmt) => fmt.id !== "pouch"),
        );
      case "nrt":
        return nrtOralBrands;
      default:
        return currentOralNicotineBrands;
    }
  }, [brandTab]);

  const stageSpecimens = useMemo(
    () =>
      STAGE_SPECIMEN_SLUGS.map((slug) => products.find((item) => item.slug === slug)).filter(
        (item): item is Product => Boolean(item && item.productImage),
      ),
    [],
  );

  const [activeStageSlug, setActiveStageSlug] = useState<string>(
    () => stageSpecimens[0]?.slug ?? "",
  );

  useEffect(() => {
    const nodes = stageRefs.current.filter((node): node is HTMLButtonElement => Boolean(node));
    if (!nodes.length || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const slug = (entry.target as HTMLElement).dataset.stageSlug;
            if (slug) setActiveStageSlug(slug);
          }
        }
      },
      { rootMargin: "-38% 0px -42% 0px", threshold: 0.1 },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [stageSpecimens.length]);

  const activeSpecimen =
    stageSpecimens.find((item) => item.slug === activeStageSlug) ?? stageSpecimens[0];

  const scrollHistory = (direction: number) => {
    const track = timelineRef.current;
    if (!track) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollBy({
      left: direction * track.clientWidth * 0.85,
      behavior: reduced ? "instant" : "smooth",
    });
  };

  function submitSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = query.trim();
    router.push(`/products${trimmed ? `?query=${encodeURIComponent(trimmed)}` : ""}`);
  }

  const brandTabs: { id: HomeBrandTab; en: string; zh: string; count: number }[] = [
    {
      id: "all-oral",
      en: "All Active",
      zh: "全部现行",
      count: currentOralNicotineBrands.length,
    },
    {
      id: "consumer",
      en: "Consumer & R&D",
      zh: "消费与研发",
      count: consumerOralNicotineBrands.length,
    },
    {
      id: "films-other",
      en: "Films, Gum & Solids",
      zh: "膜・胶基・含片",
      count: currentOralNicotineBrands.filter((entry) =>
        entry.formats.some((fmt) => fmt.id !== "pouch"),
      ).length,
    },
    {
      id: "nrt",
      en: "OTC NRT",
      zh: "医药 NRT",
      count: nrtOralBrands.length,
    },
  ];

  const historicalNicotineCount = historicalArchiveBrands.filter(
    (entry) => entry.subGroup === "historical-nicotine",
  ).length;
  const historicalTobaccoCount = historicalArchiveBrands.filter(
    (entry) => entry.subGroup === "historical-tobacco",
  ).length;
  const surveillanceCount = historicalArchiveBrands.filter(
    (entry) => entry.subGroup === "surveillance-archive",
  ).length;

  return (
    <div className="home-page">
      {/* Band 1: Apple Minimal Opening + Floating Product Shelf */}
      <section className="hero-section apple-hero">
        <div className="container hero-inner">
          <h1 className={locale === "zh" ? "hero-title-zh" : undefined}>
            {locale === "zh" ? (
              <>
                <span className="hero-phrase">口含尼古丁</span>
                <span className="hero-phrase">品牌档案。</span>
              </>
            ) : (
              "Oral Nicotine."
            )}
          </h1>

          <p className="hero-subtitle tabular">
            {locale === "zh"
              ? `${currentOralNicotineBrands.length} 个现行品牌 · ${products.length} 条真实规格`
              : `${currentOralNicotineBrands.length} active brands · ${products.length} specifications`}
          </p>

          <form className="hero-search" onSubmit={submitSearch} role="search">
            <Search size={18} aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={tr(locale, "Search brand, flavor, mg...")}
              aria-label={tr(locale, "Search products")}
            />
            <button type="submit" className="button button-primary hero-search-btn">
              {tr(locale, "Search")}
            </button>
          </form>
        </div>

        <div className="container">
          <nav
            className="apple-product-shelf"
            aria-label={tr(locale, "Featured oral nicotine brands")}
          >
            {shelfBrands.map((entry) => (
              <Link
                key={entry.brand.id}
                href={`/brands/${entry.brand.slug}`}
                className="apple-shelf-item"
              >
                <div className="apple-shelf-thumb">
                  {entry.representativeProduct && (
                    <ProductPicture product={entry.representativeProduct} />
                  )}
                </div>
                <span>{entry.brand.name}</span>
              </Link>
            ))}
          </nav>
        </div>
      </section>

      {/* Band 2: Flagship Apple Hardware Editorial Promos */}
      <section className="apple-promo-section" aria-label={tr(locale, "Flagship oral nicotine")}>
        <div className="container">
          <div className="apple-promo-grid">
            {zynHeroProduct && (
              <Link href="/brands/zyn" className="apple-promo-tile is-dark">
                <div className="apple-promo-copy">
                  <h2>ZYN</h2>
                  <p className="tabular">
                    {locale === "zh"
                      ? `${zynEntry?.strengthRange ? `${zynEntry.strengthRange.min}–${zynEntry.strengthRange.max} mg · ` : ""}${zynEntry?.products.length ?? 0} 款规格 · 瑞典`
                      : `${zynEntry?.strengthRange ? `${zynEntry.strengthRange.min}–${zynEntry.strengthRange.max} mg · ` : ""}${zynEntry?.products.length ?? 0} variants · Sweden`}
                  </p>
                  <span className="apple-promo-link">
                    {locale === "zh" ? "浏览 ZYN" : "Explore ZYN"}
                    <ArrowRight size={15} aria-hidden="true" />
                  </span>
                </div>
                <div className="apple-promo-stage">
                  <ProductPicture product={zynHeroProduct} />
                </div>
              </Link>
            )}

            {veloHeroProduct && (
              <Link href="/brands/velo" className="apple-promo-tile is-light">
                <div className="apple-promo-copy">
                  <h2>VELO</h2>
                  <p className="tabular">
                    {locale === "zh"
                      ? `${veloEntry?.strengthRange ? `${veloEntry.strengthRange.min}–${veloEntry.strengthRange.max} mg · ` : ""}${veloEntry?.products.length ?? 0} 款规格 · 瑞典起源`
                      : `${veloEntry?.strengthRange ? `${veloEntry.strengthRange.min}–${veloEntry.strengthRange.max} mg · ` : ""}${veloEntry?.products.length ?? 0} variants · Swedish origin`}
                  </p>
                  <span className="apple-promo-link">
                    {locale === "zh" ? "浏览 VELO" : "Explore VELO"}
                    <ArrowRight size={15} aria-hidden="true" />
                  </span>
                </div>
                <div className="apple-promo-stage">
                  <ProductPicture product={veloHeroProduct} />
                </div>
              </Link>
            )}

            {zarHeroProduct && (
              <Link href="/brands/zar" className="apple-promo-tile is-emerald-wash">
                <div className="apple-promo-copy">
                  <h2>ZAR AirPouch</h2>
                  <p className="tabular">
                    {locale === "zh"
                      ? `${zarEntry?.strengthRange ? `${zarEntry.strengthRange.min}–${zarEntry.strengthRange.max} mg · ` : ""}${zarEntry?.products.length ?? 0} 款规格 · 口含膜`
                      : `${zarEntry?.strengthRange ? `${zarEntry.strengthRange.min}–${zarEntry.strengthRange.max} mg · ` : ""}${zarEntry?.products.length ?? 0} variants · Oral Film`}
                  </p>
                  <span className="apple-promo-link">
                    {locale === "zh" ? "浏览 ZAR AirPouch" : "Explore ZAR AirPouch"}
                    <ArrowRight size={15} aria-hidden="true" />
                  </span>
                </div>
                <div className="apple-promo-stage">
                  <ProductPicture product={zarHeroProduct} />
                </div>
              </Link>
            )}

            {onPlusHeroProduct && (
              <Link href="/brands/on-plus" className="apple-promo-tile is-white-frame">
                <div className="apple-promo-copy">
                  <h2>on! PLUS</h2>
                  <p className="tabular">
                    {locale === "zh"
                      ? `${onPlusEntry?.strengthRange ? `${onPlusEntry.strengthRange.min}–${onPlusEntry.strengthRange.max} mg · ` : ""}${onPlusEntry?.products.length ?? 0} 款规格 · 美国`
                      : `${onPlusEntry?.strengthRange ? `${onPlusEntry.strengthRange.min}–${onPlusEntry.strengthRange.max} mg · ` : ""}${onPlusEntry?.products.length ?? 0} variants · United States`}
                  </p>
                  <span className="apple-promo-link">
                    {locale === "zh" ? "浏览 on! PLUS" : "Explore on! PLUS"}
                    <ArrowRight size={15} aria-hidden="true" />
                  </span>
                </div>
                <div className="apple-promo-stage">
                  <ProductPicture product={onPlusHeroProduct} />
                </div>
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Band 3: Complete Active Oral Nicotine Brand Matrix (24 Active Brands) */}
      <section className="home-section home-brands-band">
        <div className="container">
          <div className="home-section-head">
            <h2>{locale === "zh" ? "全部现行口含尼古丁品牌" : "Active Oral Nicotine"}</h2>
            <Link href="/brands" className="section-more-link">
              {locale === "zh"
                ? `全部 ${brandDirectoryEntries.length} 品牌`
                : `All ${brandDirectoryEntries.length} brands`}
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div
            className="home-brand-filter-tabs"
            role="tablist"
            aria-label={tr(locale, "Brand groups")}
          >
            {brandTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={brandTab === tab.id}
                className={`hero-jump-chip${brandTab === tab.id ? " is-selected" : ""}`}
                onClick={() => setBrandTab(tab.id)}
              >
                {tab[locale]} <span className="tabular">{tab.count}</span>
              </button>
            ))}
          </div>

          <div className="brand-gallery-grid brand-gallery-grid-four">
            {visibleHomeBrands.map((entry) => (
              <BrandCard key={entry.brand.id} entry={entry} />
            ))}
          </div>
        </div>
      </section>

      {/* Band 4: Obsidian Sticky Cutout Comparison Stage */}
      {activeSpecimen && (
        <section className="obsidian-stage-section" aria-label={tr(locale, "Dosage & format stage")}>
          <div className="container">
            <div className="obsidian-stage-head" data-scroll-reveal>
              <h2>{locale === "zh" ? "剂型结构对照" : "Dosage & Form"}</h2>
            </div>

            <div className="obsidian-stage-grid">
              <div className="obsidian-sticky-col">
                <div className="obsidian-spotlight-frame">
                  <div className="obsidian-spotlight-glow" aria-hidden="true" />

                  <div className="obsidian-spotlight-media">
                    <ProductPicture key={activeSpecimen.slug} product={activeSpecimen} />
                  </div>

                  <div className="obsidian-spotlight-copy">
                    <h3>{activeSpecimen.productName}</h3>
                    <dl className="obsidian-telemetry-grid">
                      {buildSpecimenMetrics(activeSpecimen, locale).map((row) => (
                        <div key={row.label}>
                          <dt>{row.label}</dt>
                          <dd>{row.value}</dd>
                        </div>
                      ))}
                    </dl>
                    <div className="obsidian-action-row">
                      <Link
                        href={`/products/${activeSpecimen.slug}`}
                        className="obsidian-monograph-link"
                      >
                        <span>{tr(locale, "Open product sheet")}</span>
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </Link>
                      <Link
                        href={`/brands/${activeSpecimen.brandId}`}
                        className="obsidian-brand-link"
                      >
                        <span>{brands.find((b) => b.id === activeSpecimen.brandId)?.name}</span>
                        <ArrowRight size={14} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              <div className="obsidian-chapters-col" role="list">
                {stageSpecimens.map((item, idx) => {
                  const isActive = item.slug === activeSpecimen.slug;
                  const format = formats.find((f) => f.id === resolveFormatId(item.formatId));
                  const strength = nicotineStrengthLabel(item, locale);

                  return (
                    <button
                      key={item.slug}
                      ref={(el) => {
                        stageRefs.current[idx] = el;
                      }}
                      type="button"
                      data-stage-slug={item.slug}
                      className={`obsidian-chapter-card${isActive ? " is-active" : ""}`}
                      onClick={() => setActiveStageSlug(item.slug)}
                      aria-pressed={isActive}
                    >
                      <div className="obsidian-chapter-top">
                        <span className="obsidian-chapter-index">0{idx + 1}</span>
                        <span className="obsidian-chapter-format">{format?.name[locale]}</span>
                      </div>
                      <h3>{item.productName}</h3>
                      {strength && <p className="obsidian-chapter-strength">{strength}</p>}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Band 5: Quiet Architectural 3-Column Directory (Tobacco, Categories, Historical Archives) */}
      <section className="home-section apple-directory-band">
        <div className="container">
          <div className="apple-directory-columns" data-scroll-reveal>
            <div className="apple-directory-col">
              <div className="apple-directory-head">
                <h3>
                  {locale === "zh" ? "传统口含烟草" : "Oral Smokeless Tobacco"}
                </h3>
                <Link href="/brands#oral-tobacco">
                  {currentTobaccoBrands.length} <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
              <ul className="apple-directory-list">
                {currentTobaccoBrands.map((entry) => (
                  <li key={entry.brand.id}>
                    <Link href={`/brands/${entry.brand.slug}`}>
                      <span>{entry.brand.name}</span>
                      <span className="tabular">{entry.products.length}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="apple-directory-col">
              <div className="apple-directory-head">
                <h3>{tr(locale, "Product categories")}</h3>
                <Link href="/categories">
                  {orderedCategories.length} <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
              <ul className="apple-directory-list">
                {orderedCategories.map((category) => {
                  const count = products.filter(
                    (item) => resolveCategoryId(item.categoryId) === category.id,
                  ).length;
                  return (
                    <li key={category.id}>
                      <Link href={`/categories/${category.slug}`}>
                        <span>{category.name[locale]}</span>
                        <span className="tabular">{count}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="apple-directory-col">
              <div className="apple-directory-head">
                <h3>
                  {locale === "zh" ? "历史与停售档案" : "Discontinued & Historical"}
                </h3>
                <Link href="/brands#historical-archive">
                  {historicalArchiveBrands.length} <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
              <ul className="apple-directory-list">
                <li>
                  <Link href="/brands#historical-archive">
                    <span>
                      {locale === "zh"
                        ? "已撤市与历史口含尼古丁"
                        : "Historical Oral Nicotine"}
                    </span>
                    <span className="tabular">{historicalNicotineCount}</span>
                  </Link>
                </li>
                <li>
                  <Link href="/brands#historical-archive">
                    <span>
                      {locale === "zh"
                        ? "已停产及美日历史烟草"
                        : "Discontinued US & JP Tobacco"}
                    </span>
                    <span className="tabular">{historicalTobaccoCount}</span>
                  </Link>
                </li>
                <li>
                  <Link href="/brands#historical-archive">
                    <span>
                      {locale === "zh"
                        ? "2019 孟买科研采样档案"
                        : "Mumbai 2019 Research Registry"}
                    </span>
                    <span className="tabular">{surveillanceCount}</span>
                  </Link>
                </li>
                <li>
                  <Link href="/products?recordKind=historical">
                    <span>
                      {locale === "zh" ? "筛选全部历史记录" : "Browse historical records"}
                    </span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Band 6: 1822–2026 History & Global Coverage */}
      <section className="home-section home-timeline-section">
        <div className="container">
          <div className="home-section-head" data-scroll-reveal>
            <h2>
              {tr(locale, "History & milestones")}{" "}
              <small className="home-head-meta tabular">1822–2026</small>
            </h2>
            <div className="timeline-controls">
              <button
                type="button"
                aria-label={tr(locale, "Earlier events")}
                onClick={() => scrollHistory(-1)}
              >
                <ArrowLeft size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label={tr(locale, "Later events")}
                onClick={() => scrollHistory(1)}
              >
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="timeline-shell">
            <div
              ref={timelineRef}
              className="timeline-scroll"
              tabIndex={0}
              role="region"
              aria-label={tr(locale, "Oral product milestones")}
            >
              <ol className="timeline-track">
                {homeMilestones.map((item) => (
                  <li className="timeline-item" key={item.id}>
                    <time dateTime={item.date}>{localize(locale, item.dateLabel)}</time>
                    <span className="timeline-node" aria-hidden="true" />
                    <span className="timeline-kind">
                      {localize(locale, milestoneKinds[item.kind])}
                    </span>
                    <h3>{localize(locale, item.title)}</h3>
                    <p>{localize(locale, item.description)}</p>
                    <a href={item.source} target="_blank" rel="noreferrer">
                      {item.publisher} <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ol>
            </div>
            <div className="timeline-progress-track" aria-hidden="true">
              <span className="timeline-progress-fill" />
            </div>
          </div>
        </div>
      </section>

      <section className="home-section home-coverage-band">
        <div className="container">
          <div className="home-section-head" data-scroll-reveal>
            <h2>
              {tr(locale, "Global coverage & updates")}{" "}
              <small className="home-head-meta tabular">
                {confirmedCountryProfiles.length} {tr(locale, "Brand countries")}
              </small>
            </h2>
            <div className="home-band-links">
              <Link href="/countries" className="section-more-link">
                {tr(locale, "Countries")}
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link href="/news" className="section-more-link">
                {tr(locale, "Updates")}
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="home-coverage-split" data-scroll-reveal>
            <div className="home-coverage-map-col">
              <HomeCoverageMap locale={locale} />
            </div>
            <div className="home-coverage-news-col">
              <NewsGrid items={homeNews.slice(0, 3)} locale={locale} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
