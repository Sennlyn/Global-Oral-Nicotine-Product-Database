"use client";

import { Breadcrumb } from "@/components/ui/breadcrumb";
import { FormatCard } from "@/components/formats/format-card";
import { formatGroups, formats, resolveFormatId } from "@/data/formats";
import { products } from "@/data/products";
import { tr } from "@/lib/i18n";
import { useLanguage } from "@/components/layout/language-provider";

export default function FormatsPage() {
  const { locale } = useLanguage();

  return (
    <div className="container page-shell">
      <Breadcrumb
        items={[{ label: "Categories", href: "/categories" }, { label: "Physical forms" }]}
      />
      <div className="page-heading">
        <h1>{tr(locale, "Physical forms")}</h1>
        <p>{tr(locale, "Product categories and physical forms are tracked as independent dimensions.")}</p>
      </div>

      <div className="format-groups">
        {formatGroups.map((group) => {
          const groupFormats = formats.filter((format) => format.groupId === group.id);
          return (
            <section className="format-group" key={group.id}>
              <div className="format-group-heading">
                <h2>{group.name[locale]}</h2>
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
            </section>
          );
        })}
      </div>
    </div>
  );
}
