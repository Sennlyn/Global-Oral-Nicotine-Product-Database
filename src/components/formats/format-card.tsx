"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ProductFormat } from "@/types/catalog";
import { useLanguage } from "@/components/layout/language-provider";
import { tr } from "@/lib/i18n";

export function FormatCard({
  format,
  count,
}: {
  format: ProductFormat;
  count?: number;
}) {
  const { locale } = useLanguage();
  return (
    <Link href={`/formats/${format.slug}`} className="format-card">
      <div className="format-card-copy">
        <span className="format-name">{format.name[locale]}</span>
        {count !== undefined && (
          <small className="format-count">
            {count} {tr(locale, "variants")}
          </small>
        )}
      </div>
      <ArrowUpRight size={16} aria-hidden="true" />
    </Link>
  );
}
