"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Search } from "lucide-react";
import { categories, resolveCategoryId } from "@/data/categories";
import { formats, resolveFormatId } from "@/data/formats";
import { brands, products } from "@/data/products";
import { confirmedCountryProfiles } from "@/lib/countries";
import { homeMilestones, homeNews, milestoneKinds } from "@/data/home-updates";
import { nicotineStrengthLabel } from "@/lib/catalog";
import { publicAssetPath } from "@/lib/public-path";
import { useLanguage } from "@/components/layout/language-provider";
import { localize, tr, type Locale } from "@/lib/i18n";
import { CategoryCard } from "@/components/categories/category-card";
import { NewsGrid } from "@/components/news/news-grid";
import { HomeCoverageMap } from "@/components/home-coverage-map";
import type { Product } from "@/types/catalog";

const HERO_SPECIMEN_SLUGS = [
  "zyn-us-coolmint-1-5mg",
  "on-plus-mint-6mg",
  "zyn-us-ultra-peppermint-frost-11mg",
  "general-sweden-white-portion",
  "nicorette-uk-fruit-lozenge-2mg-40",
] as const;

const STAGE_SPECIMEN_SLUGS = [
  "zyn-us-coolmint-1-5mg",
  "zyn-us-ultra-peppermint-frost-11mg",
  "general-sweden-white-portion",
  "nicorette-uk-microtab-2mg-100",
] as const;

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
  } else if ("netWeightG" in spec && spec.netWeightG !== undefined) {
    rows.push({
      label: tr(locale, "Net weight · g"),
      value: `${spec.netWeightG} g`,
    });
  }

  return rows.slice(0, 4);
}

