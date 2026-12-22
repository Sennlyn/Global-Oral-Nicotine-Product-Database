import {
  CLASSIC_BRAND_IDS,
  CURRENT_TOBACCO_ORDER,
  EMERGING_BRAND_IDS,
  NRT_BRAND_IDS,
  ORAL_FIRST_CATEGORY_ORDER,
  PRIORITY_NICOTINE_BRANDS,
} from "@/data/brand-order";
import { categories, resolveCategoryId } from "@/data/categories";
import { countryForBrand, type BrandCountry } from "@/data/countries";
import { formats, resolveFormatId } from "@/data/formats";
import { brands, products } from "@/data/products";
import { groupProductFamilies, type ProductFamily } from "@/lib/product-families";
import { hasVariantImage } from "@/lib/product-image-policy";
import type { Brand, Category, Product, ProductFormat } from "@/types/catalog";

// Unified 4 concrete brand groups (plus "all" in UI) across the entire site:
// 全部分类 / 经典品牌 / 新兴热门 / 医药相关 / 传统口含烟草
export type BrandTierId =
  | "classic"
  | "emerging"
  | "pharma"
  | "traditional-tobacco";

export type BrandSourceBacking = "official" | "retail" | "scientific";

export interface BrandDirectoryEntry {
  brand: Brand;
  tier: BrandTierId;
  products: Product[];
  families: ProductFamily[];
  photoCount: number;
  representativeProduct?: Product;
  country: BrandCountry;
  categories: Category[];
  formats: ProductFormat[];
  strengthRange?: { min: number; max: number };
  sourceBacking: BrandSourceBacking;
  isDiscontinuedOrHistorical: boolean;
}

export const BRAND_TIER_LABELS: Record<BrandTierId, { en: string; zh: string }> = {
  classic: { en: "Classics", zh: "经典品牌" },
  emerging: { en: "Emerging & Popular", zh: "新兴热门" },
  pharma: { en: "Pharmaceutical / NRT", zh: "医药相关" },
  "traditional-tobacco": { en: "Traditional Oral Tobacco", zh: "传统口含烟草" },
};

export const orderedCategories: Category[] = [...categories].sort(
  (a, b) =>
    ORAL_FIRST_CATEGORY_ORDER.indexOf(
      a.id as (typeof ORAL_FIRST_CATEGORY_ORDER)[number],
    ) -
    ORAL_FIRST_CATEGORY_ORDER.indexOf(
      b.id as (typeof ORAL_FIRST_CATEGORY_ORDER)[number],
    ),
);

function pickRepresentativeProduct(brandId: string, records: Product[]): Product | undefined {
  const localPriority: Record<string, string> = {
    zyn: "zyn-us-coolmint-3mg",
    velo: "velo-plus-mint-6-mg",
    "on-plus": "on-plus-mint-6mg",
    nicorette: "nicorette-uk-fresh-mint-gum-2mg-105",
    general: "general-sweden-white-portion",
  };
  const preferredId = localPriority[brandId];
  if (preferredId) {
    const match = records.find((item) => item.id === preferredId && hasVariantImage(item));
    if (match) return match;
  }

  return [...records].sort((a, b) => {
    const photoDelta = Number(hasVariantImage(b)) - Number(hasVariantImage(a));
    if (photoDelta !== 0) return photoDelta;
    const localDelta =
      Number(Boolean(b.productImage && !b.productImage.startsWith("http"))) -
      Number(Boolean(a.productImage && !a.productImage.startsWith("http")));
    if (localDelta !== 0) return localDelta;
    const statusDelta =
      Number(b.status === "active") - Number(a.status === "active");
    if (statusDelta !== 0) return statusDelta;
    return a.productName.localeCompare(b.productName);
  })[0];
}

function classifyBrand(brand: Brand, records: Product[]): {
  tier: BrandTierId;
  isDiscontinuedOrHistorical: boolean;
} {
  const allHistorical =
    records.length > 0 &&
    records.every((item) => item.recordKind === "historical" || item.status === "discontinued");
  const allTobacco =
    records.length > 0 &&
    records.every((item) => resolveCategoryId(item.categoryId) === "oral-smokeless-tobacco");

  if (NRT_BRAND_IDS.has(brand.id)) {
    return { tier: "pharma", isDiscontinuedOrHistorical: allHistorical };
  }

  if (allTobacco) {
    return { tier: "traditional-tobacco", isDiscontinuedOrHistorical: allHistorical };
  }

  if (CLASSIC_BRAND_IDS.has(brand.id)) {
    return { tier: "classic", isDiscontinuedOrHistorical: allHistorical };
  }

  if (EMERGING_BRAND_IDS.has(brand.id)) {
    return { tier: "emerging", isDiscontinuedOrHistorical: allHistorical };
  }

  return {
    tier: allHistorical ? "traditional-tobacco" : "emerging",
    isDiscontinuedOrHistorical: allHistorical,
  };
}

