"use client";

import { Breadcrumb } from "@/components/ui/breadcrumb";
import { CategoryCard } from "@/components/categories/category-card";
import { FormatCard } from "@/components/formats/format-card";
import { categories, resolveCategoryId } from "@/data/categories";
import { formatGroups, formats, resolveFormatId } from "@/data/formats";
import { products } from "@/data/products";
import { tr } from "@/lib/i18n";
import { useLanguage } from "@/components/layout/language-provider";

export default function CategoriesPage() {
  const { locale } = useLanguage();

  return (
    <div className="container page-shell">
      <Breadcrumb items={[{ label: "Categories" }]} />

      <div className="page-heading">
        <h1>{tr(locale, "Classification")}</h1>
        <p>{tr(locale, "Product categories and physical forms are tracked as independent dimensions.")}</p>
        <div className="page-jump-links">
          <a href="#categories">{tr(locale, "Product categories")} ({categories.length})</a>
          <a href="#formats">{tr(locale, "Physical forms")} ({formats.length})</a>
        </div>
      </div>

      <section id="categories" className="taxonomy-section">
        <h2 className="section-subhead">{tr(locale, "Product categories")}</h2>
        <div className="category-grid">
          {categories.map((category) => {
            const count = products.filter(
              (item) => resolveCategoryId(item.categoryId) === category.id,
            ).length;
            return <CategoryCard key={category.id} category={category} count={count} />;
          })}
        </div>
      </section>

      <section id="formats" className="taxonomy-section">
        <h2 className="section-subhead">{tr(locale, "Physical forms")}</h2>
        <div className="format-groups">
          {formatGroups.map((group) => {
            const groupFormats = formats.filter((format) => format.groupId === group.id);
            return (
              <div className="format-group" key={group.id}>
                <div className="format-group-heading">
                  <h3>{group.name[locale]}</h3>
                  <p>{group.description[locale]}</p>
                </div>
                <div className="format-grid">
                  {groupFormats.map((format) => {
                    const count = products.filter(
                      (item) => resolveFormatId(item.formatId) === format.id,
                    ).length;
                    return <FormatCard key={format.id} format={format} count={count} />;
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