export default function Home() {
  const { locale } = useLanguage();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const timelineRef = useRef<HTMLDivElement>(null);
  const stageRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const heroSpecimens = useMemo(
    () =>
      HERO_SPECIMEN_SLUGS.map((slug) => products.find((item) => item.slug === slug)).filter(
        (item): item is Product => Boolean(item && item.productImage),
      ),
    [],
  );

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

  const quickJumps = [
    { label: "1.5 mg", href: "/products?strength=1.5" },
    { label: "3 mg", href: "/products?strength=3" },
    { label: "6 mg", href: "/products?strength=6" },
    { label: locale === "zh" ? "袋装 Pouch" : "Pouch", href: "/products?format=pouch" },
    { label: locale === "zh" ? "口含膜 Film" : "Oral Film", href: "/products?format=film" },
    { label: locale === "zh" ? "口香糖 Gum" : "Gum", href: "/products?format=gum" },
    { label: locale === "zh" ? "含片 Lozenge" : "Lozenge", href: "/products?format=lozenge" },
    {
      label: locale === "zh" ? "口含无烟烟草" : "Oral Tobacco",
      href: "/categories/oral-smokeless-tobacco",
    },
  ];

  const metrics = [
    { label: "Product records", value: products.length },
    { label: "Brand profiles", value: brands.length },
    { label: "Brand countries", value: confirmedCountryProfiles.length },
  ];

  return (
    <div className="home-page">
      {/* Band 1: Apple Gallery Hero + Instant Spotlight Search + Real Transparent Studio Cutouts */}
      <section className="hero-section">
        <div className="container hero-inner">
          <div className="hero-eyebrow-metrics" aria-label={tr(locale, "Database")}>
            {metrics.map((metric) => (
              <span key={metric.label} className="hero-eyebrow-pill">
                <strong>{metric.value}</strong>
                <span>{tr(locale, metric.label)}</span>
              </span>
            ))}
          </div>

          <h1 className={locale === "zh" ? "hero-title-zh" : undefined}>
            {tr(locale, "The global reference for oral nicotine.")}
          </h1>

          <p className="hero-subtitle">
            {locale === "zh"
              ? `收录 ${products.length} 个产品规格、${brands.length} 个品牌，每条记录均附原始来源。`
              : `${products.length} product specifications across ${brands.length} brands, each linked to its source.`}
          </p>

          <form className="hero-search" onSubmit={submitSearch} role="search">
            <Search size={18} aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={tr(locale, "Search products, brands, mg...")}
              aria-label={tr(locale, "Search products")}
            />
            <button type="submit" className="button button-primary hero-search-btn">
              {tr(locale, "Search")}
            </button>
          </form>

          <nav className="hero-quick-jumps" aria-label={tr(locale, "Quick jump")}>
            {quickJumps.map((item) => (
              <Link key={item.href} href={item.href} className="hero-jump-chip">
                {item.label}
              </Link>
            ))}
            <Link href="/products" className="hero-jump-chip hero-jump-all">
              {tr(locale, "Browse catalog")}
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </nav>
        </div>

        <div className="container hero-stage-wrap">
          <div className="hero-specimen-fan" aria-label={tr(locale, "Specimen focus")}>
            {heroSpecimens.map((item) => {
              const format = formats.find((f) => f.id === resolveFormatId(item.formatId));
              const strength = nicotineStrengthLabel(item, locale);
              const subMetric =
                strength ??
                ("portionsPerCan" in item.specifications &&
                item.specifications.portionsPerCan !== undefined
                  ? `${item.specifications.portionsPerCan} ${locale === "zh" ? "袋 / 罐" : "portions / can"}`
                  : undefined);
              return (
                <Link
                  key={item.id}
                  href={`/products/${item.slug}`}
                  className="hero-specimen-tile"
                >
                  <div className="hero-specimen-media">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={publicAssetPath(item.productImage ?? "")}
                      alt={item.productName}
                      loading="eager"
                      decoding="async"
                    />
                  </div>
                  <div className="hero-specimen-meta">
                    <span>{format?.name[locale]}</span>
                    <strong>{item.productName}</strong>
                    {subMetric && <small>{subMetric}</small>}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Band 2: Obsidian Sticky Stage (exclusively verified transparent-RGBA studio cutouts) */}
      {activeSpecimen && (
        <section className="obsidian-stage-section" aria-label={tr(locale, "Dosage & format stage")}>
          <div className="container">
            <div className="obsidian-stage-head" data-scroll-reveal>
              <div>
                <p className="obsidian-kicker">{tr(locale, "Specimen focus")}</p>
                <h2>{tr(locale, "Dosage & format stage")}</h2>
              </div>
              <p className="obsidian-lede">
                {tr(
                  locale,
                  "Real studio-verified specimens spanning micro-dose pouches, high-strength cans, Swedish snus, and sublingual tablets.",
                )}
              </p>
            </div>

            <div className="obsidian-stage-grid">
              <div className="obsidian-sticky-col">
                <div className="obsidian-spotlight-frame">
                  <div className="obsidian-spotlight-glow" aria-hidden="true" />
                  <div className="obsidian-spotlight-badge">
                    <span>{tr(locale, "Active specimen")}</span>
                    <span>
                      {activeSpecimen.verificationStatus === "verified"
                        ? tr(locale, "Verified record")
                        : tr(locale, "Pending verification")}
                    </span>
                  </div>

                  <div className="obsidian-spotlight-media">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      key={activeSpecimen.slug}
                      src={publicAssetPath(activeSpecimen.productImage ?? "")}
                      alt={activeSpecimen.productName}
                      decoding="async"
                    />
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
                    <Link
                      href={`/products/${activeSpecimen.slug}`}
                      className="obsidian-monograph-link"
                    >
                      <span>{tr(locale, "Open monograph")}</span>
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>

              <div className="obsidian-chapters-col" role="list">
                {stageSpecimens.map((item, idx) => {
                  const isActive = item.slug === activeSpecimen.slug;
                  const format = formats.find((f) => f.id === resolveFormatId(item.formatId));
                  const strength = nicotineStrengthLabel(item, locale);
                  const description =
                    item.localizedShortDescription?.[locale] ?? item.shortDescription ?? "";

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
                      {description && <p className="obsidian-chapter-desc">{description}</p>}
                      <div className="obsidian-chapter-foot">
                        <span>
                          {item.sources.length} {tr(locale, "Sources")}
                        </span>
                        <span className="obsidian-chapter-cue">
                          {tr(locale, "Select dosage form")}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Band 3: Apple Gallery Bento Taxonomy Grid */}
      <section className="home-section home-categories-band">
        <div className="container">
          <div className="home-section-head" data-scroll-reveal>
            <div>
              <h2>{tr(locale, "Browse by category")}</h2>
              <p className="home-section-sub">
                {tr(locale, "Product categories and physical forms are tracked as independent dimensions.")}
              </p>
            </div>
            <Link href="/categories" className="section-more-link">
              {tr(locale, "All categories & formats")}
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
          <div className="category-grid" data-scroll-reveal>
            {categories.map((category) => {
              const count = products.filter(
                (item) => resolveCategoryId(item.categoryId) === category.id,
              ).length;
              return <CategoryCard key={category.id} category={category} count={count} />;
            })}
          </div>
        </div>
      </section>

      {/* Band 4: Scroll-Linked 1822–2026 Horizontal History Reel */}
      <section className="home-section home-timeline-section">
        <div className="container">
          <div className="home-section-head" data-scroll-reveal>
            <div>
              <h2>{tr(locale, "History & milestones")}</h2>
              <p className="home-section-sub">
                {homeMilestones.length} {tr(locale, "documented milestones")} · 1822–2026
              </p>
            </div>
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
          <p className="timeline-hint">{tr(locale, "Scroll horizontally")}</p>
        </div>
      </section>

      {/* Band 5: Global Coverage & Verified Updates Bento */}
      <section className="home-section home-coverage-band">
        <div className="container">
          <div className="home-section-head" data-scroll-reveal>
            <div>
              <h2>{tr(locale, "Global coverage & updates")}</h2>
              <p className="home-section-sub">
                {confirmedCountryProfiles.length} {tr(locale, "Brand countries")} ·{" "}
                {brands.length} {tr(locale, "brands")}
              </p>
            </div>
            <div className="home-band-links">
              <Link href="/countries" className="section-more-link">
                {tr(locale, "Browse country map")}
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link href="/news" className="section-more-link">
                {tr(locale, "All updates")}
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
