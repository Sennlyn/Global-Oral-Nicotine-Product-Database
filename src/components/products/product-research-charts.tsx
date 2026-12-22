"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/types/catalog";
import { categories, resolveCategoryId } from "@/data/categories";
import { products } from "@/data/products";
import { unitNicotineMg } from "@/lib/catalog";
import {
  DISSOLUTION_BENCHMARKS,
  DISSOLUTION_STUDY,
  MALLOCK_STUDY,
  nicotineFreeBasePct,
  SENSORY_STUDY,
  type DissolutionRecord,
} from "@/data/literature-benchmarks";
import type { Locale } from "@/lib/i18n";

export function CatalogStrengthDistributionChart({
  product,
  locale,
}: {
  product: Product;
  locale: Locale;
}) {
  const catId = resolveCategoryId(product.categoryId);
  const category = categories.find((c) => c.id === catId);
  const currentMg = unitNicotineMg(product);

  const stats = useMemo(() => {
    const values = products
      .filter((p) => resolveCategoryId(p.categoryId) === catId)
      .map(unitNicotineMg)
      .filter((v): v is number => v !== undefined && Number.isFinite(v))
      .sort((a, b) => a - b);

    if (values.length < 3) return null;
    const min = values[0];
    const max = values[values.length - 1];
    const median = values[Math.floor(values.length / 2)];
    const bins = [
      { label: "≤4", min: 0, max: 4 },
      { label: "4–6", min: 4.0001, max: 6 },
      { label: "6–9", min: 6.0001, max: 9 },
      { label: "9–12", min: 9.0001, max: 12 },
      { label: "12–16", min: 12.0001, max: 16 },
      { label: ">16", min: 16.0001, max: Infinity },
    ];
    const counts = bins.map((bin) => ({
      label: bin.label,
      count: values.filter((v) => v >= bin.min && v <= bin.max).length,
      containsCurrent:
        currentMg !== undefined && currentMg >= bin.min && currentMg <= bin.max,
    }));
    const maxCount = Math.max(...counts.map((c) => c.count), 1);
    const percentile =
      currentMg !== undefined
        ? Math.round(
            (values.filter((v) => v <= currentMg).length / values.length) * 100,
          )
        : undefined;
    return { total: values.length, min, max, median, counts, maxCount, percentile };
  }, [catId, currentMg]);

  if (!stats) return null;

  const w = 520;
  const h = 190;
  const padL = 36;
  const padR = 16;
  const padT = 18;
  const padB = 34;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const slotW = plotW / stats.counts.length;
  const barW = slotW * 0.62;

  return (
    <figure className="paper-figure">
      <div className="paper-figure-head">
        <span>
          <strong>{locale === "zh" ? "图 1" : "Fig. 1"}</strong>{" "}
          {locale === "zh"
            ? `${category?.name.zh ?? "同品类"}标称剂量分布 (n = ${stats.total})`
            : `${category?.name.en ?? "Category"} nominal dose distribution (n = ${stats.total})`}
        </span>
        <span className="paper-figure-stat tabular">
          {locale === "zh"
            ? `中位 ${stats.median} mg · 范围 ${stats.min}–${stats.max} mg`
            : `Median ${stats.median} mg · Range ${stats.min}–${stats.max} mg`}
          {stats.percentile !== undefined
            ? locale === "zh"
              ? ` · 当前分位 P${stats.percentile}`
              : ` · P${stats.percentile}`
            : ""}
        </span>
      </div>

      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="paper-svg"
        role="img"
        aria-label={locale === "zh" ? "同类产品标称剂量直方图" : "Category dose distribution histogram"}
      >
        {[0, 0.5, 1].map((tick) => {
          const y = padT + plotH - tick * plotH;
          return (
            <g key={tick}>
              <line
                x1={padL}
                x2={w - padR}
                y1={y}
                y2={y}
                stroke="currentColor"
                strokeOpacity={tick === 0 ? 0.25 : 0.08}
                strokeWidth="1"
              />
              <text
                x={padL - 8}
                y={y + 4}
                textAnchor="end"
                className="paper-axis-text"
              >
                {Math.round(stats.maxCount * tick)}
              </text>
            </g>
          );
        })}

        {stats.counts.map((bin, idx) => {
          const barH = (bin.count / stats.maxCount) * plotH;
          const x = padL + idx * slotW + (slotW - barW) / 2;
          const y = padT + plotH - barH;
          return (
            <g key={bin.label}>
              <rect
                x={x}
                y={y}
                width={barW}
                height={Math.max(barH, 1)}
                rx="4"
                fill={bin.containsCurrent ? "#135d43" : "#d4d4d8"}
              />
              <text
                x={x + barW / 2}
                y={y - 5}
                textAnchor="middle"
                className="paper-bar-val"
                fill={bin.containsCurrent ? "#135d43" : "#6e6e73"}
              >
                {bin.count}
              </text>
              <text
                x={x + barW / 2}
                y={h - 12}
                textAnchor="middle"
                className="paper-axis-text"
              >
                {bin.label} mg
              </text>
            </g>
          );
        })}
      </svg>
    </figure>
  );
}

