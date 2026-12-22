"use client";

import { Breadcrumb } from "@/components/ui/breadcrumb";
import { useLanguage } from "@/components/layout/language-provider";
import { NewsGrid } from "@/components/news/news-grid";
import { homeNews } from "@/data/home-updates";
import { tr } from "@/lib/i18n";

export default function NewsPageClient() {
  const { locale } = useLanguage();

  return (
    <div className="container page-shell news-archive">
      <Breadcrumb items={[{ label: "Updates" }]} />

      <div className="page-heading">
        <h1>{tr(locale, "Product directions")}</h1>
      </div>

      <NewsGrid items={homeNews} locale={locale} />
    </div>
  );
}
