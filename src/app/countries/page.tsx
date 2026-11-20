"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { useLanguage } from "@/components/layout/language-provider";
import { countryProfiles, confirmedCountryProfiles } from "@/lib/countries";
import { regions } from "@/data/regions";
import { HomeCoverageMap } from "@/components/home-coverage-map";
import { tr } from "@/lib/i18n";

export default function CountriesPage() {
  const { locale } = useLanguage();
  const [region, setRegion] = useState("");
  const visible = confirmedCountryProfiles.filter(
    (country) => !region || country.regions.includes(region),
  );
  const unconfirmed = countryProfiles.find((country) => country.slug === "unconfirmed");

  return (
    <div className="container page-shell">
      <Breadcrumb items={[{ label: "Countries" }]} />

      <div className="page-heading">
        <h1>{tr(locale, "Countries")}</h1>
        <p>{tr(locale, "Browse brands and products by documented brand country.")}</p>
      </div>

      <HomeCoverageMap locale={locale} />

      <div
        className="country-region-tabs"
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
            onClick={() => setRegion(item.slug)}
          >
            {item[locale]}
          </button>
        ))}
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
    </div>
  );
}
