"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  DISSOLUTION_BENCHMARKS,
  DISSOLUTION_STUDY,
  MALLOCK_STUDY,
  nicotineFreeBasePct,
  SENSORY_STUDY,
  type DissolutionRecord,
} from "@/data/literature-benchmarks";
import type { Locale } from "@/lib/i18n";

export function DissolutionKineticsChart({
  matched,
  locale,
}: {
  matched?: DissolutionRecord;
  locale: Locale;
}) {
  const [selectedKey, setSelectedKey] = useState<string>(matched?.key ?? "zyn");

  const w = 520;
  const h = 236;
  const padL = 44;
  const padR = 18;
  const padT = 18;
  const padB = 36;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const timeTicks = [0, 10, 20, 30, 40, 50, 60];
  const pctTicks = [0, 25, 50, 75, 100];

  const xPos = (t: number) => padL + (t / 60) * plotW;
  const yPos = (pct: number) => padT + plotH - (pct / 100) * plotH;

  const makePath = (rec: DissolutionRecord) => {
    const pts: string[] = [];
    for (let t = 0; t <= 60; t += 2) {
      const val = 100 * (1 - Math.exp(-rec.kMinInv * t));
      pts.push(`${t === 0 ? "M" : "L"} ${xPos(t).toFixed(1)} ${yPos(val).toFixed(1)}`);
    }
    return pts.join(" ");
  };

  const active =
    DISSOLUTION_BENCHMARKS.find((r) => r.key === selectedKey) ?? DISSOLUTION_BENCHMARKS[0];

  return (
    <figure className="pd-study-fig">
      <div className="pd-block-head">
        <h3>
          {locale === "zh"
            ? "体外溶出释放动力学（0–60 min）"
            : "In vitro dissolution kinetics (0–60 min)"}
        </h3>
        <a href={DISSOLUTION_STUDY.url} target="_blank" rel="noreferrer" className="pd-cite-link">
          PMC12864968 <ArrowUpRight size={12} aria-hidden="true" />
        </a>
      </div>

      <div
        className="pd-legend-row"
        role="group"
        aria-label={locale === "zh" ? "切换对照样本" : "Select benchmark sample"}
      >
        {DISSOLUTION_BENCHMARKS.map((rec) => {
          const isSel = rec.key === selectedKey;
          return (
            <button
              key={rec.key}
              type="button"
              className={`pd-legend-btn${isSel ? " is-active" : ""}`}
              onClick={() => setSelectedKey(rec.key)}
            >
              <span className="pd-legend-dot" style={{ background: rec.color }} />
              {rec.brandLabel}
              {!rec.inCatalog && (
                <span className="pd-ext-note">{locale === "zh" ? "库外" : "ext"}</span>
              )}
              {matched?.key === rec.key && (
                <span className="pd-match-note">{locale === "zh" ? "同品牌" : "brand"}</span>
              )}
            </button>
          );
        })}
      </div>

      <div className="pd-study-canvas">
        <svg
          viewBox={`0 0 ${w} ${h}`}
          className="pd-svg"
          role="img"
          aria-label={locale === "zh" ? "文献受测样品体外溶出释放曲线" : "Literature sample nicotine dissolution curves"}
        >
          {pctTicks.map((p) => (
            <g key={p}>
              <line
                x1={padL}
                x2={w - padR}
                y1={yPos(p)}
                y2={yPos(p)}
                stroke="#1d1d1f"
                strokeOpacity={p === 0 ? 0.24 : 0.08}
              />
              <text x={padL - 8} y={yPos(p) + 4} textAnchor="end" className="pd-axis-text">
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
                stroke="#1d1d1f"
                strokeOpacity={t === 0 ? 0.24 : 0.05}
              />
              <text x={xPos(t)} y={h - 15} textAnchor="middle" className="pd-axis-text">
                {t}
              </text>
            </g>
          ))}
          <text x={padL + plotW / 2} y={h - 2} textAnchor="middle" className="pd-axis-title">
            {locale === "zh" ? "时间 (min)" : "Time (min)"}
          </text>

          {DISSOLUTION_BENCHMARKS.map((rec) => {
            if (rec.key === selectedKey) return null;
            return (
              <path
                key={rec.key}
                d={makePath(rec)}
                fill="none"
                stroke={rec.color}
                strokeWidth="1.4"
                strokeOpacity="0.2"
              />
            );
          })}
          <path
            d={makePath(active)}
            fill="none"
            stroke={active.color}
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <circle
            cx={xPos(60)}
            cy={yPos(100 * (1 - Math.exp(-active.kMinInv * 60)))}
            r="4"
            fill={active.color}
          />
        </svg>
      </div>

      <figcaption className="pd-study-caption tabular">
        <span>
          <strong>{active.testedProduct}</strong>
          {!active.inCatalog ? (locale === "zh" ? "（库外样本）" : " (out-of-catalog)") : ""}: k ={" "}
          {active.kMinInv.toFixed(3)} min⁻¹ · {locale === "zh" ? "60 min 实测" : "60 min obs"}{" "}
          {active.released60Pct} ± {active.released60Sd}% · pH {active.pH} · aW {active.waterActivity}
        </span>
        <span className="pd-muted">{DISSOLUTION_STUDY.disclosure[locale]}</span>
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
  const h = 236;
  const padL = 44;
  const padR = 18;
  const padT = 18;
  const padB = 36;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const minPh = 5.5;
  const maxPh = 10.0;

  const xPos = (ph: number) => padL + ((ph - minPh) / (maxPh - minPh)) * plotW;
  const yPos = (pct: number) => padT + plotH - (pct / 100) * plotH;

  const curvePts: string[] = [];
  for (let ph = minPh; ph <= maxPh + 0.001; ph += 0.1) {
    const f = nicotineFreeBasePct(ph, 8.02);
    curvePts.push(`${ph === minPh ? "M" : "L"} ${xPos(ph).toFixed(1)} ${yPos(f).toFixed(1)}`);
  }

  return (
    <figure className="pd-study-fig">
      <div className="pd-block-head">
        <h3>
          {locale === "zh"
            ? "水提液 pH 与游离态比例 (25°C, pKa = 8.02)"
            : "Aqueous pH vs. free-base fraction (25°C, pKa = 8.02)"}
        </h3>
        <a href={MALLOCK_STUDY.url} target="_blank" rel="noreferrer" className="pd-cite-link">
          PMID 38378209 <ArrowUpRight size={12} aria-hidden="true" />
        </a>
      </div>

      {/* Matches legend vertical slot on left chart via compact explicit provenance legend */}
      <div className="pd-legend-row is-static">
        <span className="pd-static-legend">
          <span className="pd-legend-dot" style={{ background: matched?.color ?? "#135d43" }} />
          {matched
            ? locale === "zh"
              ? `实心点：${matched.testedProduct}`
              : `Filled: ${matched.testedProduct}`
            : locale === "zh"
              ? "实心点：高亮样本"
              : "Filled: highlight"}
        </span>
        <span className="pd-static-legend">
          <span className="pd-legend-dot is-hollow" />
          {locale === "zh" ? "空心点：其余 6 款文献样本" : "Hollow: 6 other study samples"}
        </span>
      </div>

      <div className="pd-study-canvas">
        <svg
          viewBox={`0 0 ${w} ${h}`}
          className="pd-svg"
          role="img"
          aria-label={locale === "zh" ? "pH与游离态尼古丁解离曲线及文献实测点" : "Henderson-Hasselbalch free-base curve with study points"}
        >
          {[0, 25, 50, 75, 100].map((pct) => (
            <g key={pct}>
              <line
                x1={padL}
                x2={w - padR}
                y1={yPos(pct)}
                y2={yPos(pct)}
                stroke="#1d1d1f"
                strokeOpacity={pct === 0 ? 0.24 : 0.08}
              />
              <text x={padL - 8} y={yPos(pct) + 4} textAnchor="end" className="pd-axis-text">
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
                stroke="#1d1d1f"
                strokeOpacity="0.06"
              />
              <text x={xPos(ph)} y={h - 15} textAnchor="middle" className="pd-axis-text">
                {ph.toFixed(1)}
              </text>
            </g>
          ))}
          <text x={padL + plotW / 2} y={h - 2} textAnchor="middle" className="pd-axis-title">
            pH
          </text>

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
            x={xPos(MALLOCK_STUDY.medianPh) - 6}
            y={padT + 12}
            textAnchor="end"
            className="pd-note-text"
          >
            BfR n=44 pH 8.8
          </text>

          <path d={curvePts.join(" ")} fill="none" stroke="#135d43" strokeWidth="2.2" />

          {DISSOLUTION_BENCHMARKS.map((rec) => {
            const isMatch = matched?.key === rec.key;
            const fb = nicotineFreeBasePct(rec.pH, 8.02);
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
                    className="pd-bar-val"
                    fill={rec.color}
                  >
                    {rec.brandLabel} ({rec.pH})
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      <figcaption className="pd-study-caption">
        <span>
          {locale === "zh"
            ? "理论曲线按 25°C Henderson–Hasselbalch 方程绘制；散点来自 PMC12864968 受测样品实测水提液 pH。"
            : "Theoretical 25°C Henderson–Hasselbalch curve; points plot PMC12864968 aqueous extract pH readings."}
        </span>
        <span className="pd-muted">
          {locale === "zh"
            ? "虚线为德国 BfR（Mallock 2024，44 款样品）中位值 pH 8.8。"
            : "Dashed line marks BfR (Mallock 2024, n = 44) median pH 8.8."}
        </span>
      </figcaption>
    </figure>
  );
}

export function SensoryEvaluationChart({
  relation,
  locale,
}: {
  relation: "tested-line-batch-diff" | "other-zyn-line";
  locale: Locale;
}) {
  const maxVal = 25;
  return (
    <div className="pd-sensory-block">
      <div className="pd-block-head">
        <div>
          <h3>
            {locale === "zh"
              ? "ZYN 感官评价与 WS-3 检测（美国版 3 / 6 mg）"
              : "ZYN sensory ratings & WS-3 content (US 3 / 6 mg)"}
          </h3>
          <p className="pd-subnote">
            {relation === "tested-line-batch-diff"
              ? locale === "zh"
                ? "受测对象与当前产品系列相近，但属独立采购批次（N = 22 年轻成人研究）。"
                : "Same line family as viewed SKU, but distinct study batch (N = 22 young adults)."
              : locale === "zh"
                ? "受测对象仅限美国版 ZYN Chill / Classic / Original / Smooth，非当前口味实测。"
                : "Tested US ZYN Chill / Classic / Original / Smooth only — not this flavor."}
          </p>
        </div>
        <a href={SENSORY_STUDY.url} target="_blank" rel="noreferrer" className="pd-cite-link">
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
                <div className="pd-bar-track">
                  <div
                    className="pd-bar-fill is-accent"
                    style={{ inlineSize: `${(row.chill / maxVal) * 100}%` }}
                  />
                </div>
                <em className="tabular">{row.chill.toFixed(1)}</em>
              </div>
              <div className="paper-sensory-track">
                <span>Classic</span>
                <div className="pd-bar-track">
                  <div
                    className="pd-bar-fill is-teal"
                    style={{ inlineSize: `${(row.classic / maxVal) * 100}%` }}
                  />
                </div>
                <em className="tabular">{row.classic.toFixed(1)}</em>
              </div>
              <div className="paper-sensory-track">
                <span>Original</span>
                <div className="pd-bar-track">
                  <div
                    className="pd-bar-fill is-muted"
                    style={{ inlineSize: `${(row.original / maxVal) * 100}%` }}
                  />
                </div>
                <em className="tabular">{row.original.toFixed(1)}</em>
              </div>
            </div>
          </div>
        ))}
      </div>

      <p className="pd-caption-line">
        {locale === "zh"
          ? "检出合成凉感剂 WS-3：Chill 与 Classic 为 0.24–0.25 mg/袋；Smooth 与 Original 未检出 (ND)。"
          : "Measured WS-3: Chill & Classic 0.24–0.25 mg/pouch; Smooth & Original ND."}
      </p>
    </div>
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
    <div className="pd-ref-table-block">
      <div className="pd-block-head">
        <h3>
          {locale === "zh"
            ? "PMC12864968 全部 7 款受测样品理化参数"
            : "All 7 tested samples in PMC12864968"}
        </h3>
        <a href={DISSOLUTION_STUDY.url} target="_blank" rel="noreferrer" className="pd-cite-link">
          PMC12864968 <ArrowUpRight size={12} aria-hidden="true" />
        </a>
      </div>

      <div className="archive-table-scroll">
        <table className="archive-ledger-table pd-data-table">
          <thead>
            <tr>
              <th>{locale === "zh" ? "受测样品（论文原名）" : "Tested sample"}</th>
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
                <tr key={rec.key} className={isMatch ? "pd-row-match" : undefined}>
                  <td>
                    <strong>{rec.testedProduct}</strong>
                    {isMatch && (
                      <span className="pd-inline-badge is-brand">
                        {locale === "zh" ? "同品牌" : "same brand"}
                      </span>
                    )}
                    {!rec.inCatalog && (
                      <span className="pd-inline-badge is-ext">
                        {locale === "zh" ? "库外样本" : "out-of-catalog"}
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
