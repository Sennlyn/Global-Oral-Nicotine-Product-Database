import type { Metadata } from "next";
import NewsPageClient from "./news-page-client";

export const metadata: Metadata = {
  title: "Product directions",
  description: "Oral nicotine product evolution, novel substrates, and emerging delivery formats with primary sources.",
};

export default function NewsPage() {
  return <NewsPageClient />;
}
