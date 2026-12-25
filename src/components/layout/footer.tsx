"use client";

import Link from "next/link";
import { useLanguage } from "@/components/layout/language-provider";
import { tr } from "@/lib/i18n";

export function Footer() {
  const { locale } = useLanguage();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div>
            <Link href="/" className="footer-logo">
              GONPD<span>.</span>
            </Link>
            <p className="footer-tagline">
              {tr(locale, "Global reference for oral nicotine and smokeless tobacco products.")}
            </p>
          </div>

          <div className="footer-links">
            <div>
              <strong>{tr(locale, "Brands & Formats")}</strong>
              <Link href="/brands">{tr(locale, "Brands")}</Link>
              <Link href="/categories">{tr(locale, "Categories")}</Link>
              <Link href="/formats">{tr(locale, "Formats")}</Link>
            </div>
            <div>
              <strong>{tr(locale, "Markets & Catalog")}</strong>
              <Link href="/countries">{tr(locale, "Countries & Policy")}</Link>
              <Link href="/news">{tr(locale, "Updates")}</Link>
              <Link href="/products">{tr(locale, "Products")}</Link>
            </div>
            <div>
              <strong>{tr(locale, "Project")}</strong>
              <Link href="/compare">{tr(locale, "Compare")}</Link>
              <Link href="/about">{tr(locale, "About")}</Link>
              <Link href="/products/template">{tr(locale, "Record schema")}</Link>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-disclaimer">
            {tr(
              locale,
              "For industry and research reference only. No products are sold here. Nicotine is addictive.",
            )}
          </p>
          <p className="footer-disclaimer">
            {tr(
              locale,
              "Product images are sourced from the web for research display only and will be removed upon copyright request.",
            )}
          </p>
          <div className="footer-meta">
            <span>
              © {new Date().getFullYear()}{" "}
              {locale === "zh"
                ? "全球口含尼古丁产品数据库"
                : "Global Oral Nicotine Product Database"}
            </span>
            <span className="tabular">{tr(locale, "Version 3.10.0")}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