export function DissolutionKineticsChart({
  matched,
  locale,
}: {
  matched?: DissolutionRecord;
  locale: Locale;
}) {
  const [selectedKey, setSelectedKey] = useState<string>(matched?.key ?? "zyn");

  const w = 560;
  const h = 250;
  const padL = 44;
  const padR = 20;
  const padT = 18;
  const padB = 38;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const timeTicks = [0, 10, 20, 30, 40, 50, 60];
  const pctTicks = [0, 25, 50, 75, 100];

  const xPos = (t: number) => padL + (t / 60) * plotW;
  const yPos = (pct: number) => padT + plotH - (pct / 100) * plotH;

  const makePath = (rec: DissolutionRecord) => {
    const pts: string[] = [];
    for (let t = 0; t <= 60; t += 2) {
      // Exact first-order kinetic model from Sci Rep 2026 (PMC12864968) Table 2: R(t) = 100 * (1 - e^(-k*t))
      const val = 100 * (1 - Math.exp(-rec.kMinInv * t));
      pts.push(`${t === 0 ? "M" : "L"} ${xPos(t).toFixed(1)} ${yPos(val).toFixed(1)}`);
    }
    return pts.join(" ");
  };

  const active = DISSOLUTION_BENCHMARKS.find((r) => r.key === selectedKey) ?? DISSOLUTION_BENCHMARKS[0];

  return (
    <figure className="paper-figure">
      <div className="paper-figure-head">
        <span>
          <strong>{locale === "zh" ? "图 2" : "Fig. 2"}</strong>{" "}
          {locale === "zh"
            ? "体外溶出释放动力学曲线（一级模型，0–60 min）"
            : "In vitro nicotine dissolution kinetics (first-order, 0–60 min)"}
        </span>
        <a href={DISSOLUTION_STUDY.url} target="_blank" rel="noreferrer" className="paper-cite-link">
          PMC12864968 <ArrowUpRight size={12} aria-hidden="true" />
        </a>
      </div>

      <div className="paper-legend-row" role="group" aria-label={locale === "zh" ? "选择对照品牌" : "Select benchmark brand"}>
        {DISSOLUTION_BENCHMARKS.map((rec) => {
          const isSel = rec.key === selectedKey;
          return (
            <button
              key={rec.key}
              type="button"
              className={`paper-legend-btn${isSel ? " is-active" : ""}`}
              onClick={() => setSelectedKey(rec.key)}
            >
              <span className="paper-legend-dot" style={{ background: rec.color }} />
              {rec.brandLabel}
              {matched?.key === rec.key && (
                <span className="paper-match-mark">{locale === "zh" ? "· 本品牌" : "· brand"}</span>
              )}
            </button>
          );
        })}
      </div>

      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="paper-svg"
        role="img"
        aria-label={locale === "zh" ? "尼古丁袋体外溶出释放曲线" : "Nicotine pouch dissolution release curves"}
      >
        {pctTicks.map((p) => (
          <g key={p}>
            <line
              x1={padL}
              x2={w - padR}
              y1={yPos(p)}
              y2={yPos(p)}
              stroke="currentColor"
              strokeOpacity={p === 0 ? 0.25 : 0.08}
            />
            <text x={padL - 8} y={yPos(p) + 4} textAnchor="end" className="paper-axis-text">
              {p}%
            </text>
          </g>
        ))}

        {timeTicks.map((t) => (
          <g key={t}>
            <line
              x1={xPos(t)}
              x2={xPos(t)}
              y1={padT}
              y2={padT + plotH}
              stroke="currentColor"
              strokeOpacity={t === 0 ? 0.25 : 0.05}
            />
            <text x={xPos(t)} y={h - 16} textAnchor="middle" className="paper-axis-text">
              {t}
            </text>
          </g>
        ))}
        <text x={padL + plotW / 2} y={h - 2} textAnchor="middle" className="paper-axis-title">
          {locale === "zh" ? "时间 (min)" : "Time (min)"}
        </text>

        {DISSOLUTION_BENCHMARKS.map((rec) => {
          const isSel = rec.key === selectedKey;
          if (isSel) return null;
          return (
            <path
              key={rec.key}
              d={makePath(rec)}
              fill="none"
              stroke={rec.color}
              strokeWidth="1.5"
              strokeOpacity="0.24"
            />
          );
        })}
        <path
          d={makePath(active)}
          fill="none"
          stroke={active.color}
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <circle
          cx={xPos(60)}
          cy={yPos(100 * (1 - Math.exp(-active.kMinInv * 60)))}
          r="4"
          fill={active.color}
        />
      </svg>

      <figcaption className="paper-figcaption">
        <span className="tabular">
          <strong>{active.testedProduct}</strong>: k = {active.kMinInv.toFixed(3)} min⁻¹ ·{" "}
          {locale === "zh" ? "60 min 模型/实测" : "60 min model/obs"} {active.estReleased60Pct}% / {active.released60Pct} ± {active.released60Sd}% ·{" "}
          {locale === "zh" ? "水分" : "MC"} {active.moisturePct}% · pH {active.pH} · aW {active.waterActivity}
        </span>
        <span className="paper-caption-muted">
          {DISSOLUTION_STUDY.disclosure[locale]}
        </span>
      </figcaption>
    </figure>
  );
}

