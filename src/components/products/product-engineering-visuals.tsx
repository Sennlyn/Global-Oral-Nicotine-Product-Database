"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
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

/** 1. Bespoke Physical Form Engineering Schematic SVG — strictly reflects recorded format & dimensions. */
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

  const renderBlueprint = () => {
    if (fmtId === "pouch") {
      const isMini = sizeLabel?.toLowerCase().includes("mini");
      const isSlim = sizeLabel?.toLowerCase().includes("slim");
      const rx = isMini ? 22 : isSlim ? 16 : 20;
      const pw = isMini ? 156 : isSlim ? 210 : 186;
      const ph = isMini ? 84 : isSlim ? 68 : 88;
      const px = (340 - pw) / 2;
      const py = 58 + (88 - ph) / 2;
      return (
        <g>
          {/* Outer permeable fleece pouch */}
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
          {/* Heat-sealed perimeter seam */}
          <rect
            x={px + 9}
            y={py + 9}
            width={pw - 18}
            height={ph - 18}
            rx={Math.max(rx - 6, 8)}
            fill="#ffffff"
            stroke="#9bc0b0"
            strokeWidth="1.2"
            strokeDasharray="4 3"
          />
          {/* Filler matrix texture (dots representing fibers/moisture) */}
          {Array.from({ length: 18 }).map((_, i) => {
            const col = i % 6;
            const row = Math.floor(i / 6);
            const cx = px + 28 + col * ((pw - 56) / 5);
            const cy = py + 24 + row * ((ph - 48) / 2);
            return (
              <circle
                key={i}
                cx={cx}
                cy={cy}
                r={moisture === "moist" ? 3.1 : 2.1}
                fill={moisture === "moist" ? "#135d43" : "#6e6e73"}
                fillOpacity={moisture === "moist" ? 0.36 : 0.28}
              />
            );
          })}
          {/* Horizontal dimension callout */}
          <line x1={px} x2={px + pw} y1={py + ph + 20} y2={py + ph + 20} stroke="#515154" strokeWidth="1" />
          <line x1={px} x2={px} y1={py + ph + 14} y2={py + ph + 26} stroke="#515154" strokeWidth="1" />
          <line x1={px + pw} x2={px + pw} y1={py + ph + 14} y2={py + ph + 26} stroke="#515154" strokeWidth="1" />
          <text x="170" y={py + ph + 34} textAnchor="middle" className="eng-label">
            {dims ?? sizeLabel ?? (locale === "zh" ? "无纺布袋装剖面示意" : "Non-woven pouch schematic")}
          </text>
          {/* Top callout */}
          <text x="170" y="34" textAnchor="middle" className="eng-top-label">
            {moisture
              ? locale === "zh"
                ? `袋装基质 · ${tr(locale, moisture)}`
                : `Matrix core · ${moisture}`
              : locale === "zh"
                ? "袋装透气膜 + 填充基质"
                : "Permeable fleece + matrix fill"}
          </text>
        </g>
      );
    }

    if (fmtId === "film") {
      return (
        <g>
          {/* Perspective ultra-thin oral film sheet */}
          <polygon
            points="78,92 246,72 280,104 112,126"
            fill="#ebf5f1"
            stroke="#135d43"
            strokeWidth="2"
          />
          <polygon
            points="78,92 112,126 112,132 78,98"
            fill="#9bc0b0"
            stroke="#135d43"
            strokeWidth="1"
          />
          <polygon
            points="112,126 280,104 280,110 112,132"
            fill="#cfe4da"
            stroke="#135d43"
            strokeWidth="1"
          />
          {/* Thickness callout */}
          <line x1="294" x2="294" y1="96" y2="118" stroke="#135d43" strokeWidth="1.2" />
          <text x="299" y="110" className="eng-label">
            {thickness ? `${thickness} mm` : "<1 mm"}
          </text>
          <text x="170" y="42" textAnchor="middle" className="eng-top-label">
            {locale === "zh" ? "超薄层压口含膜结构示意" : "Ultra-thin oral film schematic"}
          </text>
          <text x="170" y="164" textAnchor="middle" className="eng-label">
            {dims ?? (locale === "zh" ? "高比表面积 · 颊黏膜贴合" : "High surface area · buccal contact")}
          </text>
        </g>
      );
    }

    if (fmtId === "bead-pellet") {
      return (
        <g>
          {/* Outer soluble shell + concentric layers */}
          <circle cx="170" cy="100" r="52" fill="#ebf5f1" stroke="#135d43" strokeWidth="2" />
          <circle cx="170" cy="100" r="36" fill="#d3e9de" stroke="#135d43" strokeWidth="1.2" strokeDasharray="3 3" />
          <circle cx="170" cy="100" r="18" fill="#135d43" fillOpacity="0.25" stroke="#135d43" strokeWidth="1.5" />
          {/* Callout lines */}
          <line x1="222" x2="262" y1="82" y2="70" stroke="#515154" strokeWidth="1" />
          <text x="266" y="73" className="eng-label">{locale === "zh" ? "外溶层" : "Outer shell"}</text>
          <line x1="186" x2="262" y1="100" y2="108" stroke="#515154" strokeWidth="1" />
          <text x="266" y="112" className="eng-label">{locale === "zh" ? "活性核层" : "Active core"}</text>
          <text x="170" y="34" textAnchor="middle" className="eng-top-label">
            {locale === "zh" ? "多层可溶微珠剖面示意" : "Multilayer soluble pearl schematic"}
          </text>
          <text x="170" y="172" textAnchor="middle" className="eng-label">
            {dims ?? (locale === "zh" ? "无需吐出 · 逐层缓释溶解" : "No disposal · gradual dissolution")}
          </text>
        </g>
      );
    }

    if (fmtId === "tablet" || fmtId === "lozenge") {
      return (
        <g>
          {/* Orthographic compressed tablet / lozenge disc */}
          <ellipse cx="170" cy="112" rx="68" ry="22" fill="#d3e9de" stroke="#135d43" strokeWidth="1.6" />
          <path
            d="M 102 90 L 102 112 A 68 22 0 0 0 238 112 L 238 90 Z"
            fill="#ebf5f1"
            stroke="#135d43"
            strokeWidth="1.6"
          />
          <ellipse cx="170" cy="90" rx="68" ry="22" fill="#ffffff" stroke="#135d43" strokeWidth="2" />
          <line x1="126" x2="214" y1="90" y2="90" stroke="#9bc0b0" strokeWidth="1.2" strokeDasharray="4 3" />
          <text x="170" y="38" textAnchor="middle" className="eng-top-label">
            {fmtId === "tablet"
              ? locale === "zh"
                ? "压制片剂溶蚀示意"
                : "Compressed tablet schematic"
              : locale === "zh"
                ? "含片基质缓慢溶解示意"
                : "Dissolvable lozenge schematic"}
          </text>
          <text x="170" y="164" textAnchor="middle" className="eng-label">
            {locale === "zh" ? "全溶固体载体 · 免弃残留" : "Fully dissolvable solid matrix"}
          </text>
        </g>
      );
    }

    if (fmtId === "gum" || fmtId === "gummy") {
      return (
        <g>
          <rect x="108" y="64" width="124" height="72" rx="22" fill="#ebf5f1" stroke="#135d43" strokeWidth="2" />
          <rect x="124" y="76" width="92" height="48" rx="14" fill="#ffffff" stroke="#9bc0b0" strokeWidth="1.2" />
          <text x="170" y="104" textAnchor="middle" className="eng-label">
            {fmtId === "gum"
              ? locale === "zh"
                ? "胶基载药核"
                : "Elastomer matrix"
              : locale === "zh"
                ? "凝胶软糖基质"
                : "Gelatin / pectin gel"}
          </text>
          <text x="170" y="38" textAnchor="middle" className="eng-top-label">
            {fmtId === "gum"
              ? locale === "zh"
                ? "咀嚼控释口香糖示意"
                : "Chew-release gum schematic"
              : locale === "zh"
                ? "软糖载体剖面示意"
                : "Gummy carrier schematic"}
          </text>
          <text x="170" y="164" textAnchor="middle" className="eng-label">
            {locale === "zh" ? "机械咀嚼触发释放" : "Mastication-modulated release"}
          </text>
        </g>
      );
    }

    // Loose / granule / powder / plug / stick fallback
    return (
      <g>
        {fmtId === "stick" ? (
          <>
            <rect x="64" y="88" width="212" height="22" rx="11" fill="#ebf5f1" stroke="#135d43" strokeWidth="2" />
            <line x1="92" x2="248" y1="99" y2="99" stroke="#9bc0b0" strokeWidth="1.4" strokeDasharray="6 4" />
            <text x="170" y="42" textAnchor="middle" className="eng-top-label">
              {locale === "zh" ? "浸渍棒状载体示意" : "Infused stick carrier schematic"}
            </text>
          </>
        ) : (
          <>
            <path
              d="M 88 134 Q 126 60 170 62 Q 214 60 252 134 Z"
              fill="#f6f4ee"
              stroke="#645534"
              strokeWidth="2"
            />
            {Array.from({ length: 14 }).map((_, i) => (
              <circle
                key={i}
                cx={118 + (i % 7) * 18}
                cy={104 + Math.floor(i / 7) * 14}
                r="2.4"
                fill="#645534"
                fillOpacity="0.45"
              />
            ))}
            <text x="170" y="42" textAnchor="middle" className="eng-top-label">
              {locale === "zh" ? "非预分装烟草／颗粒形态示意" : "Loose / particulate form schematic"}
            </text>
          </>
        )}
        <text x="170" y="164" textAnchor="middle" className="eng-label">
          {format?.name[locale] ?? fmtId}
        </text>
      </g>
    );
  };

  return (
    <figure className="atlas-card">
      <div className="atlas-card-head">
        <strong>{locale === "zh" ? "物理形态工程示意" : "Form architecture schematic"}</strong>
        <span className="atlas-tag">{format?.name[locale] ?? fmtId}</span>
      </div>

      <svg
        viewBox="0 0 340 190"
        className="atlas-svg"
        role="img"
        aria-label={locale === "zh" ? `${format?.name.zh ?? fmtId}物理形态结构示意图` : `${format?.name.en ?? fmtId} schematic diagram`}
      >
        {/* Subtle drafting crosshairs */}
        <line x1="16" x2="324" y1="100" y2="100" stroke="#000" strokeOpacity="0.04" strokeDasharray="3 4" />
        <line x1="170" x2="170" y1="16" y2="178" stroke="#000" strokeOpacity="0.04" strokeDasharray="3 4" />
        {renderBlueprint()}
      </svg>

      <figcaption className="atlas-caption tabular">
        {unitWeightMg !== undefined && (
          <span>
            {locale === "zh" ? "单份" : "Unit"} {unitWeightMg} mg
          </span>
        )}
        {routeText && <span>{routeText}</span>}
        <span className="atlas-muted">
          {locale === "zh" ? "结构原理示意（非实测显微成像）" : "Structural schematic (not micrograph)"}
        </span>
      </figcaption>
    </figure>
  );
}

