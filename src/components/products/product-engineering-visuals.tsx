"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import type { Product } from "@/types/catalog";
import { categories, resolveCategoryId } from "@/data/categories";
import { formats, resolveFormatId } from "@/data/formats";
import { products } from "@/data/products";
import { normalizedFlavorGroup, unitNicotineMg } from "@/lib/catalog";
import { groupProductFamilies, productFamilyId, variantLabel } from "@/lib/product-families";
import { nicotineFreeBasePct } from "@/data/literature-benchmarks";
import { tr, type Locale } from "@/lib/i18n";

const FLAVOR_LABELS: Record<string, { en: string; zh: string }> = {
  mint: { en: "Mint", zh: "薄荷" },
  fruit: { en: "Fruit & Berry", zh: "水果与浆果" },
  citrus: { en: "Citrus", zh: "柑橘" },
  coffee: { en: "Coffee", zh: "咖啡" },
  tea: { en: "Tea & Matcha", zh: "茶韵与抹茶" },
  spice: { en: "Spice & Licorice", zh: "香料与甘草" },
  specialty: { en: "Beverage & Specialty", zh: "饮品与特调" },
  tobacco: { en: "Tobacco & Original", zh: "烟草与原味" },
  unflavored: { en: "Unflavored", zh: "无味" },
};

function computePercentile(sorted: number[], val: number): number {
  if (!sorted.length) return 0;
  const belowOrEqual = sorted.filter((x) => x <= val).length;
  return Math.round((belowOrEqual / sorted.length) * 100);
}

/** Returns recorded SKU dimensions first, otherwise sourced typical reference dimensions (L × W × H mm). */
function resolvePouchDimensions(
  product: Product,
  sizeLabel?: string,
): { length: string; width: string; height: string; noteZh: string; noteEn: string; exact: boolean } {
  const s = (sizeLabel ?? "").trim();
  const lower = s.toLowerCase();
  const name = product.productName.toLowerCase();

  // 1. Parse exact recorded dimensions like "28 × 14 × 4.5 mm" or "34 x 14 x 4 mm"
  const explicitMatch = s.match(/(\d+(?:\.\d+)?)\s*[×x]\s*(\d+(?:\.\d+)?)(?:\s*[×x]\s*(\d+(?:\.\d+)?))?\s*mm/i);
  if (explicitMatch) {
    return {
      length: `${explicitMatch[1]} mm`,
      width: `${explicitMatch[2]} mm`,
      height: explicitMatch[3] ? `${explicitMatch[3]} mm` : "未公开",
      noteZh: "本条记录已载明的公开尺寸规格",
      noteEn: "Recorded dimensions on this entry",
      exact: true,
    };
  }

  // 2. Fallback to sourced public reference dimensions
  if (product.brandId === "zyn" && (lower.includes("mini") || name.includes("mini dry"))) {
    return {
      length: "≈28 mm",
      width: "≈13 mm",
      height: "≈2 mm",
      noteZh: "公开零售参考尺寸（随批次微调）",
      noteEn: "Public retail reference dims (batch variance)",
      exact: false,
    };
  }
  if (product.brandId === "zyn" && lower.includes("slim")) {
    return {
      length: "≈34 mm",
      width: "≈14 mm",
      height: "≈4 mm",
      noteZh: "公开零售参考尺寸（随批次微调）",
      noteEn: "Public retail reference dims (batch variance)",
      exact: false,
    };
  }
  if (product.brandId === "on-plus") {
    return {
      length: "≈27.5 mm",
      width: "≈10.5 mm",
      height: "未公开",
      noteZh: "公开评测参考尺寸",
      noteEn: "Public review reference dims",
      exact: false,
    };
  }
  if (lower.includes("super slim")) {
    return {
      length: "≈34 mm",
      width: "≈6–8 mm",
      height: "未公开",
      noteZh: "行业典型 Super Slim 参考区间",
      noteEn: "Typical Super Slim reference range",
      exact: false,
    };
  }
  if (lower.includes("mini")) {
    return {
      length: "≈26–30 mm",
      width: "≈8–13 mm",
      height: "未公开",
      noteZh: "行业典型 Mini 参考区间",
      noteEn: "Typical Mini reference range",
      exact: false,
    };
  }
  if (lower.includes("large") || lower.includes("original") || lower.includes("regular")) {
    return {
      length: "≈37 mm",
      width: "≈14 mm",
      height: "未公开",
      noteZh: "行业典型 Large / Original 参考区间",
      noteEn: "Typical Large / Original reference range",
      exact: false,
    };
  }
  return {
    length: "≈34 mm",
    width: "≈10 mm",
    height: "未公开",
    noteZh: "行业典型 Slim 参考尺寸（非单品实测）",
    noteEn: "Typical Slim reference dims (not SKU-measured)",
    exact: false,
  };
}

