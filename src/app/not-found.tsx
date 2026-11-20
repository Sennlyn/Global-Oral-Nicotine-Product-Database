"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { tr } from "@/lib/i18n";
import { useLanguage } from "@/components/layout/language-provider";

export default function NotFound() {
  const { locale } = useLanguage();
  return (
    <div className="container not-found">
      <span className="not-found-code">404</span>
      <h1>{tr(locale, "Page not found")}</h1>
      <p>{tr(locale, "No record exists at this address.")}</p>
      <Link className="button button-primary" href="/">
        {tr(locale, "Back to home")} <ArrowRight size={15} aria-hidden="true" />
      </Link>
    </div>
  );
}
