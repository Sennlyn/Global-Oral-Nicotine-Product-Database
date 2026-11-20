"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { EmptyState } from "@/components/ui/empty-state";
import { brands, products } from "@/data/products";
import { countryForBrand } from "@/data/countries";
import { tr } from "@/lib/i18n";
import { useLanguage } from "@/components/layout/language-provider";

export default function BrandsPage() {
  const { locale } = useLanguage();

  return (
    <div className="container page-shell">
      <Breadcrumb items={[{ label: "Brands" }]} />

      <div className="page-heading">
        <h1>{tr(locale, "Brands")}</h1>
        <p>
          {brands.length} {tr(locale, "brands")} · {products.length} {tr(locale, "variants")}
        </p>
      </div>

      {brands.length ? (
        <div className="record-index-grid">
          {brands.map((brand) => {
            const count = products.filter((product) => product.brandId === brand.id).length;
            const country = countryForBrand(brand);
            return (
              <Link className="record-index-card" href={`/brands/${brand.slug}`} key={brand.id}>
                <div className="record-index-head">
                  <h2>{brand.name}</h2>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </div>
                {(brand.localizedDescription?.[locale] ?? brand.description) && (
                  <p>{brand.localizedDescription?.[locale] ?? brand.description}</p>
                )}
                <div className="record-index-meta">
                  <span>
                    {count} {tr(locale, "variants")}
                  </span>
                  {country.slug !== "unconfirmed" && <span>{country.name[locale]}</span>}
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <EmptyState
          title="No matching products."
          description="Try adjusting your search or filters."
          action={{ label: "Browse catalog", href: "/products" }}
        />
      )}
    </div>
  );
}
