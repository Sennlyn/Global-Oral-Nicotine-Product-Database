"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ProductFamily } from "@/lib/product-families";
import { variantLabel } from "@/lib/product-families";
import { hasVariantImage } from "@/lib/product-image-policy";
import { ProductPicture } from "./product-picture";
import { categories } from "@/data/categories";
import { brands } from "@/data/products";
import { compactCardSpecs } from "@/lib/catalog";
import { useLanguage } from "@/components/layout/language-provider";

export function ProductFamilyCard({
  family,
  view = "grid",
}: {
  family: ProductFamily;
  view?: "grid" | "list";
}) {
  const { locale } = useLanguage();
  const [selectedId, setSelectedId] = useState(
    () => (family.variants.find(hasVariantImage) ?? family.variants[0]).id,
  );
  const selected = family.variants.find((p) => p.id === selectedId) ?? family.variants[0];
  const brand = brands.find((b) => b.id === family.brandId);
  const category = categories.find((c) => c.id === selected.categoryId);
  const specsSummary = compactCardSpecs(selected, locale);

  return (
    <article
      className={`product-card product-family-card ${view === "list" ? "product-card-list" : ""}`}
    >
      <Link
        className="product-image"
        href={`/products/${selected.slug}`}
        aria-label={`${family.name} · ${variantLabel(selected, locale)}`}
      >
        <ProductPicture key={selected.id} product={selected} lazy />
        {selected.recordKind === "historical" && (
          <span className="family-history">{locale === "zh" ? "历史" : "Historical"}</span>
        )}
      </Link>

      <div className="product-card-copy">
        <p className="card-brand">
          {brand?.name}
          {family.series ? ` · ${family.series}` : ""}
        </p>
        <h3>
          <Link href={`/products/${selected.slug}`}>{family.name}</Link>
        </h3>
        <p className="family-category">
          {category?.name[locale]}
          {specsSummary ? ` · ${specsSummary}` : ""}
        </p>

        <div
          className="family-variants"
          role="group"
          aria-label={locale === "zh" ? "选择规格" : "Choose specification"}
        >
          {family.variants.map((variant) => (
            <button
              key={variant.id}
              type="button"
              aria-pressed={selected.id === variant.id}
              onClick={() => setSelectedId(variant.id)}
            >
              {variantLabel(variant, locale)}
            </button>
          ))}
        </div>

        <div className="family-card-footer">
          <span>
            {hasVariantImage(selected)
              ? variantLabel(selected, locale)
              : locale === "zh"
                ? "待补充图片"
                : "No image"}
          </span>
          <Link href={`/products/${selected.slug}`}>
            {locale === "zh" ? "详情" : "Details"}
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
