"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { TaxonomyIcon } from "@/components/ui/taxonomy-icon";
import { resolveCategoryId } from "@/data/categories";
import { orderedCategories } from "@/lib/brands";
import { formatGroups, formats, resolveFormatId } from "@/data/formats";
import { products } from "@/data/products";
import { groupProductFamilies } from "@/lib/product-families";
import { tr } from "@/lib/i18n";
import { useLanguage } from "@/components/layout/language-provider";

type ViewTab = "all" | "categories" | "formats";

export default function CategoriesPage() {
  const { locale } = useLanguage();
  const [tab, setTab] = useState<ViewTab>("all");

  const { categoryStats, allFormats, totalProducts } = useMemo(() => {
    const total = products.length;
    const catStats = orderedCategories.map((cat) => {
      const items = products.filter((p) => resolveCategoryId(p.categoryId) === cat.id);
      const families = groupProductFamilies(items).length;
      const pct = total ? (items.length / total) * 100 : 0;
      return { category: cat, count: items.length, families, pct };
    });

    const fmtStats = formats
      .map((fmt) => {
        const items = products.filter((p) => resolveFormatId(p.formatId) === fmt.id);
        const families = groupProductFamilies(items).length;
        const group = formatGroups.find((g) => g.id === fmt.groupId);
        const pct = total ? (items.length / total) * 100 : 0;
        return { format: fmt, group, count: items.length, families, pct };
      })
      .sort((a, b) => b.count - a.count || a.format.name.en.localeCompare(b.format.name.en));

    return {
      categoryStats: catStats,
      allFormats: fmtStats,
      totalProducts: total,
    };
  }, []);

  return (
    <div className="container page-shell tax-page">
      <Breadcrumb items={[{ label: "Categories" }]} />

      <div className="tax-header">
        <div>
          <h1>{tr(locale, "Classification")}</h1>
          <p className="tax-summary tabular">
            {locale === "zh"
              ? `${orderedCategories.length} 个产品类别 · ${formats.length} 种物理形态 · ${totalProducts.toLocaleString()} 款规格`
              : `${orderedCategories.length} categories · ${formats.length} physical forms · ${totalProducts.toLocaleString()} variants`}
          </p>
        </div>

        <div
          className="apple-segmented-tabs"
          role="tablist"
          aria-label={locale === "zh" ? "分类视图切换" : "Taxonomy view"}
        >
          {[
            { id: "all" as ViewTab, zh: "全部总览", en: "Overview" },
            { id: "categories" as ViewTab, zh: `产品类别 (${orderedCategories.length})`, en: `Categories (${orderedCategories.length})` },
            { id: "formats" as ViewTab, zh: `物理形态 (${formats.length})`, en: `Forms (${formats.length})` },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={tab === item.id}
              className={tab === item.id ? "is-selected" : undefined}
              onClick={() => setTab(item.id)}
            >
              {item[locale]}
            </button>
          ))}
        </div>
      </div>

      {/* Product Categories */}
      {(tab === "all" || tab === "categories") && (
        <section className="tax-section" aria-labelledby="tax-categories-head">
          <div className="tax-section-head">
            <h2 id="tax-categories-head">{tr(locale, "Product categories")}</h2>
          </div>

          <div className="tax-cat-grid">
            {categoryStats.map(({ category, count, families, pct }) => (
              <Link
                key={category.id}
                href={`/categories/${category.slug}`}
                className="tax-cat-tile"
              >
                <div className="tax-cat-top">
                  <span className="tax-cat-icon" aria-hidden="true">
                    <TaxonomyIcon type={category.icon} size={18} />
                  </span>
                  <span className="tax-cat-count tabular">
                    <strong>{count}</strong>
                    <small>{pct.toFixed(1)}%</small>
                  </span>
                </div>

                <h3>{category.name[locale]}</h3>
                <p>{category.description[locale]}</p>

                <div className="tax-cat-foot">
                  <div className="tax-share-track" aria-hidden="true">
                    <div
                      className="tax-share-fill"
                      style={{ inlineSize: `${count > 0 ? Math.max(pct, 2) : 0}%` }}
                    />
                  </div>
                  <span className="tax-cat-meta tabular">
                    {locale === "zh" ? `${families} 系列` : `${families} families`}
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Physical Forms — all 13 unified in one aligned ledger */}
      {(tab === "all" || tab === "formats") && (
        <section className="tax-section" aria-labelledby="tax-formats-head">
          <div className="tax-section-head">
            <h2 id="tax-formats-head">{tr(locale, "Physical forms")}</h2>
          </div>

          <div className="tax-ledger-wrap">
            <table className="tax-ledger">
              <thead>
                <tr>
                  <th>{locale === "zh" ? "物理形态" : "Form"}</th>
                  <th>{locale === "zh" ? "结构分组" : "Group"}</th>
                  <th>{locale === "zh" ? "典型结构与关键指标" : "Structure & key parameters"}</th>
                  <th className="is-num">{locale === "zh" ? "系列" : "Families"}</th>
                  <th className="is-num">{locale === "zh" ? "规格数 / 占比" : "Variants / share"}</th>
                </tr>
              </thead>
              <tbody>
                {allFormats.map(({ format, group, count, families, pct }) => (
                  <tr key={format.id} className={count === 0 ? "is-zero" : undefined}>
                    <td>
                      <Link href={`/formats/${format.slug}`} className="tax-ledger-link">
                        <strong>{format.name[locale]}</strong>
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </Link>
                    </td>
                    <td className="tax-muted">{group?.name[locale]}</td>
                    <td className="tax-desc-cell">
                      <span>{format.typicalStructure[locale]}</span>
                      <small>{format.typicalParameters.map((p) => tr(locale, p)).join(" · ")}</small>
                    </td>
                    <td className="is-num tabular tax-muted">{families}</td>
                    <td className="is-num tabular">
                      <div className="tax-bar-cell">
                        <strong>{count}</strong>
                        <span className="tax-muted">
                          {count === 0 ? "0.0%" : pct < 0.1 ? "<0.1%" : `${pct.toFixed(1)}%`}
                        </span>
                        <div className="tax-share-track is-inline" aria-hidden="true">
                          <div
                            className="tax-share-fill"
                            style={{ inlineSize: `${count > 0 ? Math.max(pct, 1.5) : 0}%` }}
                          />
                        </div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="tax-cross-link">
            <Link href="/formats" className="section-more-link">
              {locale === "zh" ? "物理形态参数与感官参考" : "Format parameter & sensory guide"}
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}
