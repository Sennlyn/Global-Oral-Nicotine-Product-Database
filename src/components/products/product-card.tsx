"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/types/catalog";
import { categories, resolveCategoryId } from "@/data/categories";
import { formats, resolveFormatId } from "@/data/formats";
import { brands } from "@/data/products";
import { useLanguage } from "@/components/layout/language-provider";
import { tr } from "@/lib/i18n";
import { compactCardSpecs } from "@/lib/catalog";
import { ProductPicture } from "@/components/products/product-picture";
import { ProductMarketStatusBadges } from "@/components/products/market-status";
import { hasVariantImage } from "@/lib/product-image-policy";

export function ProductCard({
  product,
  view = "grid",
  marketIds,
}: {
  product: Product;
  view?: "grid" | "list";
  marketIds?: string[];
}) {
  const { locale } = useLanguage();
  const brand = brands.find((item) => item.id === product.brandId);
  const category = categories.find((item) => item.id === resolveCategoryId(product.categoryId));
  const format = formats.find((item) => item.id === resolveFormatId(product.formatId));
  const specsSummary = compactCardSpecs(product, locale);

  return (
    <Link
      href={`/products/${product.slug}`}
      className={`product-card ${view === "list" ? "product-card-list" : ""}`}
    >
      <div className="product-image">
        <ProductPicture product={product} lazy />
        {product.recordKind === "historical" && (
          <span className="family-history">{tr(locale, "Historical")}</span>
        )}
      </div>
      <div className="product-card-copy">
        <p className="card-brand">{brand?.name ?? tr(locale, "Pending verification")}</p>
        <h3>{product.productName}</h3>
        {hasVariantImage(product) && product.imageCaption && (
          <p className="photo-caption">{product.imageCaption[locale]}</p>
        )}
        <p className="family-category">
          {category?.name[locale]} · {format?.name[locale]}
          {specsSummary ? ` · ${specsSummary}` : ""}
        </p>
        <ProductMarketStatusBadges product={product} locale={locale} marketIds={marketIds} />
      </div>
      <ArrowUpRight className="product-arrow" size={16} aria-hidden="true" />
    </Link>
  );
}
