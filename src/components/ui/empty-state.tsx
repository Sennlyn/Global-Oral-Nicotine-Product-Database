"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/components/layout/language-provider";
import { tr } from "@/lib/i18n";

export function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: { label: string; href: string };
}) {
  const { locale } = useLanguage();
  return (
    <div className="empty-state">
      <h3>{tr(locale, title)}</h3>
      <p>{tr(locale, description)}</p>
      {action && (
        <Link className="text-link" href={action.href}>
          {tr(locale, action.label)} <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}
