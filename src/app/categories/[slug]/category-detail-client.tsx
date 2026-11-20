"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { EmptyState } from "@/components/ui/empty-state";
import { TaxonomyIcon } from "@/components/ui/taxonomy-icon";
import { useLanguage } from "@/components/layout/language-provider";
import { resolveCategoryId } from "@/data/categories";
import { formats } from "@/data/formats";
import { products } from "@/data/products";
import { ProductFamilyCard } from "@/components/products/product-family-card";
import { groupProductFamilies } from "@/lib/product-families";
import { tr } from "@/lib/i18n";
import type { Category } from "@/types/catalog";

export function CategoryDetailClient({ category }: { category: Category }) {
  const { locale } = useLanguage();
  const related = formats.filter((format) => category.typicalFormats.includes(format.slug));
  const matched = products.filter(
    (product) => resolveCategoryId(product.categoryId) === category.id,
  );
  const families = groupProductFamilies(matched);

  return (
    <div className="container page-shell">
      <Breadcrumb
        items={[{ label: "Categories", href: "/categories" }, { label: category.name[locale] }]}
      />

      <div className="detail-hero">
        <span className="detail-icon">
          <TaxonomyIcon type={category.icon} size={32} />
        </span>
        <div>
          <h1>{category.name[locale]}</h1>
          <p className="detail-lede">{category.introduction[locale]}</p>
        </div>
      </div>

      <div className="detail-main">
        {related.length > 0 && (
          <section className="content-panel">
            <div className="panel-title-row">
              <h2>{tr(locale, "Related formats")}</h2>
              <Link href="/categories#formats" className="text-link">
                {tr(locale, "All formats")} <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
            <div className="chip-list">
              {related.map((item) => (
                <Link className="chip-link" href={`/formats/${item.slug}`} key={item.id}>
                  {item.name[locale]} <ArrowUpRight size={13} aria-hidden="true" />
                </Link>
              ))}
            </div>
          </section>
        )}

        <section className="content-panel">
          <div className="panel-title-row">
            <h2>
              {tr(locale, "Products")}{" "}
              <span className="count-pill">{matched.length}</span>
            </h2>
            <Link href={`/products?category=${category.slug}`} className="text-link">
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