export function PhFreeBaseCurveChart({
  matched,
  locale,
}: {
  matched?: DissolutionRecord;
  locale: Locale;
}) {
  const w = 520;
  const h = 225;
  const padL = 44;
  const padR = 20;
  const padT = 18;
  const padB = 38;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const minPh = 5.5;
  const maxPh = 10.0;

  const xPos = (ph: number) => padL + ((ph - minPh) / (maxPh - minPh)) * plotW;
  const yPos = (pct: number) => padT + plotH - (pct / 100) * plotH;

  const curvePts: string[] = [];
  for (let ph = minPh; ph <= maxPh + 0.001; ph += 0.1) {
    const f = nicotineFreeBasePct(ph);
    curvePts.push(`${ph === minPh ? "M" : "L"} ${xPos(ph).toFixed(1)} ${yPos(f).toFixed(1)}`);
  }

  return (
    <figure className="paper-figure">
      <div className="paper-figure-head">
        <span>
          <strong>{locale === "zh" ? "图 3" : "Fig. 3"}</strong>{" "}
          {locale === "zh"
            ? "pH–游离态尼古丁比例曲线 (pKa = 8.01)"
            : "pH vs. free-base nicotine fraction (pKa = 8.01)"}
        </span>
        <a href={MALLOCK_STUDY.url} target="_blank" rel="noreferrer" className="paper-cite-link">
          PMID 38378209 <ArrowUpRight size={12} aria-hidden="true" />
        </a>
      </div>

      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="paper-svg"
        role="img"
        aria-label={locale === "zh" ? "pH与游离态尼古丁解离曲线及文献实测点" : "Henderson-Hasselbalch free-base nicotine curve with study points"}
      >
        {[0, 25, 50, 75, 100].map((pct) => (
          <g key={pct}>
            <line
              x1={padL}
              x2={w - padR}
              y1={yPos(pct)}
              y2={yPos(pct)}
              stroke="currentColor"
              strokeOpacity={pct === 0 ? 0.25 : 0.08}
            />
            <text x={padL - 8} y={yPos(pct) + 4} textAnchor="end" className="paper-axis-text">
              {pct}%
            </text>
          </g>
        ))}

        {[6, 7, 8, 9, 10].map((ph) => (
          <g key={ph}>
            <line
              x1={xPos(ph)}
              x2={xPos(ph)}
              y1={padT}
              y2={padT + plotH}
              stroke="currentColor"
              strokeOpacity="0.06"
            />
            <text x={xPos(ph)} y={h - 16} textAnchor="middle" className="paper-axis-text">
              {ph.toFixed(1)}
            </text>
          </g>
        ))}
        <text x={padL + plotW / 2} y={h - 2} textAnchor="middle" className="paper-axis-title">
          pH
        </text>

        {/* Mallock 2024 median line */}
        <line
          x1={xPos(MALLOCK_STUDY.medianPh)}
          x2={xPos(MALLOCK_STUDY.medianPh)}
          y1={padT}
          y2={padT + plotH}
          stroke="#645534"
          strokeDasharray="4 3"
          strokeWidth="1.2"
        />
        <text
          x={xPos(MALLOCK_STUDY.medianPh) - 5}
          y={padT + 11}
          textAnchor="end"
          className="paper-note-text"
        >
          BfR median pH 8.8 (86%)
        </text>

        <path d={curvePts.join(" ")} fill="none" stroke="#135d43" strokeWidth="2.2" />

        {DISSOLUTION_BENCHMARKS.map((rec) => {
          const isMatch = matched?.key === rec.key;
          const fb = nicotineFreeBasePct(rec.pH);
          return (
            <g key={rec.key}>
              <circle
                cx={xPos(rec.pH)}
                cy={yPos(fb)}
                r={isMatch ? 5.5 : 3.5}
                fill={isMatch ? rec.color : "#ffffff"}
                stroke={rec.color}
                strokeWidth="2"
              />
              {isMatch && (
                <text
                  x={xPos(rec.pH) + (rec.pH >= 8.5 ? -9 : 9)}
                  y={yPos(fb) + (rec.pH >= 8.5 ? -8 : 13)}
                  textAnchor={rec.pH >= 8.5 ? "end" : "start"}
                  className="paper-bar-val"
                  fill={rec.color}
                >
                  {rec.brandLabel} ({rec.pH})
                </text>
              )}
            </g>
          );
        })}
      </svg>

      <figcaption className="paper-figcaption">
        <span>
          {locale === "zh"
            ? "理论曲线按 Henderson–Hasselbalch 方程绘制；散点为 Sci Rep 2026 实测水提液 pH（含 Velo 8.98、on!/Loop 8.62、Volt 8.47、Dryft 8.31、Zyn 7.62、Rogue 7.43）；虚线为德国 BfR 44 款样品中位值。"
            : "Theoretical curve via Henderson–Hasselbalch; points show Sci Rep 2026 aqueous extract pH (Velo 8.98, on!/Loop 8.62, Volt 8.47, Dryft 8.31, Zyn 7.62, Rogue 7.43); dashed line marks BfR n = 44 median."}
        </span>
      </figcaption>
    </figure>
  );
}

