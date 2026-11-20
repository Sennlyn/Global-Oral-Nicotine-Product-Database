"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProductPicture } from "@/components/products/product-picture";
import { useLanguage } from "@/components/layout/language-provider";
import type { BrandDirectoryEntry } from "@/lib/brands";
import { hasVariantImage } from "@/lib/product-image-policy";

export function BrandCard({ entry }: { entry: BrandDirectoryEntry }) {
  const { locale } = useLanguage();
  const repHasPhoto = Boolean(
    entry.representativeProduct && hasVariantImage(entry.representativeProduct),
  );
  const formatLine = entry.formats.map((format) => format.name[locale]).join(" · ");
  const hasConfirmedCountry = entry.country.slug !== "unconfirmed";
  const strengthText = entry.strengthRange
    ? entry.strengthRange.min === entry.strengthRange.max
      ? `${entry.strengthRange.min} mg`
      : `${entry.strengthRange.min}–${entry.strengthRange.max} mg`
    : undefined;

  const variantCount =
    locale === "zh"
      ? `${entry.products.length} 款`
      : `${entry.products.length} ${entry.products.length === 1 ? "var" : "vars"}`;

  const specParts = [
    hasConfirmedCountry ? entry.country.name[locale] : undefined,
    repHasPhoto && formatLine ? formatLine : undefined,
    strengthText,
    variantCount,
  ].filter(Boolean);

  return (
    <Link
      href={`/brands/${entry.brand.slug}`}
      className={`brand-gallery-card${entry.isDiscontinuedOrHistorical ? " is-historical" : ""}`}
    >
      {entry.representativeProduct && (
        <div className="brand-card-stage">
          <ProductPicture
            product={entry.representativeProduct}
            lazy={entry.isDiscontinuedOrHistorical}
          />
        </div>
      )}

      <div className="brand-card-body">
        <div className="brand-card-head">
          <h3>{entry.brand.name}</h3>
          <ArrowUpRight size={15} aria-hidden="true" />
        </div>
        <p className="brand-card-specline tabular">{specParts.join(" · ")}</p>
      </div>
    </Link>
  );
}
