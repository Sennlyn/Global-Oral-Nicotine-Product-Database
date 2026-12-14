"use client";

import { Breadcrumb } from "@/components/ui/breadcrumb";
import { useLanguage } from "@/components/layout/language-provider";
import { NewsGrid } from "@/components/news/news-grid";
import { homeNews, HOME_UPDATES_CHECKED } from "@/data/home-updates";
import { tr } from "@/lib/i18n";

export default function NewsPageClient() {
  const { locale } = useLanguage();

  return (
    <div className="container page-shell news-archive">
      <Breadcrumb items={[{ label: "Updates" }]} />

      <div className="page-heading">
        <h1>{tr(locale, "Product & regulatory updates")}</h1>
        <p>
          {tr(
            locale,
            "Official announcements and regulatory decisions with links to primary sources.",
          )}
        </p>
      </div>

      <div className="news-archive-meta">
        <span>
          {homeNews.length} {tr(locale, "updates")} · {tr(locale, "Sources checked")}{" "}
          <time dateTime={HOME_UPDATES_CHECKED}>
            {locale === "zh" ? "2026 年 12 月 14 日" : "14 December 2026"}
          </time>
        </span>
      </div>

      <NewsGrid items={homeNews} locale={locale} />
    </div>
  );
}
