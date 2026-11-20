"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { brands } from "@/data/products";
import { confirmedCountryProfiles } from "@/lib/countries";
import paths from "@/data/world-map-paths.json";
import { tr, type Locale } from "@/lib/i18n";

export function HomeCoverageMap({ locale }: { locale: Locale }) {
  const [active, setActive] = useState<string | null>(null);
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
            {paths.map((path) => (
              <path key={path.id} className="coverage-country" d={path.d} />
            ))}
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
