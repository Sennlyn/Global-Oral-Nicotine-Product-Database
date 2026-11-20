"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { EmptyState } from "@/components/ui/empty-state";
import { useLanguage } from "@/components/layout/language-provider";
import { products } from "@/data/products";
import { resolveFormatId } from "@/data/formats";
import { ProductFamilyCard } from "@/components/products/product-family-card";
import { groupProductFamilies } from "@/lib/product-families";
import { tr } from "@/lib/i18n";
import type { ProductFormat } from "@/types/catalog";

export function FormatDetailClient({ format }: { format: ProductFormat }) {
  const { locale } = useLanguage();
  const matched = products.filter((item) => resolveFormatId(item.formatId) === format.id);
  const families = groupProductFamilies(matched);

  return (
    <div className="container page-shell">
      <Breadcrumb
        items={[{ label: "Formats", href: "/formats" }, { label: format.name[locale] }]}
      />

      <div className="page-heading">
        <h1>{format.name[locale]}</h1>
        <p>{format.description[locale]}</p>
      </div>

      <div className="detail-main">
        <section className="content-panel">
          <div className="spec-table">
            <div className="spec-row">
              <span>{tr(locale, "Typical structure")}</span>
              <strong>{format.typicalStructure[locale]}</strong>
            </div>
            <div className="spec-row">
              <span>{tr(locale, "Key parameters")}</span>
              <strong>
                {format.typicalParameters.map((item) => tr(locale, item)).join(", ")}
              </strong>
            </div>
          </div>
        </section>

        <section className="content-panel">
          <div className="panel-title-row">
            <h2>
              {tr(locale, "Related products")}{" "}
              <span className="count-pill">{matched.length}</span>
            </h2>
            <Link href={`/products?format=${format.slug}`} className="text-link">
              {tr(locale, "View all")} <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
          {matched.length ? (
            <div className="product-grid category-product-grid">
              {families.slice(0, 6).map((family) => (
                <ProductFamilyCard key={family.id} family={family} />
              ))}
            </div>
          ) : (
            <EmptyState
              title="No matching products."
              description="Try adjusting your search or filters."
              action={{ label: "Browse catalog", href: "/products" }}
            />
          )}
        </section>
      </div>
    </div>
  );
}