export function SensoryEvaluationChart({ locale }: { locale: Locale }) {
  const maxVal = 25;
  return (
    <figure className="paper-figure">
      <div className="paper-figure-head">
        <span>
          <strong>{locale === "zh" ? "图 4" : "Fig. 4"}</strong>{" "}
          {locale === "zh"
            ? "年轻成人感官评价回归估计值（PMC13454924, N = 22）"
            : "Young adult sensory rating estimates (PMC13454924, N = 22)"}
        </span>
        <a href={SENSORY_STUDY.url} target="_blank" rel="noreferrer" className="paper-cite-link">
          PMC13454924 <ArrowUpRight size={12} aria-hidden="true" />
        </a>
      </div>

      <div className="paper-sensory-bars">
        {SENSORY_STUDY.ratings.map((row) => (
          <div className="paper-sensory-row" key={row.metricEn}>
            <div className="paper-sensory-label">
              <strong>{locale === "zh" ? row.metricZh : row.metricEn}</strong>
              <span>{row.note}</span>
            </div>
            <div className="paper-sensory-tracks">
              <div className="paper-sensory-track">
                <span>Chill</span>
                <div className="paper-bar-bg">
                  <div
                    className="paper-bar-fill is-chill"
                    style={{ inlineSize: `${(row.chill / maxVal) * 100}%` }}
                  />
                </div>
                <em className="tabular">{row.chill.toFixed(1)}</em>
              </div>
              <div className="paper-sensory-track">
                <span>Classic</span>
                <div className="paper-bar-bg">
                  <div
                    className="paper-bar-fill is-classic"
                    style={{ inlineSize: `${(row.classic / maxVal) * 100}%` }}
                  />
                </div>
                <em className="tabular">{row.classic.toFixed(1)}</em>
              </div>
              <div className="paper-sensory-track">
                <span>Original</span>
                <div className="paper-bar-bg">
                  <div
                    className="paper-bar-fill is-original"
                    style={{ inlineSize: `${(row.original / maxVal) * 100}%` }}
                  />
                </div>
                <em className="tabular">{row.original.toFixed(1)}</em>
              </div>
            </div>
          </div>
        ))}
      </div>

      <figcaption className="paper-figcaption">
        <span>
          {locale === "zh"
            ? "独立学术研究（Tob Control 2026）：检出合成凉感剂 WS-3 的 Chill（0.24–0.25 mg/袋）与 Classic（0.24–0.25 mg/袋）清凉感评分显著高于未检出 WS-3 的 Original（ND）。"
            : "Independent academic study (Tob Control 2026): WS-3-positive Chill (0.24–0.25 mg/pouch) and Classic (0.24–0.25 mg/pouch) scored significantly higher on cooling than Original (WS-3 ND)."}
        </span>
      </figcaption>
    </figure>
  );
}

