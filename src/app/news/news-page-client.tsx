"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { useLanguage } from "@/components/layout/language-provider";
import { NewsGrid } from "@/components/news/news-grid";
import { homeNews } from "@/data/home-updates";
import { rdLiterature, rdPatents, rdReviews, rdTrends } from "@/data/rd-trends";
import { tr } from "@/lib/i18n";

type EvidenceTab = "trends" | "patents" | "papers" | "reviews";

export default function NewsPageClient() {
  const { locale } = useLanguage();
  const [tab, setTab] = useState<EvidenceTab>("trends");

  return (
    <div className="container page-shell news-archive">
      <Breadcrumb items={[{ label: "Updates" }]} />

      <div className="page-heading">
        <h1>{tr(locale, "Product directions")}</h1>
      </div>

      <section className="ai-outlook-panel" aria-labelledby="ai-rd-heading">
        <div className="ai-outlook-head rd-head-row">
          <div>
            <h2 id="ai-rd-heading">{tr(locale, "Future R&D trend analysis")}</h2>
            <p className="ai-outlook-note">
              {locale === "zh"
                ? "汇总公开专利、同行评审文献、第三方评测与监管限值的综合研判，不构成企业未公开路线图或健康声明。"
                : "Synthesized from public patents, peer-reviewed papers, third-party reviews, and regulatory caps; not corporate roadmaps or health claims."}
            </p>
          </div>

          <div
            className="apple-segmented-tabs"
            role="tablist"
            aria-label={locale === "zh" ? "研判与证据分类" : "Trends & evidence tabs"}
          >
            {[
              { id: "trends" as EvidenceTab, zh: "趋势研判", en: "Trends" },
              { id: "patents" as EvidenceTab, zh: `核心专利 (${rdPatents.length})`, en: `Patents (${rdPatents.length})` },
              { id: "papers" as EvidenceTab, zh: `同行文献 (${rdLiterature.length})`, en: `Papers (${rdLiterature.length})` },
              { id: "reviews" as EvidenceTab, zh: `第三方评测 (${rdReviews.length})`, en: `Reviews (${rdReviews.length})` },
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

        {tab === "trends" && (
          <div className="ai-outlook-grid">
            {rdTrends.map((trend) => (
              <article key={trend.id} className="ai-outlook-card">
                <div className="ai-outlook-meta">{trend.signal[locale]}</div>
                <h3>{trend.title[locale]}</h3>
                <p>{trend.body[locale]}</p>
                <div className="rd-evidence-links">
                  {trend.evidence.map((ev) => (
                    <a key={ev.url} href={ev.url} target="_blank" rel="noreferrer">
                      {ev.label}
                      {"\u2060"}
                      <ArrowUpRight size={12} aria-hidden="true" />
                    </a>
                  ))}
                </div>
                <Link href={trend.link.href} className="ai-outlook-link">
                  {trend.link[locale]}
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        )}

        {tab === "patents" && (
          <div className="rd-table-wrap">
            <table className="rd-evidence-table">
              <thead>
                <tr>
                  <th>{locale === "zh" ? "公开号" : "Publication"}</th>
                  <th>{locale === "zh" ? "方向" : "Pillar"}</th>
                  <th>{locale === "zh" ? "申请人 / 技术要点" : "Assignee & summary"}</th>
                  <th className="is-num">{locale === "zh" ? "公开日期" : "Date"}</th>
                </tr>
              </thead>
              <tbody>
                {rdPatents.map((pat) => (
                  <tr key={pat.pubNo}>
                    <td>
                      <a href={pat.url} target="_blank" rel="noreferrer" className="rd-mono-link tabular">
                        {pat.pubNo}
                        {"\u2060"}
                        <ArrowUpRight size={12} aria-hidden="true" />
                      </a>
                    </td>
                    <td className="rd-nowrap">{pat.pillar}</td>
                    <td>
                      <strong>{pat.assignee}</strong> · <span>{pat.title}</span>
                      <p>{pat.summary[locale]}</p>
                      {pat.note && <small className="rd-muted-note">{pat.note[locale]}</small>}
                    </td>
                    <td className="is-num tabular rd-nowrap">{pat.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === "papers" && (
          <div className="rd-table-wrap">
            <table className="rd-evidence-table">
              <thead>
                <tr>
                  <th>{locale === "zh" ? "文献编号" : "ID"}</th>
                  <th>{locale === "zh" ? "机构属性" : "Funding / COI"}</th>
                  <th>{locale === "zh" ? "标题与主要发现" : "Citation & key finding"}</th>
                </tr>
              </thead>
              <tbody>
                {rdLiterature.map((paper) => (
                  <tr key={paper.pmid}>
                    <td className="rd-nowrap">
                      <a href={paper.url} target="_blank" rel="noreferrer" className="rd-mono-link tabular">
                        {paper.pmcid ?? `PMID ${paper.pmid}`}
                        {"\u2060"}
                        <ArrowUpRight size={12} aria-hidden="true" />
                      </a>
                    </td>
                    <td className="rd-nowrap">
                      <span className={`rd-coi-badge${paper.isIndustry ? " is-industry" : " is-indep"}`}>
                        {paper.affiliation[locale]}
                      </span>
                    </td>
                    <td>
                      <strong>{paper.citation}</strong>
                      <p>{paper.finding[locale]}</p>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === "reviews" && (
          <div className="rd-reviews-grid">
            {rdReviews.map((rev) => (
              <article key={`${rev.brand}-${rev.source}`} className="rd-review-card">
                <div className="rd-review-head">
                  <strong>{rev.brand}</strong>
                  <span className="tabular">
                    {rev.source} · {rev.date}
                  </span>
                </div>
                <p>{rev.summary[locale]}</p>
                <a href={rev.url} target="_blank" rel="noreferrer" className="ai-outlook-link">
                  {locale === "zh" ? "查看原评测" : "Source review"}
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        )}
      </section>

      <div className="news-section-head">
        <h2>{locale === "zh" ? "产品与工艺动态" : "Product & format releases"}</h2>
      </div>
      <NewsGrid items={homeNews} locale={locale} />
    </div>
  );
}
