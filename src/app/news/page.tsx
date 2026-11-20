import type { Metadata } from "next";
import NewsPageClient from "./news-page-client";

export const metadata: Metadata = {
  title: "Product & regulatory updates",
  description: "Official oral nicotine product announcements and regulatory decisions with primary sources.",
};

export default function NewsPage() {
  return <NewsPageClient />;
}
