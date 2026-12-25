"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { GlobalSearch } from "@/components/layout/global-search";
import { useLanguage } from "@/components/layout/language-provider";
import { CustomSelect } from "@/components/ui/custom-select";
import { tr, type Locale } from "@/lib/i18n";
import { OralNicotineMark } from "@/components/oral-nicotine-mark";

const links = [
  { href: "/brands", label: "Brands", prefixes: ["/brands"] },
  { href: "/categories", label: "Categories", prefixes: ["/categories", "/formats"] },
  { href: "/countries", label: "Countries & Policy", prefixes: ["/countries"] },
  { href: "/news", label: "Updates", prefixes: ["/news"] },
  { href: "/products", label: "Products", prefixes: ["/products", "/compare"] },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { locale, changeLanguage } = useLanguage();
  const path = usePathname();

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="site-header" id="site-header">
      <div className="header-inner">
        <Link
          href="/"
          className="brand-lockup"
          onClick={() => setMenuOpen(false)}
          aria-label={
            locale === "zh"
              ? "返回全球口含尼古丁产品数据库首页"
              : "Global Oral Nicotine Product Database home"
          }
        >
          <OralNicotineMark className="brand-mark" />
          <span className="brand-text">
            <strong>
              GONPD<span className="brand-dot">.</span>
            </strong>
            <small>{tr(locale, "ORAL NICOTINE DATABASE")}</small>
          </span>
        </Link>

        <nav
          id="primary-navigation"
          className="site-nav"
          data-open={menuOpen ? "true" : "false"}
          aria-label={tr(locale, "Main navigation")}
        >
          {links.map((link) => {
            const isActive = link.prefixes.some(
              (prefix) => path === prefix || path.startsWith(`${prefix}/`),
            );
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {tr(locale, link.label)}
              </Link>
            );
          })}
        </nav>

        <div className="header-actions">
          <GlobalSearch />
          <CustomSelect
            compact
            align="right"
            className="language-custom-select"
            ariaLabel={locale === "zh" ? "选择语言" : "Select language"}
            value={locale}
            onChange={(val) => changeLanguage(val as Locale)}
            prefix={<Globe size={14} aria-hidden="true" />}
            options={[
              { value: "en", label: "EN", meta: "English" },
              { value: "zh", label: "中文", meta: "简体中文" },
            ]}
          />
          <button
            type="button"
            className="mobile-menu-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={tr(locale, menuOpen ? "Close menu" : "Open menu")}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
          >
            {menuOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
}
