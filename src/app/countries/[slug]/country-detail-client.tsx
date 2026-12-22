"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { ProductFamilyCard } from "@/components/products/product-family-card";
import { useLanguage } from "@/components/layout/language-provider";
import { countryProfiles } from "@/lib/countries";
import { groupProductFamilies } from "@/lib/product-families";
import {
  getCountryRegulation,
  getCountryRegulatoryUpdates,
  REGULATION_STATUS_META,
} from "@/data/country-regulations";
import { localize, tr } from "@/lib/i18n";

export function CountryDetailClient({ slug }: { slug: string }) {
  const { locale } = useLanguage();
  const country = countryProfiles.find((item) => item.slug === slug)!;
  const families = groupProductFamilies(country.products);
  const historical = country.products.filter(
    (product) => product.recordKind === "historical",
  ).length;
  const title = slug === "unconfirmed" ? tr(locale, "Other brands") : country.name[locale];
  const regulation = slug === "unconfirmed" ? undefined : getCountryRegulation(slug);
  const updates = slug === "unconfirmed" ? [] : getCountryRegulatoryUpdates(slug);

  return (
    <div className="container page-shell">
      <Breadcrumb items={[{ label: "Countries & Policy", href: "/countries" }, { label: title }]} />

      <div className="page-heading">
        <h1>{title}</h1>
      </div>

      <div className="market-stats">
        <div>
          <span>{tr(locale, "Brands")}</span>
          <strong>{country.brands.length}</strong>
        </div>
        <div>
          <span>{tr(locale, "Product families")}</span>
          <strong>{families.length}</strong>
        </div>
        <div>
          <span>{tr(locale, "Variants")}</span>
          <strong>{country.products.length}</strong>
        </div>
        <div>
          <span>{tr(locale, "Historical")}</span>
          <strong>{historical}</strong>
        </div>
      </div>

      <section className="content-panel">
        <h2>{tr(locale, "Brands")}</h2>
        <div className="country-brand-grid">
          {country.brands.map((brand) => (
            <Link href={`/brands/${brand.slug}`} className="country-brand-card" key={brand.id}>
              <h3>
                <span>{brand.name}</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </h3>
              {slug !== "unconfirmed" && brand.brandCountryBasis?.[locale] && (
                <p>{brand.brandCountryBasis[locale]}</p>
              )}
              <small>
                {country.products.filter((product) => product.brandId === brand.id).length}{" "}
                {tr(locale, "variants")}
              </small>
            </Link>
          ))}
        </div>
      </section>

      {regulation && (
        <section className="content-panel section-spacer reg-country-panel">
          <div className="panel-title-row">
            <h2>{tr(locale, "NGP Regulations")}</h2>
            <span className={`reg-status-badge is-${regulation.status}`}>
              {REGULATION_STATUS_META[regulation.status][locale]}
            </span>
          </div>
          <dl className="spec-table reg-spec-table">
            <div>
              <dt>{tr(locale, "Authority")}</dt>
              <dd>{localize(locale, regulation.authority)}</dd>
            </div>
            <div>
              <dt>{tr(locale, "Framework")}</dt>
              <dd>{localize(locale, regulation.framework)}</dd>
            </div>
            <div>
              <dt>{tr(locale, "Key rules")}</dt>
              <dd>{localize(locale, regulation.keyRules)}</dd>
            </div>
            <div>
              <dt>{tr(locale, "Sources")}</dt>
              <dd className="reg-source-links">
                {regulation.sources.map((src) => (
                  <a key={src.url} href={src.url} target="_blank" rel="noreferrer">
                    {src.label}
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                ))}
              </dd>
            </div>
          </dl>
          <p className="reg-country-summary">{localize(locale, regulation.summary)}</p>

          {updates.length > 0 && (
            <div className="reg-country-updates">
              <h3>{tr(locale, "Regulatory updates")}</h3>
              <ul className="reg-updates-list">
                {updates.map((item) => (
                  <li key={item.id}>
                    <a href={item.source} target="_blank" rel="noreferrer" className="reg-update-row">
                      <div className="reg-update-meta">
                        <time dateTime={item.date} className="tabular">
                          {localize(locale, item.dateLabel)}
                        </time>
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
          )}
        </section>
      )}

      <section className="content-panel section-spacer">
        <div className="panel-title-row">
          <h2>{tr(locale, "Related products")}</h2>
          <Link href={`/products?brandCountry=${slug}`} className="text-link">
            {tr(locale, "View all")} <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
        <div className="product-grid">
          {families.slice(0, 12).map((family) => (
            <ProductFamilyCard key={family.id} family={family} />
          ))}
        </div>
      </section>
    </div>
  );
}
