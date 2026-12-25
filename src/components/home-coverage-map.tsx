"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { brands } from "@/data/products";
import { confirmedCountryProfiles } from "@/lib/countries";
import {
  GLOBAL_MAP_POLICIES,
  MAP_POLICY_META,
  MAP_TERRITORY_ALIAS,
  resolveMapPolicy,
  type MapPolicyEntry,
  type MapPolicyLevel,
} from "@/data/country-regulations";
import paths from "@/data/world-map-paths.json";
import { tr, type Locale } from "@/lib/i18n";

export function HomeCoverageMap({
  locale,
  mode = "brands",
}: {
  locale: Locale;
  mode?: "brands" | "policy";
}) {
  const [active, setActive] = useState<string | null>(null);
  const [selectedPolicy, setSelectedPolicy] = useState<MapPolicyEntry | null>(null);
  const [levelFilter, setLevelFilter] = useState<MapPolicyLevel | "all">("all");
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cancelClose = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };
  const close = () => {
    cancelClose();
    setActive(null);
  };
  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(close, 180);
  };
  const openBrand = (id: string) => {
    cancelClose();
    setActive(id);
  };

  useEffect(() => () => cancelClose(), []);

  const counts = {
    allowed: GLOBAL_MAP_POLICIES.filter((p) => p.level === "allowed").length,
    restricted: GLOBAL_MAP_POLICIES.filter((p) => p.level === "restricted").length,
    banned: GLOBAL_MAP_POLICIES.filter((p) => p.level === "banned").length,
  };

  if (mode === "policy") {
    return (
      <div
        className="coverage-card is-policy-map"
        role="group"
        aria-label={locale === "zh" ? "全球 NGP 监管政策版图" : "Global NGP regulatory map"}
      >
        <div className="coverage-header">
          <strong>{locale === "zh" ? "全球 NGP 法规着色版图" : "Global NGP policy map"}</strong>
          <div className="policy-legend-filters" role="group" aria-label={locale === "zh" ? "按法规状态筛选地图" : "Filter map by policy level"}>
            <button
              type="button"
              className={levelFilter === "all" ? "is-selected" : undefined}
              onClick={() => setLevelFilter("all")}
            >
              {locale === "zh" ? "全部" : "All"} ({GLOBAL_MAP_POLICIES.length})
            </button>
            {(["allowed", "restricted", "banned"] as MapPolicyLevel[]).map((lvl) => (
              <button
                key={lvl}
                type="button"
                className={levelFilter === lvl ? "is-selected" : undefined}
                onClick={() => setLevelFilter(levelFilter === lvl ? "all" : lvl)}
              >
                <i className={`policy-swatch is-${lvl}`} aria-hidden="true" />
                {MAP_POLICY_META[lvl][locale]} ({counts[lvl]})
              </button>
            ))}
          </div>
        </div>

        <div className="coverage-map-frame">
          <div className="coverage-map-canvas">
            <svg
              viewBox="0 0 1080 540"
              className="coverage-world is-interactive"
              role="img"
              aria-label={locale === "zh" ? "绿色为允许售卖，黄色为受管控，红色为禁止销售，灰色为暂未收录" : "Green permitted, yellow restricted, red prohibited, gray unrecorded"}
            >
              {paths.map((path) => {
                const entry = resolveMapPolicy(path.id);
                const canonical = MAP_TERRITORY_ALIAS[path.id] ?? path.id;
                const dimmed =
                  levelFilter !== "all" && (!entry || entry.level !== levelFilter);
                const isSelected = selectedPolicy?.iso3 === canonical;
                const cls = entry
                  ? `coverage-country is-policy-${entry.level}${dimmed ? " is-dimmed" : ""}${isSelected ? " is-picked" : ""}`
                  : `coverage-country is-policy-none${dimmed ? " is-dimmed" : ""}`;

                // Disputed entities follow China's position (TWN unified with CHN; KOS->SRB, CYN->CYP, SOL->SOM)
                const titleText = entry
                  ? `${locale === "zh" ? entry.nameZh : entry.nameEn} · ${MAP_POLICY_META[entry.level][locale]}`
                  : locale === "zh"
                    ? `${path.id === "SAH" ? "西撒哈拉（争议地区）" : path.name} · 暂未收录法规`
                    : `${path.name} · Not recorded`;

                return (
                  <path
                    key={path.id}
                    className={cls}
                    d={path.d}
                    onClick={() => {
                      if (entry) setSelectedPolicy(entry);
                      else setSelectedPolicy(null);
                    }}
                  >
                    <title>{titleText}</title>
                  </path>
                );
              })}
            </svg>
          </div>
        </div>

        {selectedPolicy ? (
          <div className={`policy-map-detail is-${selectedPolicy.level}`}>
            <div className="policy-map-detail-head">
              <div>
                <strong>{locale === "zh" ? selectedPolicy.nameZh : selectedPolicy.nameEn}</strong>
                <span className={`policy-pill is-${selectedPolicy.level}`}>
                  {MAP_POLICY_META[selectedPolicy.level][locale]}
                </span>
              </div>
              <div className="policy-map-detail-actions">
                {selectedPolicy.countrySlug && selectedPolicy.countrySlug !== "india" && (
                  <Link href={`/countries/${selectedPolicy.countrySlug}`} className="section-more-link">
                    {locale === "zh" ? "查看国家页" : "Country page"}
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </Link>
                )}
                <button
                  type="button"
                  className="policy-close-btn"
                  aria-label={tr(locale, "Close")}
                  onClick={() => setSelectedPolicy(null)}
                >
                  <X size={15} aria-hidden="true" />
                </button>
              </div>
            </div>
            <p>{locale === "zh" ? selectedPolicy.noteZh : selectedPolicy.noteEn}</p>
          </div>
        ) : (
          <div className="policy-map-hint">
            {locale === "zh"
              ? "点击或悬停着色国家／地区查看法规摘要；浅灰地区暂未收录确切政策依据。"
              : "Hover or click a colored jurisdiction to view policy notes; light gray entries are not yet recorded."}
          </div>
        )}

        <div className="coverage-footer policy-map-footer">
          <span>
            {locale === "zh"
              ? "注：台湾、香港、澳门均为中国领土，版图统一归并中国着色，具体地区监管规定见详情说明。底层矢量来源于 Natural Earth 110m（简化绘制，南海诸岛及部分边界线以中国自然资源部标准地图为准）。"
              : "Note: Taiwan, Hong Kong, and Macao are territories of China and colored under China (with regional regulatory rules detailed inside). Base geometry: Natural Earth 110m (simplified boundaries)."}
          </span>
          <a
            href="https://www.naturalearthdata.com/downloads/110m-cultural-vectors/"
            target="_blank"
            rel="noreferrer"
          >
            {tr(locale, "Map data: Natural Earth")}
          </a>
        </div>
      </div>
    );
  }

  return (
    <div
      className="coverage-card"
      role="group"
      aria-label={tr(locale, "Brand countries")}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") close();
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) close();
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") close();
      }}
    >
      <div className="coverage-header">
        <strong>{tr(locale, "Country distribution")}</strong>
        <span>
          {confirmedCountryProfiles.length} {tr(locale, "Brand countries")} · {brands.length}{" "}
          {tr(locale, "brands")}
        </span>
      </div>

      <div className="coverage-map-frame">
        <div className="coverage-map-canvas">
          <svg viewBox="0 0 1080 540" className="coverage-world" aria-hidden="true">
            {paths.map((path) => {
              const policy = resolveMapPolicy(path.id);
              return (
                <path
                  key={path.id}
                  className={
                    policy ? `coverage-country is-brand-map-${policy.level}` : "coverage-country"
                  }
                  d={path.d}
                />
              );
            })}
          </svg>

          {confirmedCountryProfiles.map((country) => {
            if (!country.coordinates) return null;
            const { lon, lat } = country.coordinates;
            const entries = country.brands;
            if (!entries.length) return null;
            const id = country.slug;
            const align = lon < -30 ? "left" : lon > 30 ? "right" : "center";

            return (
              <div
                key={id}
                className={`coverage-marker coverage-marker-${align}`}
                style={{
                  left: `${(lon + 180) / 3.6}%`,
                  top: `${(90 - lat) / 1.8}%`,
                }}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") cancelClose();
                }}
                onPointerLeave={(e) => {
                  if (e.pointerType === "mouse") scheduleClose();
                }}
              >
                <button
                  type="button"
                  className="coverage-marker-dot"
                  aria-label={`${country.name[locale]} · ${entries.map((b) => b.name).join(", ")}`}
                  aria-expanded={active === id}
                  aria-controls={`brand-map-${id}`}
                  onClick={() => openBrand(id)}
                  onFocus={() => openBrand(id)}
                  onPointerEnter={(e) => {
                    if (e.pointerType === "mouse") openBrand(id);
                  }}
                />
                <div
                  id={`brand-map-${id}`}
                  className={`coverage-tooltip${active === id ? " is-open" : ""}`}
                  role="region"
                  aria-label={country.name[locale]}
                >
                  <button
                    type="button"
                    className="coverage-tooltip-close"
                    aria-label={tr(locale, "Close")}
                    onClick={close}
                  >
                    <X size={14} aria-hidden="true" />
                  </button>
                  <strong>{country.name[locale]}</strong>
                  {entries.map((b) => (
                    <Link key={b.id} href={`/brands/${b.slug}`}>
                      {b.name}
                    </Link>
                  ))}
                  <Link className="coverage-country-link" href={`/countries/${country.slug}`}>
                    {tr(locale, "View country")} <ArrowUpRight size={13} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="coverage-footer">
        <span>
          <i className="legend-brand" aria-hidden="true" />
          {tr(locale, "Hover, focus or tap a marker")}
        </span>
        <a
          href="https://www.naturalearthdata.com/downloads/110m-cultural-vectors/"
          target="_blank"
          rel="noreferrer"
        >
          {tr(locale, "Map data: Natural Earth")}
        </a>
      </div>
    </div>
  );
}
