"use client";

import type { Product } from "@/types/catalog";
import { useId, useState } from "react";
import { formats, resolveFormatId } from "@/data/formats";
import { categories, resolveCategoryId } from "@/data/categories";
import { publicAssetPath } from "@/lib/public-path";
import { useLanguage } from "@/components/layout/language-provider";
import { hasVariantImage } from "@/lib/product-image-policy";

/** Archival framing preserves the original photograph without altering packaging. */
export function ProductPicture({ product, lazy = false }: { product: Product; lazy?: boolean }) {
  const clipId = useId();
  const { locale } = useLanguage();
  const [failedSource, setFailedSource] = useState<string>();

  if (!hasVariantImage(product) || failedSource === product.productImage) {
    const format = formats.find((item) => item.id === resolveFormatId(product.formatId));
    const category = categories.find((item) => item.id === resolveCategoryId(product.categoryId));
    const strength =
      product.nicotine?.nicotineStrengthMg !== undefined
        ? `${product.nicotine.nicotineStrengthMg} mg`
        : product.nicotine?.nicotinePerUnit !== undefined
          ? `${product.nicotine.nicotinePerUnit} mg`
          : product.nicotine?.nicotinePerGram !== undefined
            ? `${product.nicotine.nicotinePerGram} mg/g`
            : product.nicotine?.strengthLabel && product.nicotine.strengthLabel !== "unknown"
              ? product.nicotine.strengthLabel
              : (category?.name[locale] ?? product.brandId.toUpperCase());

    return (
      <div className="image-placeholder specimen-slate">
        <span className="specimen-slate-eyebrow">{format?.name[locale] ?? product.brandId}</span>
        <strong className="specimen-slate-value">{strength}</strong>
        <span className="specimen-slate-status">
          {locale === "zh"
            ? hasVariantImage(product)
              ? "图片暂无法加载"
              : "该规格图片待查"
            : hasVariantImage(product)
              ? "Image temporarily unavailable"
              : "Variant image not found"}
        </span>
      </div>
    );
  }

  const src = publicAssetPath(product.productImage);
  const region = product.imageRegion;

  if (region) {
    return (
      <svg
        className="catalog-product-image archival-product-picture"
        role="img"
        aria-label={product.productName}
        viewBox={`${region.x} ${region.y} ${region.width} ${region.height}`}
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <clipPath id={clipId}>
            <rect x={region.x} y={region.y} width={region.width} height={region.height} />
          </clipPath>
        </defs>
        <image
          href={src}
          width={region.sourceWidth}
          height={region.sourceHeight}
          clipPath={`url(#${clipId})`}
          onError={() => setFailedSource(product.productImage)}
        />
      </svg>
    );
  }

  // Static export serves source-attributed photos without an image optimization server.
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className="catalog-product-image"
      src={src}
      alt={product.productName}
      loading={lazy ? "lazy" : "eager"}
      decoding="async"
      onError={() => setFailedSource(product.productImage)}
      referrerPolicy="no-referrer"
    />
  );
}