function detectSourceBacking(brand: Brand, records: Product[]): BrandSourceBacking {
  const allSources = [...brand.sources, ...records.flatMap((item) => item.sources)];
  if (
    allSources.some((source) =>
      ["official-brand", "manufacturer", "regulator", "government"].includes(source.sourceType),
    )
  ) {
    return "official";
  }
  if (allSources.some((source) => source.sourceType === "retail-reference")) {
    return "retail";
  }
  return "scientific";
}

function computeStrengthRange(records: Product[]): { min: number; max: number } | undefined {
  const values = records
    .map((item) => item.nicotine?.nicotinePerUnit ?? item.nicotine?.nicotineStrengthMg)
    .filter((value): value is number => typeof value === "number" && Number.isFinite(value));
  if (!values.length) return undefined;
  return { min: Math.min(...values), max: Math.max(...values) };
}

function tierRank(entry: BrandDirectoryEntry): number {
  const priorityIdx = PRIORITY_NICOTINE_BRANDS.indexOf(
    entry.brand.id as (typeof PRIORITY_NICOTINE_BRANDS)[number],
  );
  const subRank = priorityIdx === -1 ? 99 : priorityIdx;

  switch (entry.tier) {
    case "classic":
      return subRank;
    case "emerging":
      return 200 + (entry.isDiscontinuedOrHistorical ? 50 : 0) + subRank;
    case "pharma": {
      const order = ["nicorette", "nicotinell", "niquitin", "nicostop", "nicorak"];
      const idx = order.indexOf(entry.brand.id);
      return 400 + (idx === -1 ? 50 : idx);
    }
    case "traditional-tobacco": {
      const idx = (CURRENT_TOBACCO_ORDER as readonly string[]).indexOf(entry.brand.id);
      return 500 + (entry.isDiscontinuedOrHistorical ? 50 : 0) + (idx === -1 ? 40 : idx);
    }
  }
}

export const brandDirectoryEntries: BrandDirectoryEntry[] = brands
  .map((brand) => {
    const brandProducts = products.filter((item) => item.brandId === brand.id);
    const families = groupProductFamilies(brandProducts);
    const { tier, isDiscontinuedOrHistorical } = classifyBrand(brand, brandProducts);
    const categoryIds = [...new Set(brandProducts.map((item) => resolveCategoryId(item.categoryId)))];
    const formatIds = [...new Set(brandProducts.map((item) => resolveFormatId(item.formatId)))];
    return {
      brand,
      tier,
      products: brandProducts,
      families,
      photoCount: brandProducts.filter(hasVariantImage).length,
      representativeProduct: pickRepresentativeProduct(brand.id, brandProducts),
      country: countryForBrand(brand),
      categories: orderedCategories.filter((category) => categoryIds.includes(category.id)),
      formats: formats.filter((format) => formatIds.includes(format.id)),
      strengthRange: computeStrengthRange(brandProducts),
      sourceBacking: detectSourceBacking(brand, brandProducts),
      isDiscontinuedOrHistorical,
    };
  })
  .sort(
    (a, b) =>
      tierRank(a) - tierRank(b) ||
      a.brand.name.localeCompare(b.brand.name),
  );

const entryMap = new Map(brandDirectoryEntries.map((entry) => [entry.brand.id, entry]));

export function getBrandDirectoryEntry(brandId: string): BrandDirectoryEntry | undefined {
  return entryMap.get(brandId);
}

export const classicBrands = brandDirectoryEntries.filter((entry) => entry.tier === "classic");
export const emergingBrands = brandDirectoryEntries.filter((entry) => entry.tier === "emerging");
export const pharmaBrands = brandDirectoryEntries.filter((entry) => entry.tier === "pharma");
export const traditionalTobaccoBrands = brandDirectoryEntries.filter(
  (entry) => entry.tier === "traditional-tobacco",
);

// Compatibility aliases kept minimal for existing callers
export const consumerOralNicotineBrands = brandDirectoryEntries.filter(
  (entry) => entry.tier === "classic" || entry.tier === "emerging",
);
export const nrtOralBrands = pharmaBrands;
export const currentOralNicotineBrands = brandDirectoryEntries.filter(
  (entry) => (entry.tier === "classic" || entry.tier === "emerging" || entry.tier === "pharma") && !entry.isDiscontinuedOrHistorical,
);
export const currentTobaccoBrands = traditionalTobaccoBrands.filter(
  (entry) => !entry.isDiscontinuedOrHistorical,
);
export const historicalArchiveBrands = brandDirectoryEntries.filter(
  (entry) => entry.isDiscontinuedOrHistorical,
);

export const brandPriorityRank = new Map(
  brandDirectoryEntries.map((entry, idx) => [entry.brand.id, idx]),
);
