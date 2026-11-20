"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Category } from "@/types/catalog";
import { TaxonomyIcon } from "@/components/ui/taxonomy-icon";
import { useLanguage } from "@/components/layout/language-provider";
import { tr } from "@/lib/i18n";

export function CategoryCard({
  category,
  count,
}: {
  category: Category;
  count?: number;
}) {
  const { locale } = useLanguage();
  return (
    <Link href={`/categories/${category.slug}`} className="category-card">
      <div className="category-card-top">
        <span className="category-icon">
          <TaxonomyIcon type={category.icon} size={22} />
        </span>
        {count !== undefined && (
          <span className="category-count">
            {count} {tr(locale, "variants")}
          </span>
        )}
      </div>
      <div className="category-card-body">
        <h3>{category.name[locale]}</h3>
        <p>{category.description[locale]}</p>
      </div>
      <span className="card-link-cue">
        {tr(locale, "View all")}
        <ArrowUpRight size={15} aria-hidden="true" />
      </span>
    </Link>
  );
}