export function PhysChemReferenceTable({
  matched,
  locale,
}: {
  matched?: DissolutionRecord;
  locale: Locale;
}) {
  return (
    <div className="paper-table-wrap">
      <div className="paper-table-title">
        <strong>{locale === "zh" ? "表 2 · 文献理化与释放参数对照" : "Table 2 · Literature physicochemical reference"}</strong>
        <a href={DISSOLUTION_STUDY.url} target="_blank" rel="noreferrer" className="paper-cite-link">
          PMC12864968 <ArrowUpRight size={12} aria-hidden="true" />
        </a>
      </div>
      <div className="archive-table-scroll">
        <table className="archive-ledger-table paper-data-table">
          <thead>
            <tr>
              <th>{locale === "zh" ? "受测样品" : "Sample"}</th>
              <th className="is-num">{locale === "zh" ? "标称/实测 (mg)" : "Label/Meas (mg)"}</th>
              <th className="is-num">{locale === "zh" ? "袋重 (g)" : "Mass (g)"}</th>
              <th className="is-num">{locale === "zh" ? "水分 (%)" : "MC (%)"}</th>
              <th className="is-num">pH</th>
              <th className="is-num">aW</th>
              <th className="is-num">{locale === "zh" ? "60 min 释放" : "60 min Rel."}</th>
              <th className="is-num">k (min⁻¹)</th>
              <th className="is-num">{locale === "zh" ? "孔隙率 (%)" : "Porosity (%)"}</th>
            </tr>
          </thead>
          <tbody>
            {DISSOLUTION_BENCHMARKS.map((rec) => {
              const isMatch = matched?.key === rec.key;
              return (
                <tr key={rec.key} className={isMatch ? "paper-row-highlight" : undefined}>
                  <td>
                    <strong>{rec.testedProduct}</strong>
                    {isMatch && (
                      <span className="paper-inline-tag">
                        {locale === "zh" ? "同品牌" : "brand"}
                      </span>
                    )}
                  </td>
                  <td className="is-num tabular">
                    {rec.labelledMg} / {rec.measuredMg}
                  </td>
                  <td className="is-num tabular">{rec.weightG.toFixed(2)}</td>
                  <td className="is-num tabular">{rec.moisturePct.toFixed(1)}</td>
                  <td className="is-num tabular">{rec.pH.toFixed(2)}</td>
                  <td className="is-num tabular">{rec.waterActivity.toFixed(2)}</td>
                  <td className="is-num tabular">
                    {rec.released60Pct}% ± {rec.released60Sd}
                  </td>
                  <td className="is-num tabular">{rec.kMinInv.toFixed(3)}</td>
                  <td className="is-num tabular">{rec.porosityPct.toFixed(1)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