/** 1. Dual-view Physical Form Engineering Schematic SVG — top + side thickness profile with reference dimensions. */
export function PhysicalFormSchematic({
  product,
  locale,
}: {
  product: Product;
  locale: Locale;
}) {
  const fmtId = resolveFormatId(product.formatId);
  const format = formats.find((f) => f.id === fmtId);
  const spec = product.specifications;
  const unitWeightMg = "unitWeightMg" in spec ? spec.unitWeightMg : undefined;
  const moisture = "moisture" in spec ? spec.moisture : undefined;
  const sizeLabel = "pouchSize" in spec ? spec.pouchSize : undefined;
  const thickness = "filmThicknessMm" in spec ? spec.filmThicknessMm : undefined;
  const dims =
    "dimensionsMm" in spec && spec.dimensionsMm ? String(spec.dimensionsMm) : undefined;
  const routeText = product.deliveryRoute
    ?.slice(0, 2)
    .map((r) => tr(locale, r.replaceAll("-", " ")))
    .join(" / ");
  const refDims = fmtId === "pouch" ? resolvePouchDimensions(product, sizeLabel) : undefined;

  const renderBlueprint = () => {
    if (fmtId === "pouch") {
      const isMini = sizeLabel?.toLowerCase().includes("mini");
      const isSlim = sizeLabel?.toLowerCase().includes("slim");
      const rx = isMini ? 16 : isSlim ? 12 : 16;
      const pw = isMini ? 132 : isSlim ? 172 : 154;
      const ph = isMini ? 68 : isSlim ? 56 : 68;
      const px = 48;
      const py = 68 + (68 - ph) / 2;
      const hLabel = refDims?.height === "未公开" ? (locale === "zh" ? "厚度未公开" : "H n/a") : refDims?.height ?? "";

      return (
        <g>
          {/* Top View Title */}
          <text x={px + pw / 2} y="30" textAnchor="middle" className="pd-svg-title">
            {locale === "zh" ? "俯视平面" : "Top plan"}
            {moisture ? ` · ${tr(locale, moisture)}` : ""}
          </text>

          {/* Outer fleece pouch */}
          <rect
            x={px}
            y={py}
            width={pw}
            height={ph}
            rx={rx}
            fill="#ebf5f1"
            stroke="#135d43"
            strokeWidth="2"
          />
          <rect
            x={px + 7}
            y={py + 7}
            width={pw - 14}
            height={ph - 14}
            rx={Math.max(rx - 5, 6)}
            fill="#ffffff"
            stroke="#9bc0b0"
            strokeWidth="1.2"
            strokeDasharray="4 3"
          />
          {Array.from({ length: 12 }).map((_, i) => {
            const col = i % 4;
            const row = Math.floor(i / 4);
            const cx = px + 26 + col * ((pw - 52) / 3);
            const cy = py + 20 + row * ((ph - 40) / 2);
            return (
              <circle
                key={i}
                cx={cx}
                cy={cy}
                r={moisture === "moist" ? 2.8 : 2}
                fill={moisture === "moist" ? "#135d43" : "#6e6e73"}
                fillOpacity={moisture === "moist" ? 0.36 : 0.28}
              />
            );
          })}

          {/* Length callout (bottom) */}
          <line x1={px} x2={px + pw} y1={py + ph + 18} y2={py + ph + 18} stroke="#515154" strokeWidth="1" />
          <line x1={px} x2={px} y1={py + ph + 13} y2={py + ph + 23} stroke="#515154" strokeWidth="1" />
          <line x1={px + pw} x2={px + pw} y1={py + ph + 13} y2={py + ph + 23} stroke="#515154" strokeWidth="1" />
          <text x={px + pw / 2} y={py + ph + 33} textAnchor="middle" className="pd-svg-label">
            L {dims ?? refDims?.length}
          </text>

          {/* Width callout (left) */}
          <line x1={px - 14} x2={px - 14} y1={py} y2={py + ph} stroke="#515154" strokeWidth="1" />
          <line x1={px - 19} x2={px - 9} y1={py} y2={py} stroke="#515154" strokeWidth="1" />
          <line x1={px - 19} x2={px - 9} y1={py + ph} y2={py + ph} stroke="#515154" strokeWidth="1" />
          <text
            x={px - 22}
            y={py + ph / 2 + 3}
            textAnchor="end"
            className="pd-svg-label"
          >
            W {refDims?.width}
          </text>

          {/* Side Cross-section Thickness View (right column) */}
          <g transform="translate(242, 0)">
            <text x="42" y="30" textAnchor="middle" className="pd-svg-title">
              {locale === "zh" ? "侧视剖面" : "Side profile"}
            </text>
            <path
              d="M 8 102 C 16 84, 68 84, 76 102 C 68 120, 16 120, 8 102 Z"
              fill="#ebf5f1"
              stroke="#135d43"
              strokeWidth="2"
            />
            <line x1="16" x2="68" y1="102" y2="102" stroke="#9bc0b0" strokeDasharray="3 3" strokeWidth="1" />
            <line x1="86" x2="86" y1="88" y2="116" stroke="#515154" strokeWidth="1" />
            <line x1="81" x2="91" y1="88" y2="88" stroke="#515154" strokeWidth="1" />
            <line x1="81" x2="91" y1="116" y2="116" stroke="#515154" strokeWidth="1" />
            <text x="42" y="138" textAnchor="middle" className="pd-svg-label">
              H {hLabel}
            </text>
            {sizeLabel && (
              <text x="42" y="156" textAnchor="middle" className="pd-svg-label">
                {sizeLabel}
              </text>
            )}
          </g>

          {/* Source note inside blueprint bottom */}
          <text x="170" y="206" textAnchor="middle" className="pd-svg-label" fillOpacity="0.82">
            {refDims ? (locale === "zh" ? refDims.noteZh : refDims.noteEn) : ""}
          </text>
        </g>
      );
    }

    if (fmtId === "film") {
      return (
        <g>
          <polygon
            points="78,108 246,88 280,120 112,142"
            fill="#ebf5f1"
            stroke="#135d43"
            strokeWidth="2"
          />
          <polygon
            points="78,108 112,142 112,148 78,114"
            fill="#9bc0b0"
            stroke="#135d43"
            strokeWidth="1"
          />
          <polygon
            points="112,142 280,120 280,126 112,148"
            fill="#cfe4da"
            stroke="#135d43"
            strokeWidth="1"
          />
          <line x1="292" x2="292" y1="112" y2="134" stroke="#135d43" strokeWidth="1.2" />
          <text x="298" y="126" className="pd-svg-label">
            {thickness ? `${thickness} mm` : "<1 mm"}
          </text>
          <text x="170" y="48" textAnchor="middle" className="pd-svg-title">
            {locale === "zh" ? "超薄层压口含膜结构示意" : "Ultra-thin oral film schematic"}
          </text>
          <text x="170" y="186" textAnchor="middle" className="pd-svg-label">
            {dims ?? (locale === "zh" ? "高比表面积 · 颊黏膜贴合" : "High surface area · buccal contact")}
          </text>
        </g>
      );
    }

    if (fmtId === "bead-pellet") {
      return (
        <g>
          <circle cx="158" cy="116" r="54" fill="#ebf5f1" stroke="#135d43" strokeWidth="2" />
          <circle cx="158" cy="116" r="37" fill="#d3e9de" stroke="#135d43" strokeWidth="1.2" strokeDasharray="3 3" />
          <circle cx="158" cy="116" r="19" fill="#135d43" fillOpacity="0.24" stroke="#135d43" strokeWidth="1.5" />
          <line x1="210" x2="246" y1="96" y2="84" stroke="#515154" strokeWidth="1" />
          <text x="252" y="88" className="pd-svg-label">{locale === "zh" ? "外溶层" : "Outer shell"}</text>
          <line x1="176" x2="246" y1="118" y2="128" stroke="#515154" strokeWidth="1" />
          <text x="252" y="132" className="pd-svg-label">{locale === "zh" ? "活性核层" : "Active core"}</text>
          <text x="170" y="40" textAnchor="middle" className="pd-svg-title">
            {locale === "zh" ? "多层可溶微珠剖面示意" : "Multilayer soluble pearl schematic"}
          </text>
          <text x="170" y="196" textAnchor="middle" className="pd-svg-label">
            {dims ?? (locale === "zh" ? "无需吐出 · 逐层溶解" : "No disposal · gradual dissolution")}
          </text>
        </g>
      );
    }

    if (fmtId === "tablet" || fmtId === "lozenge") {
      return (
        <g>
          <ellipse cx="170" cy="128" rx="68" ry="22" fill="#d3e9de" stroke="#135d43" strokeWidth="1.6" />
          <path
            d="M 102 106 L 102 128 A 68 22 0 0 0 238 128 L 238 106 Z"
            fill="#ebf5f1"
            stroke="#135d43"
            strokeWidth="1.6"
          />
          <ellipse cx="170" cy="106" rx="68" ry="22" fill="#ffffff" stroke="#135d43" strokeWidth="2" />
          <line x1="126" x2="214" y1="106" y2="106" stroke="#9bc0b0" strokeWidth="1.2" strokeDasharray="4 3" />
          <text x="170" y="48" textAnchor="middle" className="pd-svg-title">
            {fmtId === "tablet"
              ? locale === "zh"
                ? "压制片剂溶蚀示意"
                : "Compressed tablet schematic"
              : locale === "zh"
                ? "含片基质缓慢溶解示意"
                : "Dissolvable lozenge schematic"}
          </text>
          <text x="170" y="186" textAnchor="middle" className="pd-svg-label">
            {locale === "zh" ? "全溶固体载体 · 免弃残留" : "Fully dissolvable solid matrix"}
          </text>
        </g>
      );
    }

    if (fmtId === "gum" || fmtId === "gummy") {
      return (
        <g>
          <rect x="108" y="80" width="124" height="72" rx="22" fill="#ebf5f1" stroke="#135d43" strokeWidth="2" />
          <rect x="124" y="92" width="92" height="48" rx="14" fill="#ffffff" stroke="#9bc0b0" strokeWidth="1.2" />
          <text x="170" y="120" textAnchor="middle" className="pd-svg-label">
            {fmtId === "gum"
              ? locale === "zh"
                ? "胶基载药核"
                : "Elastomer matrix"
              : locale === "zh"
                ? "凝胶软糖基质"
                : "Gelatin / pectin gel"}
          </text>
          <text x="170" y="48" textAnchor="middle" className="pd-svg-title">
            {fmtId === "gum"
              ? locale === "zh"
                ? "咀嚼控释口香糖示意"
                : "Chew-release gum schematic"
              : locale === "zh"
                ? "软糖载体剖面示意"
                : "Gummy carrier schematic"}
          </text>
          <text x="170" y="186" textAnchor="middle" className="pd-svg-label">
            {locale === "zh" ? "机械咀嚼触发释放" : "Mastication-modulated release"}
          </text>
        </g>
      );
    }

    return (
      <g>
        {fmtId === "stick" ? (
          <>
            <rect x="64" y="106" width="212" height="22" rx="11" fill="#ebf5f1" stroke="#135d43" strokeWidth="2" />
            <line x1="92" x2="248" y1="117" y2="117" stroke="#9bc0b0" strokeWidth="1.4" strokeDasharray="6 4" />
            <text x="170" y="54" textAnchor="middle" className="pd-svg-title">
              {locale === "zh" ? "浸渍棒状载体示意" : "Infused stick carrier schematic"}
            </text>
          </>
        ) : (
          <>
            <path
              d="M 88 152 Q 126 76 170 78 Q 214 76 252 152 Z"
              fill="#f6f4ee"
              stroke="#645534"
              strokeWidth="2"
            />
            {Array.from({ length: 14 }).map((_, i) => (
              <circle
                key={i}
                cx={118 + (i % 7) * 18}
                cy={122 + Math.floor(i / 7) * 14}
                r="2.4"
                fill="#645534"
                fillOpacity="0.45"
              />
            ))}
            <text x="170" y="50" textAnchor="middle" className="pd-svg-title">
              {locale === "zh" ? "非预分装烟草／颗粒形态示意" : "Loose / particulate form schematic"}
            </text>
          </>
        )}
        <text x="170" y="186" textAnchor="middle" className="pd-svg-label">
          {format?.name[locale] ?? fmtId}
        </text>
      </g>
    );
  };

  return (
    <figure className="pd-visual-block">
      <div className="pd-block-head">
        <h3>{locale === "zh" ? "物理形态工程示意" : "Form architecture schematic"}</h3>
        <span className="pd-inline-meta">{format?.name[locale] ?? fmtId}</span>
      </div>

      <div className="pd-visual-well">
        <svg
          viewBox="0 0 340 220"
          className="pd-svg"
          role="img"
          aria-label={locale === "zh" ? `${format?.name.zh ?? fmtId}物理形态结构示意图` : `${format?.name.en ?? fmtId} schematic diagram`}
        >
          <line x1="18" x2="322" y1="114" y2="114" stroke="#1d1d1f" strokeOpacity="0.045" strokeDasharray="3 4" />
          <line x1="170" x2="170" y1="16" y2="206" stroke="#1d1d1f" strokeOpacity="0.045" strokeDasharray="3 4" />
          {renderBlueprint()}
        </svg>
      </div>

      <figcaption className="pd-visual-caption tabular">
        <span>
          {unitWeightMg !== undefined
            ? `${locale === "zh" ? "单份" : "Unit"} ${unitWeightMg} mg`
            : format?.name[locale] ?? fmtId}
          {routeText ? ` · ${routeText}` : ""}
        </span>
        <span className="pd-muted">
          {locale === "zh" ? "结构示意（非显微实拍）" : "Schematic only (not micrograph)"}
        </span>
      </figcaption>
    </figure>
  );
}

