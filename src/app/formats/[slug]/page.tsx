import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { formats, getFormat } from "@/data/formats";
import { getLocale } from "@/lib/server-locale";
import { tr } from "@/lib/i18n";
import { FormatDetailClient } from "./format-detail-client";

export function generateStaticParams() {
  return formats.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const [{ slug }, locale] = await Promise.all([params, getLocale()]);
  return { title: getFormat(slug)?.name[locale] ?? tr(locale, "Format") };
}

export default async function FormatDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const format = getFormat(slug);
  if (!format) notFound();
  return <FormatDetailClient format={format} />;
}
