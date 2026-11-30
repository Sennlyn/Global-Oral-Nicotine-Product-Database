"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { brands } from "@/data/products";
import { tr } from "@/lib/i18n";
import { useLanguage } from "@/components/layout/language-provider";

export default function AboutPage() {
  const { locale } = useLanguage();

  return (
    <div className="container page-shell">
      <Breadcrumb items={[{ label: "About" }]} />

      <div className="page-heading">
        <h1>{tr(locale, "About GONPD")}</h1>
        <p>
          {locale === "zh"
            ? "全球口含尼古丁产品数据库（GONPD）的收录范围、品牌分级架构与来源标准。"
            : "Scope, brand-first architecture, and source methodology for the Global Oral Nicotine Product Database."}
        </p>
      </div>

      <div className="about-main">
        <section className="content-panel">
          <h2>{tr(locale, "Scope")}</h2>
          <p>
            {locale === "zh"
              ? "GONPD 专注于全球非吸入式口含尼古丁与传统口含无烟烟草制品，覆盖尼古丁袋、口腔溶解膜、口香糖与糖果、含片与片剂、棒状载体，以及瑞典式 Snus、湿鼻烟、嚼烟和可溶烟草历史样本。"
              : "GONPD indexes non-inhaled oral nicotine and smokeless tobacco formulations worldwide—spanning nicotine pouches, oral films, gum and confectionery, lozenges and tablets, oral sticks, snus, moist snuff, and chewing tobacco."}
          </p>
          <p>
            {locale === "zh"
              ? "普通卷烟、雪茄、电子烟、加热不燃烧烟及水烟等吸入类产品不予收录。"
              : "Inhaled products—ordinary cigarettes, cigars, e-cigarettes, heated tobacco sticks, and waterpipes—are excluded."}
          </p>
        </section>

        <section className="content-panel">
          <h2>{locale === "zh" ? "品牌优先级与分级结构" : "Brand-first hierarchy"}</h2>
          <p>
            {locale === "zh"
              ? `全库将 ${brands.length} 个品牌划分为清晰四层：1）现行消费与研发口含尼古丁品牌优先置于主视觉位置；2）持牌 NRT 口用戒烟制剂分列其旁；3）现行传统口含无烟烟草品牌独立列于次级区；4）已停产、市场注销及学术采样记录统一归入历史研究档案区。`
              : "Brands are partitioned into four distinct tiers: active consumer & R&D oral nicotine brands lead the index, followed by licensed OTC NRT brands, current oral smokeless tobacco brands, and a dedicated discontinued & historical research archive."}
          </p>
        </section>

        <section className="content-panel">
          <h2>{tr(locale, "Sources & verification")}</h2>
          <p>
            {locale === "zh"
              ? "每条产品规格与配图均关联至品牌官网、制造商说明书、药监／烟草监管名录、科研论文或主要零售页面；未刊印的配方参数保持空白，不使用其他口味或强度的包装图替代。"
              : "Every specification and photograph links directly to official brand sites, manufacturer leaflets, regulatory registers, scientific literature, or major retail catalogs. Unprinted attributes remain blank, and packaging photos always match the exact selected variant."}
          </p>
        </section>

        <section className="content-panel">
          <h2>{tr(locale, "Data architecture")}</h2>
          <p>
            {locale === "zh"
              ? "产品类别、物理形态、口味风味、品牌所属国、实际制造地、产品生命周期与具体国家上市状态均作为独立正交字段记录，支持多维筛选与跨产品对比。"
              : "Category, physical form, flavor, brand affiliation country, manufacturing origin, lifecycle status, and country-level market status are modeled as independent dimensions across filters, monographs, and comparisons."}
          </p>
          <div className="about-links">
            <Link href="/brands">
              {tr(locale, "Browse brands")} <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
            <Link href="/categories">
              {tr(locale, "View classification")} <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
            <Link href="/products/template">
              {tr(locale, "View record schema")} <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
