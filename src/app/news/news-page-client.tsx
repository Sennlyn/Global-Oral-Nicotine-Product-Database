"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { useLanguage } from "@/components/layout/language-provider";
import { NewsGrid } from "@/components/news/news-grid";
import { homeNews } from "@/data/home-updates";
import { tr } from "@/lib/i18n";

const AI_RD_TRENDS = [
  {
    id: "substrates",
    title: {
      en: "Substrate shift beyond cellulose",
      zh: "载体基质突破单一纤维素",
    },
    signal: {
      en: "Inorganic & plant-fiber matrices",
      zh: "无机多孔载体与可再生植物纤维",
    },
    body: {
      en: "Products such as KLAR (SERATEK® calcium bioceramic) and NOAT (microplastic-free oat fiber) indicate R&D moving past standard microcrystalline cellulose toward engineered release kinetics and neutral-pH gum comfort.",
      zh: "KLAR（SERATEK® 钙基生物陶瓷）与 NOAT（零微塑料燕麦纤维）表明研发正由传统微晶纤维素转向孔隙结构可控、降低黏膜刺激的替代基质体系。",
    },
    link: { href: "/products?brand=klar", en: "KLAR records", zh: "查看 KLAR" },
  },
  {
    id: "dissolvables",
    title: {
      en: "Zero-waste fully dissolvable formats",
      zh: "全溶免弃微剂型渗透加速",
    },
    signal: {
      en: "Tablets, pearls & <1 mm oral films",
      zh: "可溶片、多层珠粒与超薄压制膜",
    },
    body: {
      en: "ZYN Melts (1–2 mg tablets), PERLZ (7 mm multilayer pearls, 10–12 min dissolution), and ZAR AirPouch (<1 mm DuraPress films) target lower per-unit dosing gradients and eliminate spent-pouch disposal.",
      zh: "ZYN Melts（1–2 mg 全溶片）、PERLZ（7 mm 多层缓释珠粒，10–12 分钟溶尽）与 ZAR AirPouch（不足 1 mm 压制膜）均在探索低剂量梯度与免弃体验。",
    },
    link: { href: "/formats", en: "Format guide", zh: "查看形态指南" },
  },
  {
    id: "kinetics",
    title: {
      en: "Coupled moisture, pH & sensory tuning",
      zh: "水分、pH 与凉感剂协同调控",
    },
    signal: {
      en: "Release rate vs. regulatory caps",
      zh: "限值框架下的释放动力学微调",
    },
    body: {
      en: "With caps like Denmark's 9 mg/pouch and Poland's 20 mg/g, formulation work focuses on fleece softness (on! PLUS), higher moisture (VELO Plus), burst capsules (Lucy Breakers), and TRPM8 cooling agents (WS-3) to shape sensory profiles without raising nominal mg.",
      zh: "在丹麦 9 mg/袋与波兰 20 mg/g 等限值下，研发聚焦软触感袋膜（on! PLUS）、高湿配方（VELO Plus）、爆珠控释（Lucy Breakers）及 TRPM8 凉感剂（WS-3），在不提高标称毫克数前提下调节释放速率与感官刺激。",
    },
    link: { href: "/countries#regulations", en: "Policy limits", zh: "查看政策限值" },
  },
  {
    id: "compliance",
    title: {
      en: "Compliance-led SKU simplification",
      zh: "合规导向的配方透明与减塑包装",
    },
    signal: {
      en: "Listing rigor & paperboard packs",
      zh: "逐 SKU 审查与非塑料容器",
    },
    body: {
      en: "SKU-level FDA PMTA/MRTP orders, EU excise monitoring, and additive restrictions accelerate standardized packaging, tighter ingredient disclosure, and recyclable paperboard containers (e.g. NOAT).",
      zh: "逐 SKU 的 FDA PMTA／MRTP 审查、欧盟消费税监测及添加剂限制正在推动配方精简、成分定量披露与全纸化可回收包装结构（如 NOAT）。",
    },
    link: { href: "/brands", en: "Brand index", zh: "浏览品牌索引" },
  },
];

export default function NewsPageClient() {
  const { locale } = useLanguage();

  return (
    <div className="container page-shell news-archive">
      <Breadcrumb items={[{ label: "Updates" }]} />

      <div className="page-heading">
        <h1>{tr(locale, "Product directions")}</h1>
      </div>

      <section className="ai-outlook-panel" aria-labelledby="ai-rd-heading">
        <div className="ai-outlook-head">
          <h2 id="ai-rd-heading">{tr(locale, "AI R&D Trend Analysis")}</h2>
          <p className="ai-outlook-note">
            {locale === "zh"
              ? "基于库内已披露产品形态、监管限值与公开学术文献的 AI 综合研判，不构成企业未公开路线图或健康声明。"
              : "AI-synthesized outlook derived from cataloged formats, regulatory caps, and cited literature; not confirmed corporate roadmaps or health claims."}
          </p>
        </div>

        <div className="ai-outlook-grid">
          {AI_RD_TRENDS.map((trend) => (
            <article key={trend.id} className="ai-outlook-card">
              <div className="ai-outlook-meta">{trend.signal[locale]}</div>
              <h3>{trend.title[locale]}</h3>
              <p>{trend.body[locale]}</p>
              <Link href={trend.link.href} className="ai-outlook-link">
                {trend.link[locale]}
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <div className="news-section-head">
        <h2>{locale === "zh" ? "产品与工艺动态" : "Product & format releases"}</h2>
      </div>
      <NewsGrid items={homeNews} locale={locale} />
    </div>
  );
}