/** 2. 5-Axis Specification Percentile Radar Chart computed live from the real category catalog. */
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

    const defs: {
      key: string;
      label: string;
      unit: string;
      getter: (p: Product) => number | undefined;
    }[] = [
      { key: "dose", label: locale === "zh" ? "单份剂量" : "Dose", unit: "mg", getter: unitNicotineMg },
      {
        key: "density",
        label: locale === "zh" ? "浓度密度" : "Density",
        unit: "mg/g",
        getter: (p) => p.nicotine?.nicotinePerGram,
      },
      { key: "mass", label: locale === "zh" ? "单份质量" : "Unit mass", unit: "mg", getter: getMass },
      { key: "pack", label: locale === "zh" ? "每包份数" : "Pack count", unit: "", getter: getPack },
      {
        key: "total",
        label: locale === "zh" ? "整包总量" : "Pack total",
        unit: "mg",
        getter: (p) => p.nicotine?.totalNicotine,
      },
    ];

    const axes = defs
      .map((def) => {
        const val = def.getter(product);
        const vals = peers
          .map(def.getter)
          .filter((n): n is number => typeof n === "number" && Number.isFinite(n))
          .sort((a, b) => a - b);
        if (val === undefined || vals.length < 3) return null;
        return {
          ...def,
          value: val,
          percentile: computePercentile(vals, val),
          median: vals[Math.floor(vals.length / 2)],
          n: vals.length,
        };
      })
      .filter((x): x is NonNullable<typeof x> => Boolean(x));

    return { axes, peerCount: peers.length };
  }, [catId, locale, product]);

  if (radarData.axes.length < 3) {
    return (
      <figure className="atlas-card">
        <div className="atlas-card-head">
          <strong>{locale === "zh" ? "品类规格分位" : "Category percentile profile"}</strong>
          <span className="atlas-tag">{category?.name[locale]}</span>
        </div>
        <div className="atlas-empty">
          {radarData.axes.length === 0 ? (
            <p>
              {locale === "zh"
                ? "本品公开定量维度不足，无法生成多维分位图。"
                : "Insufficient verified numeric specs to plot a percentile profile."}
            </p>
          ) : (
            <ul className="atlas-fallback-bars">
              {radarData.axes.map((ax) => (
                <li key={ax.key}>
                  <div>
                    <span>{ax.label}</span>
                    <strong className="tabular">
                      {ax.value} {ax.unit} · P{ax.percentile}
                    </strong>
                  </div>
                  <div className="paper-bar-bg">
                    <div className="paper-bar-fill is-chill" style={{ inlineSize: `${ax.percentile}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </figure>
    );
  }

  const cx = 165;
  const cy = 122;
  const R = 76;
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
    <figure className="atlas-card">
      <div className="atlas-card-head">
        <strong>
          {locale === "zh"
            ? `${count} 维品类分位雷达`
            : `${count}-axis category percentile`}
        </strong>
        <span className="atlas-tag tabular">n = {radarData.peerCount}</span>
      </div>

      <svg
        viewBox="0 0 330 240"
        className="atlas-svg"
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
          const lbl = pointAt(i, 126);
          return (
            <g key={ax.key}>
              <line x1={cx} y1={cy} x2={outer.x} y2={outer.y} stroke="#1d1d1f" strokeOpacity="0.1" />
              <text
                x={lbl.x}
                y={lbl.y + 3}
                textAnchor={lbl.x < cx - 10 ? "end" : lbl.x > cx + 10 ? "start" : "middle"}
                className="eng-label"
              >
                {ax.label}
              </text>
            </g>
          );
        })}

        {/* P50 median dashed reference */}
        <polygon
          points={medPoly}
          fill="none"
          stroke="#6e6e73"
          strokeWidth="1.2"
          strokeDasharray="4 3"
        />

        {/* Current SKU polygon */}
        <polygon
          points={skuPoly}
          fill="#135d43"
          fillOpacity="0.18"
          stroke="#135d43"
          strokeWidth="2"
        />
        {radarData.axes.map((ax, i) => {
          const pt = pointAt(i, ax.percentile);
          return <circle key={ax.key} cx={pt.x} cy={pt.y} r="3.5" fill="#135d43" />;
        })}
      </svg>

      {/* Accessible numeric readout */}
      <div className="atlas-radar-readout tabular">
        {radarData.axes.map((ax) => (
          <div key={ax.key}>
            <span>{ax.label}</span>
            <strong>
              {ax.value}
              {ax.unit ? ` ${ax.unit}` : ""} <em>P{ax.percentile}</em>
            </strong>
          </div>
        ))}
      </div>

      <figcaption className="atlas-caption">
        <span className="atlas-muted">
          {locale === "zh"
            ? "绿实线：本品在同品类已定量记录中的分位 · 灰虚线：同品类中位线 (P50)"
            : "Solid green: SKU percentile within category · Dashed gray: category median (P50)"}
        </span>
      </figcaption>
    </figure>
  );
}

/** 3. Mass & Dose Accounting Breakdown — mathematically derived from verified nominal figures only. */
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
    <figure className="atlas-card atlas-wide">
      <div className="atlas-card-head">
        <strong>{locale === "zh" ? "单份质量与整包计量核验" : "Unit mass & pack dose accounting"}</strong>
        <span className="atlas-tag tabular">
          {nicSharePct !== undefined
            ? `${nicSharePct.toFixed(2)}% w/w`
            : locale === "zh"
              ? "标称换算关系"
              : "Nominal derivation"}
        </span>
      </div>

      {nicSharePct !== undefined && unitMg !== undefined && unitWeightMg !== undefined && (
        <div className="mass-flow-block">
          <div className="mass-bar-track" role="img" aria-label={locale === "zh" ? "单份尼古丁与载体质量占比" : "Nicotine vs carrier mass share"}>
            <div
              className="mass-bar-nic"
              style={{ inlineSize: `${Math.max(nicSharePct, 2)}%` }}
            />
            <div className="mass-bar-carrier" />
          </div>
          <div className="mass-bar-legend tabular">
            <span>
              <i className="dot-nic" />
              {locale === "zh" ? "标称尼古丁" : "Nominal nicotine"}: <strong>{unitMg} mg</strong> ({nicSharePct.toFixed(2)}%)
            </span>
            {carrierMg !== undefined && (
              <span>
                <i className="dot-carrier" />
                {locale === "zh" ? "其余载体 / 辅料 / 水分" : "Matrix / excipients / moisture"}:{" "}
                <strong>{carrierMg.toFixed(1).replace(/\.0$/, "")} mg</strong> ({(100 - nicSharePct).toFixed(2)}%)
              </span>
            )}
          </div>
        </div>
      )}

      <div className="mass-eq-row tabular">
        <div>
          <span>{locale === "zh" ? "整包净重" : "Pack net wt."}</span>
          <strong>{netWeightG !== undefined ? `${netWeightG} g` : "—"}</strong>
        </div>
        <span className="mass-op">→</span>
        <div>
          <span>{locale === "zh" ? "单份质量" : "Unit mass"}</span>
          <strong>{unitWeightMg !== undefined ? `${unitWeightMg} mg` : "—"}</strong>
        </div>
        <span className="mass-op">×</span>
        <div>
          <span>{locale === "zh" ? "包装份数" : "Pack qty"}</span>
          <strong>{packQty !== undefined ? packQty : "—"}</strong>
        </div>
        <span className="mass-op">=</span>
        <div className="is-total">
          <span>{locale === "zh" ? "整包标称总量" : "Total nominal"}</span>
          <strong>{totalMg !== undefined ? `${totalMg} mg` : "—"}</strong>
        </div>
      </div>
    </figure>
  );
}

/** 4. Series Strength Ladder + Brand Flavor Breakdown (clickable links tying product ↔ brand!). */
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

  const maxSibMg = Math.max(
    ...siblings.map((s) => s.mg ?? 0),
    1,
  );
  const maxFlavorCount = Math.max(...flavorBars.map((b) => b.count), 1);
  const currentFlavorGrp = normalizedFlavorGroup(product);

  return (
    <div className="atlas-grid-2">
      <figure className="atlas-card">
        <div className="atlas-card-head">
          <strong>{locale === "zh" ? "同口味强度阶梯" : "Strength ladder in family"}</strong>
          <span className="atlas-tag tabular">{siblings.length}</span>
        </div>
        <ul className="ladder-list">
          {siblings.map((item) => {
            const isCurrent = item.product.id === product.id;
            const widthPct = item.mg !== undefined ? Math.max((item.mg / maxSibMg) * 100, 8) : 14;
            return (
              <li key={item.product.id}>
                <Link
                  href={`/products/${item.product.slug}`}
                  className={`ladder-row${isCurrent ? " is-current" : ""}`}
                >
                  <span className="ladder-label">{variantLabel(item.product, locale)}</span>
                  <div className="paper-bar-bg">
                    <div
                      className={`paper-bar-fill${isCurrent ? " is-chill" : " is-original"}`}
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
      </figure>

      <figure className="atlas-card">
        <div className="atlas-card-head">
          <strong>
            {locale === "zh"
              ? `${brandName ?? ""} 风味分布`
              : `${brandName ?? ""} flavor portfolio`}
          </strong>
          {brandSlug && (
            <Link href={`/brands/${brandSlug}`} className="paper-cite-link">
              {locale === "zh" ? "品牌页" : "Brand"} <ArrowUpRight size={12} aria-hidden="true" />
            </Link>
          )}
        </div>
        <ul className="ladder-list">
          {flavorBars.map((bar) => {
            const isCur = bar.grp === currentFlavorGrp;
            const label = FLAVOR_LABELS[bar.grp]?.[locale] ?? tr(locale, bar.grp);
            return (
              <li key={bar.grp}>
                {brandSlug ? (
                  <Link
                    href={`/brands/${brandSlug}?flavor=${bar.grp}`}
                    className={`ladder-row${isCur ? " is-current" : ""}`}
                  >
                    <span className="ladder-label">{label}</span>
                    <div className="paper-bar-bg">
                      <div
                        className={`paper-bar-fill${isCur ? " is-chill" : " is-original"}`}
                        style={{ inlineSize: `${(bar.count / maxFlavorCount) * 100}%` }}
                      />
                    </div>
                    <em className="tabular">{bar.count}</em>
                  </Link>
                ) : (
                  <div className={`ladder-row${isCur ? " is-current" : ""}`}>
                    <span className="ladder-label">{label}</span>
                    <div className="paper-bar-bg">
                      <div
                        className={`paper-bar-fill${isCur ? " is-chill" : " is-original"}`}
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
      </figure>
    </div>
  );
}

/** 5. Interactive Henderson–Hasselbalch Chemistry Explorer — explicitly generic principle tool, NOT product measurement. */
export function InteractivePhExplorer({ locale }: { locale: Locale }) {
  const [ph, setPh] = useState(7.0);
  const [tempC, setTempC] = useState<25 | 37>(25);
  const pKa = tempC === 25 ? 8.02 : 7.81;
  const freeBase = nicotineFreeBasePct(ph, pKa);
  const protonated = 100 - freeBase;

  const w = 520;
  const h = 165;
  const padL = 40;
  const padR = 16;
  const padT = 16;
  const padB = 30;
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
    <figure className="atlas-card atlas-wide ph-explorer">
      <div className="atlas-card-head">
        <div>
          <strong>
            {locale === "zh"
              ? "pH–游离态尼古丁理论解离工具"
              : "Henderson–Hasselbalch chemistry explorer"}
          </strong>
          <span className="ph-generic-note">
            {locale === "zh"
              ? "通用化学原理模拟 · 非本品实测 pH"
              : "General principle only · not measured on this SKU"}
          </span>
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
        <svg viewBox={`0 0 ${w} ${h}`} className="atlas-svg" role="img" aria-label="Theoretical nicotine dissociation curve">
          {[0, 50, 100].map((pct) => (
            <g key={pct}>
              <line x1={padL} x2={w - padR} y1={yPos(pct)} y2={yPos(pct)} stroke="#000" strokeOpacity={pct === 0 ? 0.2 : 0.08} />
              <text x={padL - 8} y={yPos(pct) + 4} textAnchor="end" className="paper-axis-text">
                {pct}%
              </text>
            </g>
          ))}
          {[6, 7, 8, 9, 10].map((tick) => (
            <text key={tick} x={xPos(tick)} y={h - 10} textAnchor="middle" className="paper-axis-text">
              {tick.toFixed(1)}
            </text>
          ))}
          <path d={pts.join(" ")} fill="none" stroke="#135d43" strokeWidth="2.2" />
          <line x1={xPos(ph)} x2={xPos(ph)} y1={padT} y2={padT + plotH} stroke="#135d43" strokeDasharray="3 3" strokeOpacity="0.6" />
          <circle cx={xPos(ph)} cy={yPos(freeBase)} r="5" fill="#135d43" />
        </svg>

        <div className="ph-controls">
          <label className="ph-slider-label">
            <span>
              {locale === "zh" ? "模拟环境 pH" : "Hypothetical pH"}:{" "}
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

          <div className="mass-bar-track">
            <div className="mass-bar-nic" style={{ inlineSize: `${freeBase}%` }} />
            <div className="mass-bar-carrier" />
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
    </figure>
  );
}