/** 2. Specification Percentile Radar Chart computed live from the real category catalog. */
export function SpecPercentileRadar({
  product,
  locale,
}: {
  product: Product;
  locale: Locale;
}) {
  const catId = resolveCategoryId(product.categoryId);
  const category = categories.find((c) => c.id === catId);

  const radarData = useMemo(() => {
    const peers = products.filter((p) => resolveCategoryId(p.categoryId) === catId);
    const getPack = (p: Product) => {
      const s = p.specifications;
      return "portionsPerCan" in s
        ? s.portionsPerCan
        : "unitsPerPack" in s
          ? s.unitsPerPack
          : "piecesPerPack" in s
            ? s.piecesPerPack
            : undefined;
    };
    const getMass = (p: Product) =>
      "unitWeightMg" in p.specifications ? p.specifications.unitWeightMg : undefined;
    const getNetWt = (p: Product) =>
      "netWeightG" in p.specifications ? p.specifications.netWeightG : undefined;

    const defs: {
      key: string;
      label: string;
      unit: string;
      getter: (p: Product) => number | undefined;
    }[] = [
      { key: "dose", label: locale === "zh" ? "单份尼古丁" : "Nicotine / unit", unit: "mg", getter: unitNicotineMg },
      {
        key: "density",
        label: locale === "zh" ? "尼古丁浓度" : "Concentration",
        unit: "mg/g",
        getter: (p) => p.nicotine?.nicotinePerGram,
      },
      { key: "mass", label: locale === "zh" ? "单份净重" : "Unit net wt.", unit: "mg", getter: getMass },
      { key: "pack", label: locale === "zh" ? "每包份数" : "Pack count", unit: "", getter: getPack },
      { key: "netwt", label: locale === "zh" ? "整包净重" : "Pack net wt.", unit: "g", getter: getNetWt },
      {
        key: "total",
        label: locale === "zh" ? "整包尼古丁" : "Total nic./pack",
        unit: "mg",
        getter: (p) => p.nicotine?.totalNicotine,
      },
    ];

    const missingLabels: string[] = [];
    const axes = defs
      .map((def) => {
        const val = def.getter(product);
        const vals = peers
          .map(def.getter)
          .filter((n): n is number => typeof n === "number" && Number.isFinite(n))
          .sort((a, b) => a - b);
        if (val === undefined || vals.length < 3) {
          missingLabels.push(def.label);
          return null;
        }
        return {
          ...def,
          value: val,
          percentile: computePercentile(vals, val),
          median: vals[Math.floor(vals.length / 2)],
          n: vals.length,
        };
      })
      .filter((x): x is NonNullable<typeof x> => Boolean(x));

    return { axes, missingLabels, totalCandidates: defs.length, peerCount: peers.length };
  }, [catId, locale, product]);

  if (radarData.axes.length < 3) {
    return (
      <figure className="pd-visual-block">
        <div className="pd-block-head">
          <h3>{locale === "zh" ? "同品类规格分位" : "Category percentile profile"}</h3>
          <span className="pd-inline-meta tabular">
            {category?.name[locale]} · n = {radarData.peerCount}
          </span>
        </div>
        <div className="pd-visual-well is-text">
          {radarData.axes.length === 0 ? (
            <p className="pd-muted">
              {locale === "zh"
                ? "本品公开定量字段不足，暂无分位对比图。"
                : "Insufficient verified numeric specs for a percentile chart."}
            </p>
          ) : (
            <ul className="pd-fallback-bars">
              {radarData.axes.map((ax) => (
                <li key={ax.key}>
                  <div>
                    <span>{ax.label}</span>
                    <strong className="tabular">
                      {ax.value} {ax.unit} · P{ax.percentile}
                    </strong>
                  </div>
                  <div className="pd-bar-track">
                    <div className="pd-bar-fill is-accent" style={{ inlineSize: `${ax.percentile}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
        <figcaption className="pd-visual-caption">
          <span className="pd-muted">
            {locale === "zh" ? "基于库内同品类标称值计算（非实测）" : "Derived from nominal category records"}
          </span>
        </figcaption>
      </figure>
    );
  }

  const cx = 170;
  const cy = 112;
  const R = 70;
  const count = radarData.axes.length;

  const pointAt = (index: number, pct: number) => {
    const angle = -Math.PI / 2 + (index * 2 * Math.PI) / count;
    const radius = (Math.max(pct, 4) / 100) * R;
    return { x: cx + Math.cos(angle) * radius, y: cy + Math.sin(angle) * radius };
  };

  const skuPoly = radarData.axes
    .map((ax, i) => {
      const pt = pointAt(i, ax.percentile);
      return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
    })
    .join(" ");

  const medPoly = radarData.axes
    .map((_, i) => {
      const pt = pointAt(i, 50);
      return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
    })
    .join(" ");

  return (
    <figure className="pd-visual-block">
      <div className="pd-block-head">
        <h3>
          {locale === "zh"
            ? `同品类分位雷达（${count} / ${radarData.totalCandidates} 维）`
            : `Category percentile (${count} / ${radarData.totalCandidates} axes)`}
        </h3>
        <span className="pd-inline-meta tabular">
          {category?.name[locale]} · n = {radarData.peerCount}
        </span>
      </div>

      <div className="pd-visual-well">
        <svg
          viewBox="0 0 340 220"
          className="pd-svg"
          role="img"
          aria-label={locale === "zh" ? "本品相对同品类各维度百分位雷达图" : "Radar chart comparing SKU percentiles against category median"}
        >
          {[25, 50, 75, 100].map((ring) => {
            const pts = radarData.axes
              .map((_, i) => {
                const pt = pointAt(i, ring);
                return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
              })
              .join(" ");
            return (
              <polygon
                key={ring}
                points={pts}
                fill="none"
                stroke="#1d1d1f"
                strokeOpacity={ring === 100 ? 0.16 : 0.08}
                strokeWidth="1"
              />
            );
          })}

          {radarData.axes.map((ax, i) => {
            const outer = pointAt(i, 100);
            const lbl = pointAt(i, 128);
            const yOffset = Math.sin(-Math.PI / 2 + (i * 2 * Math.PI) / count) > 0.6 ? 10 : 4;
            return (
              <g key={ax.key}>
                <line x1={cx} y1={cy} x2={outer.x} y2={outer.y} stroke="#1d1d1f" strokeOpacity="0.1" />
                <text
                  x={lbl.x}
                  y={lbl.y + yOffset}
                  textAnchor={lbl.x < cx - 10 ? "end" : lbl.x > cx + 10 ? "start" : "middle"}
                  className="pd-svg-label"
                >
                  {ax.label}
                </text>
              </g>
            );
          })}

          <polygon
            points={medPoly}
            fill="none"
            stroke="#6e6e73"
            strokeWidth="1.2"
            strokeDasharray="4 3"
          />
          <polygon
            points={skuPoly}
            fill="#135d43"
            fillOpacity="0.16"
            stroke="#135d43"
            strokeWidth="2"
          />
          {radarData.axes.map((ax, i) => {
            const pt = pointAt(i, ax.percentile);
            return <circle key={ax.key} cx={pt.x} cy={pt.y} r="3.5" fill="#135d43" />;
          })}
        </svg>
      </div>

      <figcaption className="pd-visual-caption tabular">
        <span>
          {radarData.axes.map((ax) => `${ax.label} P${ax.percentile}`).join(" · ")}
        </span>
        <span className="pd-muted">
          {radarData.missingLabels.length > 0
            ? locale === "zh"
              ? `未录维度：${radarData.missingLabels.join("、")}`
              : `Not recorded: ${radarData.missingLabels.join(", ")}`
            : locale === "zh"
              ? "绿线：本品 · 灰虚线：P50"
              : "Green: SKU · Dashed: P50"}
        </span>
      </figcaption>
    </figure>
  );
}

/** 3. Inline Mass & Dose Accounting Strip — flat hairline layout (no nested card inside card). */
export function MassDoseAccountingBar({
  product,
  locale,
}: {
  product: Product;
  locale: Locale;
}) {
  const unitMg = unitNicotineMg(product);
  const spec = product.specifications;
  const unitWeightMg = "unitWeightMg" in spec ? spec.unitWeightMg : undefined;
  const packQty =
    "portionsPerCan" in spec
      ? spec.portionsPerCan
      : "unitsPerPack" in spec
        ? spec.unitsPerPack
        : "piecesPerPack" in spec
          ? spec.piecesPerPack
          : undefined;
  const totalMg = product.nicotine?.totalNicotine;
  const netWeightG = "netWeightG" in spec ? spec.netWeightG : undefined;

  if (unitMg === undefined && totalMg === undefined && unitWeightMg === undefined) {
    return null;
  }

  const nicSharePct =
    unitMg !== undefined && unitWeightMg !== undefined && unitWeightMg > 0
      ? Math.min((unitMg / unitWeightMg) * 100, 100)
      : undefined;
  const carrierMg =
    unitMg !== undefined && unitWeightMg !== undefined && unitWeightMg > unitMg
      ? unitWeightMg - unitMg
      : undefined;

  return (
    <div className="pd-accounting">
      <div className="pd-block-head">
        <h3>{locale === "zh" ? "质量与整包计量核验" : "Unit mass & pack dose accounting"}</h3>
        <span className="pd-inline-meta tabular">
          {nicSharePct !== undefined
            ? `${nicSharePct.toFixed(2)}% w/w`
            : locale === "zh"
              ? "标称换算关系"
              : "Nominal derivation"}
        </span>
      </div>

      {nicSharePct !== undefined && unitMg !== undefined && unitWeightMg !== undefined && (
        <div className="pd-accounting-bar-group">
          <div
            className="pd-mass-track"
            role="img"
            aria-label={locale === "zh" ? "单份尼古丁与载体质量占比" : "Nicotine vs carrier mass share"}
          >
            <div className="pd-mass-nic" style={{ inlineSize: `${Math.max(nicSharePct, 2)}%` }} />
            <div className="pd-mass-carrier" />
          </div>
          <div className="pd-mass-legend tabular">
            <span>
              <i className="is-nic" />
              {locale === "zh" ? "标称尼古丁" : "Nominal nicotine"} {unitMg} mg ({nicSharePct.toFixed(2)}%)
            </span>
            {carrierMg !== undefined && (
              <span>
                <i className="is-carrier" />
                {locale === "zh" ? "载体 / 辅料 / 水分" : "Matrix / excipients / moisture"}{" "}
                {carrierMg.toFixed(1).replace(/\.0$/, "")} mg ({(100 - nicSharePct).toFixed(2)}%)
              </span>
            )}
          </div>
        </div>
      )}

      <dl className="pd-eq-strip tabular">
        <div>
          <dt>{locale === "zh" ? "整包净重（含基质）" : "Pack net weight"}</dt>
          <dd>{netWeightG !== undefined ? `${netWeightG} g` : "—"}</dd>
        </div>
        <div>
          <dt>{locale === "zh" ? "单份净重（÷ 份数）" : "Unit net weight"}</dt>
          <dd>{unitWeightMg !== undefined ? `${unitWeightMg} mg` : "—"}</dd>
        </div>
        <div>
          <dt>{locale === "zh" ? "每包份数" : "Pack count"}</dt>
          <dd>{packQty !== undefined ? packQty : "—"}</dd>
        </div>
        <div className="is-total">
          <dt>{locale === "zh" ? "整包尼古丁总量（单份尼古丁 × 份数）" : "Total nicotine / pack"}</dt>
          <dd>{totalMg !== undefined ? `${totalMg} mg` : "—"}</dd>
        </div>
      </dl>
    </div>
  );
}

/** 4. Series Strength Ladder + Brand Flavor Breakdown (frameless side-by-side lists). */
export function SeriesLadderAndFlavorMap({
  product,
  brandSlug,
  brandName,
  locale,
}: {
  product: Product;
  brandSlug?: string;
  brandName?: string;
  locale: Locale;
}) {
  const familyKey = productFamilyId(product);
  const { siblings, flavorBars } = useMemo(() => {
    const fam = groupProductFamilies(
      products.filter((p) => productFamilyId(p) === familyKey),
    )[0];
    const sibs = (fam?.variants ?? [product]).map((v) => ({
      product: v,
      mg: unitNicotineMg(v),
    }));

    const brandProducts = products.filter((p) => p.brandId === product.brandId);
    const brandFamilies = groupProductFamilies(brandProducts);
    const counts = new Map<string, number>();
    for (const bf of brandFamilies) {
      const grp = normalizedFlavorGroup(bf.variants[0]) ?? "unflavored";
      counts.set(grp, (counts.get(grp) ?? 0) + 1);
    }
    const bars = [...counts.entries()]
      .sort((a, b) => b[1] - a[1])
      .map(([grp, count]) => ({ grp, count }));

    return { siblings: sibs, flavorBars: bars };
  }, [familyKey, product]);

  const maxSibMg = Math.max(...siblings.map((s) => s.mg ?? 0), 1);
  const maxFlavorCount = Math.max(...flavorBars.map((b) => b.count), 1);
  const currentFlavorGrp = normalizedFlavorGroup(product);

  return (
    <div className="pd-pair-grid pd-pair-divided">
      <div className="pd-list-panel">
        <div className="pd-block-head">
          <h3>{locale === "zh" ? "同口味强度阶梯" : "Strength ladder in family"}</h3>
          <span className="pd-inline-meta tabular">{siblings.length}</span>
        </div>
        <ul className="pd-ladder-list">
          {siblings.map((item) => {
            const isCurrent = item.product.id === product.id;
            const widthPct = item.mg !== undefined ? Math.max((item.mg / maxSibMg) * 100, 8) : 14;
            return (
              <li key={item.product.id}>
                <Link
                  href={`/products/${item.product.slug}`}
                  className={`pd-ladder-row${isCurrent ? " is-current" : ""}`}
                >
                  <span className="pd-ladder-label">{variantLabel(item.product, locale)}</span>
                  <div className="pd-bar-track">
                    <div
                      className={`pd-bar-fill${isCurrent ? " is-accent" : " is-muted"}`}
                      style={{ inlineSize: `${widthPct}%` }}
                    />
                  </div>
                  <em className="tabular">
                    {item.mg !== undefined ? `${item.mg} mg` : "—"}
                  </em>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="pd-list-panel">
        <div className="pd-block-head">
          <h3>
            {locale === "zh"
              ? `${brandName ?? ""} 风味分布`
              : `${brandName ?? ""} flavor portfolio`}
          </h3>
          {brandSlug && (
            <Link href={`/brands/${brandSlug}`} className="pd-cite-link">
              {locale === "zh" ? "全部口味" : "All flavors"} <ArrowUpRight size={12} aria-hidden="true" />
            </Link>
          )}
        </div>
        <ul className="pd-ladder-list">
          {flavorBars.map((bar) => {
            const isCur = bar.grp === currentFlavorGrp;
            const label = FLAVOR_LABELS[bar.grp]?.[locale] ?? tr(locale, bar.grp);
            return (
              <li key={bar.grp}>
                {brandSlug ? (
                  <Link
                    href={`/brands/${brandSlug}?flavor=${bar.grp}`}
                    className={`pd-ladder-row${isCur ? " is-current" : ""}`}
                  >
                    <span className="pd-ladder-label">{label}</span>
                    <div className="pd-bar-track">
                      <div
                        className={`pd-bar-fill${isCur ? " is-accent" : " is-muted"}`}
                        style={{ inlineSize: `${(bar.count / maxFlavorCount) * 100}%` }}
                      />
                    </div>
                    <em className="tabular">{bar.count}</em>
                  </Link>
                ) : (
                  <div className={`pd-ladder-row${isCur ? " is-current" : ""}`}>
                    <span className="pd-ladder-label">{label}</span>
                    <div className="pd-bar-track">
                      <div
                        className={`pd-bar-fill${isCur ? " is-accent" : " is-muted"}`}
                        style={{ inlineSize: `${(bar.count / maxFlavorCount) * 100}%` }}
                      />
                    </div>
                    <em className="tabular">{bar.count}</em>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

/** 5. Collapsible Generic Henderson–Hasselbalch Calculator — collapsed by default so it is never confused with SKU pH. */
export function InteractivePhExplorer({ locale }: { locale: Locale }) {
  const [ph, setPh] = useState(8.0);
  const [tempC, setTempC] = useState<25 | 37>(25);
  const pKa = tempC === 25 ? 8.02 : 7.81;
  const freeBase = nicotineFreeBasePct(ph, pKa);
  const protonated = 100 - freeBase;

  const w = 520;
  const h = 170;
  const padL = 42;
  const padR = 16;
  const padT = 16;
  const padB = 28;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const minPh = 5.5;
  const maxPh = 10.0;
  const xPos = (val: number) => padL + ((val - minPh) / (maxPh - minPh)) * plotW;
  const yPos = (pct: number) => padT + plotH - (pct / 100) * plotH;

  const pts: string[] = [];
  for (let v = minPh; v <= maxPh + 0.001; v += 0.1) {
    pts.push(`${v === minPh ? "M" : "L"} ${xPos(v).toFixed(1)} ${yPos(nicotineFreeBasePct(v, pKa)).toFixed(1)}`);
  }

  return (
    <details className="pd-principle-drawer">
      <summary className="pd-principle-summary">
        <div>
          <strong>
            {locale === "zh"
              ? "通用化学原理参考：pH–游离态尼古丁解离模拟"
              : "General principle tool: pH vs. free-base dissociation"}
          </strong>
          <span>
            {locale === "zh"
              ? "不含本品数据 · 仅用于理解 Henderson–Hasselbalch 理论曲线"
              : "Contains no SKU measurements · theoretical Henderson–Hasselbalch model only"}
          </span>
        </div>
        <ChevronDown size={18} aria-hidden="true" className="pd-disclosure-chevron" />
      </summary>

      <div className="pd-principle-body">
        <div className="pd-principle-controls-top">
          <div className="pd-ph-presets" role="group" aria-label={locale === "zh" ? "预设假设 pH" : "Preset hypothetical pH"}>
            {[6.5, 7.0, 8.0, 8.6, 9.0].map((preset) => (
              <button
                key={preset}
                type="button"
                className={Math.abs(ph - preset) < 0.05 ? "is-selected" : undefined}
                onClick={() => setPh(preset)}
              >
                pH {preset.toFixed(1)}
              </button>
            ))}
          </div>

          <div className="ph-temp-toggle" role="group" aria-label={locale === "zh" ? "温度" : "Temperature"}>
            <button
              type="button"
              className={tempC === 25 ? "is-selected" : undefined}
              onClick={() => setTempC(25)}
            >
              25°C (pKa 8.02)
            </button>
            <button
              type="button"
              className={tempC === 37 ? "is-selected" : undefined}
              onClick={() => setTempC(37)}
            >
              37°C (pKa 7.81)
            </button>
          </div>
        </div>

        <div className="ph-explorer-grid">
          <svg viewBox={`0 0 ${w} ${h}`} className="pd-svg" role="img" aria-label="Theoretical nicotine dissociation curve">
            {[0, 50, 100].map((pct) => (
              <g key={pct}>
                <line x1={padL} x2={w - padR} y1={yPos(pct)} y2={yPos(pct)} stroke="#1d1d1f" strokeOpacity={pct === 0 ? 0.2 : 0.08} />
                <text x={padL - 8} y={yPos(pct) + 4} textAnchor="end" className="pd-axis-text">
                  {pct}%
                </text>
              </g>
            ))}
            {[6, 7, 8, 9, 10].map((tick) => (
              <text key={tick} x={xPos(tick)} y={h - 8} textAnchor="middle" className="pd-axis-text">
                {tick.toFixed(1)}
              </text>
            ))}
            <path d={pts.join(" ")} fill="none" stroke="#135d43" strokeWidth="2.2" />
            <line x1={xPos(ph)} x2={xPos(ph)} y1={padT} y2={padT + plotH} stroke="#135d43" strokeDasharray="3 3" strokeOpacity="0.55" />
            <circle cx={xPos(ph)} cy={yPos(freeBase)} r="5" fill="#135d43" />
          </svg>

          <div className="ph-controls">
            <label className="ph-slider-label">
              <span>
                {locale === "zh" ? "假设环境 pH（非本品）" : "Hypothetical pH (not SKU)"}:{" "}
                <strong className="tabular">{ph.toFixed(1)}</strong>
              </span>
              <input
                type="range"
                min="5.5"
                max="10.0"
                step="0.1"
                value={ph}
                onChange={(event) => setPh(Number(event.target.value))}
              />
            </label>

            <div className="pd-mass-track">
              <div className="pd-mass-nic" style={{ inlineSize: `${freeBase}%` }} />
              <div className="pd-mass-carrier" />
            </div>

            <div className="ph-readouts tabular">
              <div>
                <span>{locale === "zh" ? "游离态 (Free-base)" : "Unprotonated"}</span>
                <strong>{freeBase.toFixed(1)}%</strong>
              </div>
              <div>
                <span>{locale === "zh" ? "质子化 (Salt)" : "Protonated"}</span>
                <strong>{protonated.toFixed(1)}%</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </details>
  );
}
