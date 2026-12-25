"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Search } from "lucide-react";
import { resolveCategoryId } from "@/data/categories";
import { formats, resolveFormatId } from "@/data/formats";
import { brands, products } from "@/data/products";
import { homeMilestones, homeNews } from "@/data/home-updates";
import { rdTrends } from "@/data/rd-trends";
import { confirmedCountryProfiles } from "@/lib/countries";
import { nicotineStrengthLabel } from "@/lib/catalog";
import {
  brandDirectoryEntries,
  classicBrands,
  currentOralNicotineBrands,
  emergingBrands,
  getBrandDirectoryEntry,
  orderedCategories,
  pharmaBrands,
  traditionalTobaccoBrands,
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
  "on",
  "rogue",
  "on-plus",
  "zimo",
  "zar",
  "iceberg",
  "loop",
  "klint",
  "apres",
  "lucy",
  "nicorette",
] as const;

const STAGE_SPECIMEN_SLUGS = [
  "zyn-us-coolmint-1-5mg",
  "on-citrus-4-mg",
  "velo-plus-mint-6-mg",
  "rogue-wintergreen-6-mg",
  "on-plus-mint-6mg",
  "zyn-us-ultra-peppermint-frost-11mg",
  "fre-mint-12-mg",
  "velo-bright-spearmint-14-mg",
  "nordic-spirit-icy-peppermint-max",
  "lucy-gum-berry-citrus-4-mg",
  "nicorette-uk-fruit-lozenge-2mg-40",
  "nicorette-uk-microtab-2mg-100",
  "general-sweden-white-portion",
  "grov-sweden-original-portion",
] as const;

const ALL_FEATURED_IDS = [
  "zyn",
  "velo",
  "on",
  "rogue",
  "perlz",
  "nic-nac",
  "zar",
  "dzrt",
] as const;

const CLASSIC_HOME_IDS = [
  "zyn",
  "velo",
  "on",
  "rogue",
  "on-plus",
  "loop",
  "klint",
  "skruf-superwhite",
] as const;

const EMERGING_HOME_IDS = [
  "perlz",
  "nic-nac",
  "zar",
  "dzrt",
  "klar",
  "noat",
  "ubbs",
  "zimo",
] as const;

