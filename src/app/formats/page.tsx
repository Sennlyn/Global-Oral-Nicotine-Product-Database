"use client";

import { ExternalLink } from "lucide-react";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { FormatCard } from "@/components/formats/format-card";
import { formatGroups, formats, resolveFormatId } from "@/data/formats";
import { products } from "@/data/products";
import { tr } from "@/lib/i18n";
import { useLanguage } from "@/components/layout/language-provider";

const referenceTopics = [
  {
    key: "dosage",
    title: {
      en: "mg/unit vs. mg/g (loading dose vs. density)",
      zh: "单份毫克（mg/unit）与浓度（mg/g）",
    },
    body: {
      en: "mg/pouch or mg/unit states total nominal nicotine mass inside one portion (loading dose), while mg/g states concentration relative to unit mass (unitWeightMg). A heavier regular pouch and a mini pouch at equal mg/g carry different unit totals, and neither figure measures systemic absorption.",
      zh: "mg/pouch（mg/unit）表示单个单位所含标称尼古丁总量，而 mg/g 表示相对填料质量的浓度密度；相同 mg/g 下，大号袋与迷你袋单份总剂量不同。两者均属于配方标称载荷量，不直接代表人体实际吸收剂量。",
    },
  },
  {
    key: "dots",
    title: {
      en: "Brand dot & tier scales (non-standardized)",
      zh: "品牌圆点与强度等级（不可跨品牌换算）",
    },
    body: {
      en: "Visual dot, square, or star indicators (1–3, 1–5, or 1–6 dots) reflect each brand's internal scale only. Across manufacturers, an identical dot count corresponds to markedly different mg/unit values; cross-brand comparison relies on numeric mg/unit, mg/g, and unit mass.",
      zh: "罐身常见圆点、方块或星级标尺（1–3 格、1–5 格或 1–6 格）仅代表单一品牌内部体系；不同厂家相同圆点数对应的实际毫克差距很大，跨品牌对照应依据 mg/unit、mg/g 与单份质量。",
    },
  },
  {
    key: "pH-moisture",
    title: {
      en: "Moisture & pH absorption kinetics",
      zh: "水分活度、pH 与黏膜释放速率",
    },
    body: {
      en: "Dry-surface formulations rely on saliva hydration before mobilizing nicotine, yielding slower initial release, whereas pre-moistened systems mobilize active solutes earlier. Because nicotine is a weak base (pKa ~8.0), alkaline formulations increase unprotonated free-base fraction (Mallock et al. observed median pH 8.8 and 86% free-base across 44 pouches), accelerating buccal permeation.",
      zh: "干型袋依赖唾液渗入水合后方开始释放，起始曲线较缓；预润湿配方溶解动员更快。尼古丁为弱碱（pKa 约 8.0），偏碱性基质会提升非质子化游离碱比例（Mallock 等测得 44 款样品中位 pH 8.8、游离碱占比 86%），从而提高经口腔黏膜透过效率。",
    },
  },
  {
    key: "cooling",
    title: {
      en: "TRPM8 cooling & perceived intensity",
      zh: "清凉受体 TRPM8 与体感强度差异",
    },
    body: {
      en: "Menthol and odorless synthetic coolants such as WS-3 activate cold-sensing TRPM8 receptors in oral trigeminal fibers (Jabba et al., PMC10753027). Mint tingling and cooling can heighten subjective perceived kick or mask harshness even when nominal mg/unit nicotine is identical to unflavored variants.",
      zh: "薄荷醇及无气味合成清凉剂（如 WS-3）会激活口腔冷觉受体 TRPM8（Jabba 等，PMC10753027）。相同 mg/unit 剂量下，清凉与刺痛感常改变使用者的主观强度感知并掩蔽高碱度刺激。",
    },
  },
] as const;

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

      <section className="content-panel section-spacer" aria-labelledby="parameter-reference-heading">
        <h2 id="parameter-reference-heading">
          {locale === "zh" ? "参数与感官机制参考" : "Parameter & Sensory Reference"}
        </h2>
        <div className="spec-table">
          {referenceTopics.map((topic) => (
            <div className="spec-row" key={topic.key}>
              <span>{topic.title[locale]}</span>
              <strong>{topic.body[locale]}</strong>
            </div>
          ))}
        </div>
        <p className="detail-note">
          {locale === "zh" ? "文献参考：" : "Scientific references: "}
          <a
            href="https://pubmed.ncbi.nlm.nih.gov/38378209/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            Mallock et al. (Tob Control, PMID 38378209)
            <ExternalLink size={12} aria-hidden="true" style={{ marginInlineStart: 4, display: "inline" }} />
          </a>
          {" · "}
          <a
            href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10753027/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            Jabba et al. (Tob Control, PMC10753027)
            <ExternalLink size={12} aria-hidden="true" style={{ marginInlineStart: 4, display: "inline" }} />
          </a>
        </p>
      </section>
    </div>
  );
}
