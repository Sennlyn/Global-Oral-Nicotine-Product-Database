"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { useLanguage } from "@/components/layout/language-provider";
import { countryProfiles, confirmedCountryProfiles } from "@/lib/countries";
import { regions } from "@/data/regions";
import {
  countryRegulations,
  euExciseNote,
  REGULATION_STATUS_META,
  regulatoryUpdates,
  type RegulationStatus,
} from "@/data/country-regulations";
import { HomeCoverageMap } from "@/components/home-coverage-map";
import { localize, tr } from "@/lib/i18n";

type RegFilter = "all" | RegulationStatus;

export default function CountriesPage() {
  const { locale } = useLanguage();
  const [region, setRegion] = useState("");
  const [regFilter, setRegFilter] = useState<RegFilter>("all");
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null);

  const visible = confirmedCountryProfiles.filter(
    (country) => !region || country.regions.includes(region),
  );
  const unconfirmed = countryProfiles.find((country) => country.slug === "unconfirmed");

  const visibleRegulations = countryRegulations.filter(
    (item) => regFilter === "all" || item.status === regFilter,
  );

  const statusTabs: { id: RegFilter; en: string; zh: string }[] = [
    { id: "all", en: "All", zh: "全部" },
    { id: "regulated-legal", en: "Regulated", zh: "受规管合法" },
    { id: "monopoly-restricted", en: "State monopoly", zh: "专卖管制" },
    { id: "restricted-pathway", en: "Restricted", zh: "受限路径" },
    { id: "banned", en: "Prohibited", zh: "禁止销售" },
  ];

  const countryNameBySlug = new Map<string, string>([
    ["india", tr(locale, "India")],
    ...confirmedCountryProfiles.map((country): [string, string] => [country.slug, country.name[locale]]),
  ]);

  return (
    <div className="container page-shell">
      <Breadcrumb items={[{ label: "Countries & Policy" }]} />

      <div className="page-heading">
        <h1>{tr(locale, "Countries & Policy")}</h1>
      </div>

      <HomeCoverageMap locale={locale} mode="policy" />

      <div className="countries-toolbar">
        <div
          className="apple-segmented-tabs"
          role="group"
          aria-label={tr(locale, "All regions")}
        >
          {[
            { slug: "", en: "All regions", zh: "全部区域" },
            ...regions.filter((item) =>
              confirmedCountryProfiles.some((country) => country.regions.includes(item.slug)),
            ),
          ].map((item) => (
            <button
              type="button"
              key={item.slug}
              aria-pressed={region === item.slug}
              className={region === item.slug ? "is-selected" : undefined}
              onClick={() => setRegion(item.slug)}
            >
              {item[locale]}
            </button>
          ))}
        </div>

        <a href="#regulations" className="section-more-link">
          {tr(locale, "NGP Regulations")}
          <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </div>

      {(region === "asia" || region === "europe") && (
        <p className="country-index-note">
          {tr(locale, "Russia is shown in both Asia and Europe.")}
        </p>
      )}

      <div className="region-grid country-index-grid">
        {visible.map((country) => (
          <Link className="region-card" href={`/countries/${country.slug}`} key={country.slug}>
            <div>
              <strong>{country.name[locale]}</strong>
              <small>
                {country.brands.length}{" "}
                {locale === "en" && country.brands.length === 1 ? "brand" : tr(locale, "brands")} ·{" "}
                {country.products.length}{" "}
                {locale === "en" && country.products.length === 1 ? "variant" : tr(locale, "variants")}
              </small>
              <small className="region-brands">
                {country.brands
                  .slice(0, 3)
                  .map((brand) => brand.name)
                  .join(" · ")}
                {country.brands.length > 3 ? " …" : ""}
              </small>
            </div>
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        ))}

        {!region && unconfirmed && (
          <Link className="region-card region-card-muted" href="/countries/unconfirmed">
            <div>
              <strong>
                {locale === "zh"
                  ? `${tr(locale, "Other brands")}（${unconfirmed.brands.length}）`
                  : `${tr(locale, "Other brands")} (${unconfirmed.brands.length})`}
              </strong>
              <small>
                {unconfirmed.brands.length} {tr(locale, "brands")} · {unconfirmed.products.length}{" "}
                {tr(locale, "variants")}
              </small>
            </div>
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        )}
      </div>

      {/* Dedicated NGP Regulatory Section */}
      <section id="regulations" className="regulations-section">
        <div className="brands-tier-heading">
          <h2>{tr(locale, "NGP Regulations")}</h2>
          <span className="brands-tier-count tabular">{visibleRegulations.length}</span>
        </div>

        <div className="reg-eu-note">
          <div className="reg-eu-note-body">
            <strong>{localize(locale, euExciseNote.title)}</strong>
            <p>{localize(locale, euExciseNote.summary)}</p>
          </div>
          <a href={euExciseNote.source.url} target="_blank" rel="noreferrer" className="section-more-link">
            {euExciseNote.source.label}
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>

        <div
          className="apple-segmented-tabs reg-filter-tabs"
          role="group"
          aria-label={tr(locale, "NGP Regulations")}
        >
          {statusTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              aria-pressed={regFilter === tab.id}
              className={regFilter === tab.id ? "is-selected" : undefined}
              onClick={() => setRegFilter(tab.id)}
            >
              {tab[locale]}
            </button>
          ))}
        </div>

        <div className="archive-ledger-panel">
          <div className="archive-table-scroll">
            <table className="archive-ledger-table reg-ledger-table">
              <thead>
                <tr>
                  <th>{locale === "zh" ? "国家" : "Country"}</th>
                  <th>{tr(locale, "Status")}</th>
                  <th>{tr(locale, "Authority")}</th>
                  <th>{tr(locale, "Key rules")}</th>
                  <th>{tr(locale, "Sources")}</th>
                </tr>
              </thead>
              <tbody>
                {visibleRegulations.map((item) => {
                  const isOpen = expandedSlug === item.countrySlug;
                  return (
                    <tr key={item.countrySlug} className={isOpen ? "is-expanded" : undefined}>
                      <td>
                        <div className="reg-country-cell">
                          {countryNameBySlug.has(item.countrySlug) &&
                          item.countrySlug !== "india" ? (
                            <Link
                              href={`/countries/${item.countrySlug}`}
                              className="ledger-row-link"
                            >
                              {countryNameBySlug.get(item.countrySlug)}
                            </Link>
                          ) : (
                            <span className="ledger-row-link">
                              {countryNameBySlug.get(item.countrySlug) ?? item.countrySlug}
                            </span>
                          )}
                          <button
                            type="button"
                            className="reg-expand-btn"
                            aria-expanded={isOpen}
                            onClick={() =>
                              setExpandedSlug(isOpen ? null : item.countrySlug)
                            }
                          >
                            {isOpen
                              ? locale === "zh"
                                ? "收起详情"
                                : "Hide"
                              : locale === "zh"
                                ? "法规详情"
                                : "Details"}
                          </button>
                        </div>
                        {isOpen && (
                          <div className="reg-expanded-summary">
                            <p>{localize(locale, item.summary)}</p>
                            <small>{localize(locale, item.framework)}</small>
                          </div>
                        )}
                      </td>
                      <td>
                        <span className={`reg-status-badge is-${item.status}`}>
                          {REGULATION_STATUS_META[item.status][locale]}
                        </span>
                      </td>
                      <td className="ledger-muted">{localize(locale, item.authority)}</td>
                      <td className="reg-rules-cell">{localize(locale, item.keyRules)}</td>
                      <td>
                        <div className="reg-source-links">
                          {item.sources.map((src) => (
                            <a
                              key={src.url}
                              href={src.url}
                              target="_blank"
                              rel="noreferrer"
                            >
                              {src.label}
                              <ArrowUpRight size={12} aria-hidden="true" />
                            </a>
                          ))}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="reg-updates-block">
          <div className="brands-tier-heading">
            <h3>{tr(locale, "Regulatory updates")}</h3>
            <span className="brands-tier-count tabular">{regulatoryUpdates.length}</span>
          </div>

          <div className="archive-ledger-panel">
            <ul className="reg-updates-list">
              {regulatoryUpdates.map((item) => (
                <li key={item.id}>
                  <a href={item.source} target="_blank" rel="noreferrer" className="reg-update-row">
                    <div className="reg-update-meta">
                      <time dateTime={item.date} className="tabular">
                        {localize(locale, item.dateLabel)}
                      </time>
                      <span>{localize(locale, item.countryLabel)}</span>
                    </div>
                    <div className="reg-update-copy">
                      <strong>{localize(locale, item.title)}</strong>
                      <p>{localize(locale, item.description)}</p>
                    </div>
                    <span className="reg-update-source">
                      {item.publisher}
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