type HomeBrandTab = "all" | "classic" | "emerging" | "pharma" | "traditional-tobacco";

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
  const [brandTab, setBrandTab] = useState<HomeBrandTab>("all");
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
  const onEntry = useMemo(() => getBrandDirectoryEntry("on"), []);
  const rogueEntry = useMemo(() => getBrandDirectoryEntry("rogue"), []);
  const zynHeroProduct = useMemo(
    () => products.find((p) => p.slug === "zyn-us-ultra-peppermint-frost-11mg"),
    [],
  );
  const veloHeroProduct = useMemo(
    () => products.find((p) => p.slug === "velo-plus-mint-6-mg"),
    [],
  );
  const onHeroProduct = useMemo(
    () => products.find((p) => p.slug === "on-citrus-4-mg"),
    [],
  );
  const rogueHeroProduct = useMemo(
    () => products.find((p) => p.slug === "rogue-wintergreen-6-mg"),
    [],
  );

  const visibleHomeBrands = useMemo(() => {
    const pick = (ids: readonly string[]) =>
      ids
        .map((id) => getBrandDirectoryEntry(id))
        .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry));
    switch (brandTab) {
      case "classic":
        return pick(CLASSIC_HOME_IDS);
      case "emerging":
        return pick(EMERGING_HOME_IDS);
      case "pharma":
        return pharmaBrands.slice(0, 8);
      case "traditional-tobacco":
        return traditionalTobaccoBrands.slice(0, 8);
      default:
        return pick(ALL_FEATURED_IDS);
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
      { rootMargin: "-34% 0px -46% 0px", threshold: 0.1 },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [stageSpecimens.length]);

  const activeSpecimen =
    stageSpecimens.find((item) => item.slug === activeStageSlug) ?? stageSpecimens[0];

  const scrollHistory = (direction: number) => {
    const track = timelineRef.current;
    if (!track) return;
    track.scrollBy({
      left: direction * track.clientWidth * 0.85,
      behavior: "auto",
    });
  };

  function submitSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = query.trim();
    router.push(`/products${trimmed ? `?query=${encodeURIComponent(trimmed)}` : ""}`);
  }

  const brandTabs: { id: HomeBrandTab; en: string; zh: string }[] = [
    { id: "all", en: "All Categories", zh: "全部分类" },
    { id: "classic", en: "Classics", zh: "经典品牌" },
    { id: "emerging", en: "Emerging & Popular", zh: "新兴热门" },
    { id: "pharma", en: "Pharmaceutical / NRT", zh: "医药相关" },
    { id: "traditional-tobacco", en: "Traditional Oral Tobacco", zh: "传统口含烟草" },
  ];

  return (
    <div className="home-page">
      {/* Band 1: Apple Minimal Opening + Floating Product Shelf */}
      <section className="hero-section apple-hero">
        <div className="container hero-inner">
          <h1 className={locale === "zh" ? "hero-title-zh" : undefined}>
            {locale === "zh" ? (
              <>
                <span className="hero-phrase">口含尼古丁</span>
                <span className="hero-phrase">全球图鉴</span>
              </>
            ) : (
              "Oral Nicotine"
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

            {onHeroProduct && (
              <Link href="/brands/on" className="apple-promo-tile is-white-frame">
                <div className="apple-promo-copy">
                  <h2>on!</h2>
                  <p className="tabular">
                    {locale === "zh"
                      ? `${onEntry?.strengthRange ? `${onEntry.strengthRange.min}–${onEntry.strengthRange.max} mg · ` : ""}${onEntry?.products.length ?? 0} 款规格 · 袋装`
                      : `${onEntry?.strengthRange ? `${onEntry.strengthRange.min}–${onEntry.strengthRange.max} mg · ` : ""}${onEntry?.products.length ?? 0} variants · Pouch`}
                  </p>
                  <span className="apple-promo-link">
                    {locale === "zh" ? "浏览 on!" : "Explore on!"}
                    <ArrowRight size={15} aria-hidden="true" />
                  </span>
                </div>
                <div className="apple-promo-stage">
                  <ProductPicture product={onHeroProduct} />
                </div>
              </Link>
            )}

            {rogueHeroProduct && (
              <Link href="/brands/rogue" className="apple-promo-tile is-emerald-wash">
                <div className="apple-promo-copy">
                  <h2>Rogue</h2>
                  <p className="tabular">
                    {locale === "zh"
                      ? `${rogueEntry?.strengthRange ? `${rogueEntry.strengthRange.min}–${rogueEntry.strengthRange.max} mg · ` : ""}${rogueEntry?.products.length ?? 0} 款规格 · 袋装`
                      : `${rogueEntry?.strengthRange ? `${rogueEntry.strengthRange.min}–${rogueEntry.strengthRange.max} mg · ` : ""}${rogueEntry?.products.length ?? 0} variants · Pouch`}
                  </p>
                  <span className="apple-promo-link">
                    {locale === "zh" ? "浏览 Rogue" : "Explore Rogue"}
                    <ArrowRight size={15} aria-hidden="true" />
                  </span>
                </div>
                <div className="apple-promo-stage">
                  <ProductPicture product={rogueHeroProduct} />
                </div>
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Band 3: Curated Classic & Emerging Oral Nicotine Brands */}
      <section className="home-section home-brands-band">
        <div className="container">
          <div className="home-section-head">
            <h2>{locale === "zh" ? "精选品牌" : "Featured Brands"}</h2>
            <Link href="/brands" className="section-more-link">
              {locale === "zh"
                ? `全部 ${brandDirectoryEntries.length} 品牌`
                : `All ${brandDirectoryEntries.length} brands`}
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div
            className="apple-segmented-tabs"
            role="tablist"
            aria-label={tr(locale, "Brand groups")}
          >
            {brandTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={brandTab === tab.id}
                className={brandTab === tab.id ? "is-selected" : undefined}
                onClick={() => setBrandTab(tab.id)}
              >
                {tab[locale]}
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
                        <span className="obsidian-chapter-index">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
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

      {/* Band 5: Quiet Architectural 3-Column Directory (Formats & Categories First, Tobacco/Archive & Catalog After) */}
      <section className="home-section apple-directory-band">
        <div className="container">
          <div className="apple-directory-columns" data-scroll-reveal>
            <div className="apple-directory-col">
              <div className="apple-directory-head">
                <h3>{tr(locale, "Physical forms")}</h3>
                <Link href="/formats">
                  {formats.length} <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
              <ul className="apple-directory-list">
                {formats.slice(0, 8).map((format) => {
                  const count = products.filter(
                    (item) => resolveFormatId(item.formatId) === format.id,
                  ).length;
                  return (
                    <li key={format.id}>
                      <Link href={`/formats/${format.slug}`}>
                        <span>{format.name[locale]}</span>
                        <span className="tabular">{count}</span>
                      </Link>
                    </li>
                  );
                })}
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
                  {locale === "zh" ? "品牌分组与总库" : "Brands, Policy & Catalog"}
                </h3>
                <Link href="/brands">
                  {brandDirectoryEntries.length}{" "}
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
              <ul className="apple-directory-list">
                <li>
                  <Link href="/brands#classic">
                    <span>{tr(locale, "Classics")}</span>
                    <span className="tabular">{classicBrands.length}</span>
                  </Link>
                </li>
                <li>
                  <Link href="/brands#emerging">
                    <span>{tr(locale, "Emerging & Popular")}</span>
                    <span className="tabular">{emergingBrands.length}</span>
                  </Link>
                </li>
                <li>
                  <Link href="/brands#traditional-tobacco">
                    <span>{tr(locale, "Traditional Oral Tobacco")}</span>
                    <span className="tabular">{traditionalTobaccoBrands.length}</span>
                  </Link>
                </li>
                <li>
                  <Link href="/countries#regulations">
                    <span>{tr(locale, "Countries & Policy")}</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <Link href="/products">
                    <span>{locale === "zh" ? "浏览全部产品规格" : "Full Product Catalog"}</span>
                    <span className="tabular">{products.length}</span>
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Band 6: 2026–1822 History (Newest Left) & Global Coverage */}
      <section className="home-section home-timeline-section">
        <div className="container">
          <div className="home-section-head" data-scroll-reveal>
            <h2>
              {tr(locale, "History & milestones")}{" "}
              <small className="home-head-meta tabular">2026–1822</small>
            </h2>
            <div className="timeline-controls">
              <button
                type="button"
                aria-label={tr(locale, "Newer events")}
                onClick={() => scrollHistory(-1)}
              >
                <ArrowLeft size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label={tr(locale, "Earlier events")}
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

      {/* Band 7: Future R&D Trend Analysis (right before Global coverage & updates) */}
      <section className="home-section home-trends-band" aria-labelledby="home-rd-trends-heading">
        <div className="container">
          <div className="home-section-head" data-scroll-reveal>
            <h2 id="home-rd-trends-heading">
              {locale === "zh" ? "未来研发趋势分析" : "Future R&D trends"}
            </h2>
            <Link href="/news#ai-rd-heading" className="section-more-link">
              {locale === "zh" ? "查看完整研判与依据" : "Full analysis & evidence"}
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="home-trends-grid" data-scroll-reveal>
            {rdTrends.map((trend) => (
              <article key={trend.id} className="home-trend-item">
                <h3>{trend.title[locale]}</h3>
                <p>{trend.body[locale]}</p>
                <div className="home-trend-footer">
                  <span className="home-trend-signal">{trend.signal[locale]}</span>
                  <Link href={trend.link.href} className="home-trend-link">
                    {trend.link[locale]}
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <p className="home-trends-disclaimer">
            {locale === "zh"
              ? "基于公开产品形态、专利文献与监管限值综合研判，不构成企业未公开路线图或健康声明。"
              : "Synthesized from public product formats, patents, literature, and regulatory caps; not corporate roadmaps or health claims."}
          </p>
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
