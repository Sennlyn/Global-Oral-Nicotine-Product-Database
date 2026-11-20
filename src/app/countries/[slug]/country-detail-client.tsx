"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { ProductFamilyCard } from "@/components/products/product-family-card";
import { useLanguage } from "@/components/layout/language-provider";
import { countryProfiles } from "@/lib/countries";
import { groupProductFamilies } from "@/lib/product-families";
import { tr } from "@/lib/i18n";

export function CountryDetailClient({ slug }: { slug: string }) {
  const { locale } = useLanguage();
  const country = countryProfiles.find((item) => item.slug === slug)!;
  const families = groupProductFamilies(country.products);
  const historical = country.products.filter(
    (product) => product.recordKind === "historical",
  ).length;
  const title = slug === "unconfirmed" ? tr(locale, "Other brands") : country.name[locale];

  return (
    <div className="container page-shell">
      <Breadcrumb items={[{ label: "Countries", href: "/countries" }, { label: title }]} />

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
