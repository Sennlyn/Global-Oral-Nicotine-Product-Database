"use client";

import { Breadcrumb } from "@/components/ui/breadcrumb";
import { tr } from "@/lib/i18n";
import { useLanguage } from "@/components/layout/language-provider";

const groups = [
  {
    title: "Basic information",
    fields: [
      "Brand",
      "Brand country",
      "Product name",
      "Series",
      "Manufacturer",
      "Parent company / group",
      "Country of origin",
      "Manufacturing location basis",
      "Markets",
      "Official website",
      "Product lifecycle",
      "Market listing status",
    ],
  },
  {
    title: "Classification & delivery",
    fields: [
      "Product category",
      "Subcategory",
      "Product format",
      "Form shape",
      "Unitization",
      "Use mode",
      "Commercial presentation",
      "Delivery route",
      "Contains tobacco",
      "Nicotine source",
      "Product technology",
    ],
  },
  {
    title: "Nicotine",
    fields: [
      "Nicotine strength",
      "Nicotine per unit",
      "Nicotine per gram",
      "Total nicotine",
      "Nicotine form",
      "Strength label",
    ],
  },
  {
    title: "Flavor & sensory",
    fields: ["Flavor", "Flavor category", "Cooling", "Sweetness", "Sensory notes"],
  },
  {
    title: "Dynamic specifications",
    fields: [
      "Format-specific fields vary by specification kind (pouch, film, gum, lozenge, tablet, candy, particulate, plug, or tobacco).",
    ],
  },
  {
    title: "Sources & evidence",
    fields: [
      "Source name",
      "Source type",
      "Source URL",
      "Accessed at",
      "Official product source",
      "Government / regulator source",
      "Last reviewed",
    ],
  },
];

export default function ProductTemplate() {
  const { locale } = useLanguage();

  return (
    <div className="container page-shell">
      <Breadcrumb
        items={[{ label: "Products", href: "/products" }, { label: "Record schema" }]}
      />

      <div className="page-heading">
        <h1>{tr(locale, "Record schema")}</h1>
        <p>{tr(locale, "Field structure used for product records in GONPD.")}</p>
      </div>

      <div className="template-grid">
        {groups.map((group) => (
          <section className="content-panel" key={group.title}>
            <h2>{tr(locale, group.title)}</h2>
            <div className="spec-table">
              {group.fields.map((field) => (
                <div className="spec-row" key={field}>
                  <span>{tr(locale, field)}</span>
                  <strong>—</strong>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
