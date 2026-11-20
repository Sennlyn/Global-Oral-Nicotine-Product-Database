"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumb } from "@/components/ui/breadcrumb";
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
          {tr(
            locale,
            "Methodology, scope, and source standards for the Global Oral Nicotine Product Database.",
          )}
        </p>
      </div>

      <div className="about-main">
        <section className="content-panel">
          <h2>{tr(locale, "Scope")}</h2>
          <p>
            {tr(
              locale,
              "GONPD indexes oral nicotine and oral smokeless tobacco products worldwide—including nicotine pouches, oral films, gum, confectionery, lozenges, tablets, snus, moist snuff, and chewing tobacco.",
            )}
          </p>
          <p>
            {tr(
              locale,
              "Inhaled products—ordinary cigarettes, cigars, e-cigarettes, heated tobacco sticks, and waterpipes—are excluded.",
            )}
          </p>
        </section>

        <section className="content-panel">
          <h2>{tr(locale, "Sources & verification")}</h2>
          <p>
            {tr(
              locale,
              "Every entry links to traceable documentation: brand and manufacturer sites, government and regulatory registers, scientific publications, or major retail records.",
            )}
          </p>
          <p>
            {tr(
              locale,
              "Records with incomplete attributes or unverified imagery are marked Pending verification; unconfirmed fields are omitted rather than inferred.",
            )}
          </p>
        </section>

        <section className="content-panel">
          <h2>{tr(locale, "Market status definitions")}</h2>
          <p>
            {tr(
              locale,
              "On market indicates both an official product record and confirmation of local market authorization or compliance. Unconfirmed covers pre-market, withdrawn, historical, and unverified product-country pairs.",
            )}
          </p>
        </section>

        <section className="content-panel">
          <h2>{tr(locale, "Data architecture")}</h2>
          <p>
            {tr(
              locale,
              "Product category, physical form, flavor, brand country, manufacturing site, lifecycle status, and country-specific market status are stored as independent fields.",
            )}
          </p>
          <div className="about-links">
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
