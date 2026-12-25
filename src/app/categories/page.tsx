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

  const { categoryStats, activeFormats, reservedFormats, totalProducts } = useMemo(() => {
    const total = products.length;
    const catStats = orderedCategories.map((cat) => {
      const items = products.filter((p) => resolveCategoryId(p.categoryId) === cat.id);
      const families = groupProductFamilies(items).length;
      const pct = total ? (items.length / total) * 100 : 0;
      return { category: cat, count: items.length, families, pct };
    });

    const fmtStats = formats.map((fmt) => {
      const items = products.filter((p) => resolveFormatId(p.formatId) === fmt.id);
      const families = groupProductFamilies(items).length;
      const group = formatGroups.find((g) => g.id === fmt.groupId);
      const pct = total ? (items.length / total) * 100 : 0;
      return { format: fmt, group, count: items.length, families, pct };
    });

    return {
      categoryStats: catStats,
      activeFormats: fmtStats.filter((f) => f.count > 0).sort((a, b) => b.count - a.count),
      reservedFormats: fmtStats.filter((f) => f.count === 0),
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
              ? `${orderedCategories.length} 个产品类别 · ${formats.length} 种物理形态（${activeFormats.length} 种在库 / ${reservedFormats.length} 种预留）· ${totalProducts} 款规格`
              : `${orderedCategories.length} categories · ${formats.length} physical forms (${activeFormats.length} populated / ${reservedFormats.length} reserved) · ${totalProducts} variants`}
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

      {/* Product Categories — clean subgrid-aligned architectural tiles */}
      {(tab === "all" || tab === "categories") && (
        <section className="tax-section" aria-labelledby="tax-categories-head">
          <div className="tax-section-head">
            <h2 id="tax-categories-head">{tr(locale, "Product categories")}</h2>
            <span className="tax-section-note">
              {locale === "zh"
                ? "按产品身份与是否含烟叶划分，每条记录归属唯一类别"
                : "Defined by product identity and tobacco content; one category per SKU"}
            </span>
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
                    <small>{pct >= 1 ? `${pct.toFixed(1)}%` : `${pct.toFixed(1)}%`}</small>
                  </span>
                </div>

                <h3>{category.name[locale]}</h3>
                <p>{category.description[locale]}</p>

                <div className="tax-cat-foot">
                  <div className="tax-share-track" aria-hidden="true">
                    <div
                      className="tax-share-fill"
                      style={{ inlineSize: `${Math.max(pct, 2)}%` }}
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

      {/* Physical Forms — tight architectural ledger for populated forms + quiet strip for 0-count reserved slots */}
      {(tab === "all" || tab === "formats") && (
        <section className="tax-section" aria-labelledby="tax-formats-head">
          <div className="tax-section-head">
            <h2 id="tax-formats-head">{tr(locale, "Physical forms")}</h2>
            <span className="tax-section-note">
              {locale === "zh"
                ? "与产品类别相互独立；按载体物理结构与成型方式划分"
                : "Independent from category; classified by physical structure and matrix"}
            </span>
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
                {activeFormats.map(({ format, group, count, families, pct }) => (
                  <tr key={format.id}>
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
                        <span className="tax-muted">{pct < 0.1 ? "<0.1%" : `${pct.toFixed(1)}%`}</span>
                        <div className="tax-share-track is-inline" aria-hidden="true">
                          <div
                            className="tax-share-fill"
                            style={{ inlineSize: `${Math.max(pct, 1.5)}%` }}
                          />
                        </div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {reservedFormats.length > 0 && (
            <div className="tax-reserved-strip">
              <div className="tax-reserved-head">
                <strong>
                  {locale === "zh"
                    ? `分类体系预留形态（${reservedFormats.length} 种，当前暂无入库记录）`
                    : `Reserved taxonomy forms (${reservedFormats.length}, 0 records currently)`}
                </strong>
                <span>
                  {locale === "zh"
                    ? "经检索已确认现实对应类别（如压制嚼烟块 Days Work / Red Man Plug、南亚口腔烟粉 Mishri / Gul 与美国干鼻烟、颗粒 Gutkha、FDA 曾查处的历史软糖 Krave Nic 及历史复方棒棒糖 NicoPop），后续逐条核验单品来源后再入库，不填充占位条目。"
                    : "Real-world exemplars verified (plugs: Days Work / Red Man Plug; powders: Mishri / Gul / US dry snuff; granule: Gutkha; historical gummy: Krave Nic; historical lollipop: NicoPop); kept at 0 until full SKU-level records are ingested."}
                </span>
              </div>
              <div className="tax-reserved-list">
                {reservedFormats.map(({ format, group }) => (
                  <Link
                    key={format.id}
                    href={`/formats/${format.slug}`}
                    className="tax-reserved-pill"
                  >
                    <span>{format.name[locale]}</span>
                    <small>{group?.name[locale]}</small>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="tax-cross-link">
            <Link href="/formats" className="section-more-link">
              {locale === "zh" ? "查看物理形态参数与感官参考指南" : "Open format parameter & sensory guide"}
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}
