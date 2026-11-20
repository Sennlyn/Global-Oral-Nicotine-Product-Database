import {
  CURRENT_TOBACCO_ORDER,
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

export type BrandTierId =
  | "oral-nicotine"
  | "oral-nrt"
  | "oral-tobacco"
  | "historical-archive";

export type BrandSubGroupId =
  | "consumer-nicotine"
  | "nrt-medicine"
  | "current-tobacco"
  | "historical-nicotine"
  | "historical-tobacco"
  | "surveillance-archive";

export type BrandSourceBacking = "official" | "retail" | "scientific";

export interface BrandDirectoryEntry {
  brand: Brand;
  tier: BrandTierId;
  subGroup: BrandSubGroupId;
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
    huabao: "huabao-incootine-aero-pouch",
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
  subGroup: BrandSubGroupId;
  isDiscontinuedOrHistorical: boolean;
} {
  const allHistorical =
    records.length > 0 &&
    records.every((item) => item.recordKind === "historical" || item.status === "discontinued");
  const allTobacco =
    records.length > 0 &&
    records.every((item) => resolveCategoryId(item.categoryId) === "oral-smokeless-tobacco");

  if (allHistorical) {
    if (!allTobacco) {
      return {
        tier: "historical-archive",
        subGroup: "historical-nicotine",
        isDiscontinuedOrHistorical: true,
      };
    }
    const isMumbaiArchive = records.every((item) =>
      item.sources.some((s) => s.id === "india-mumbai-surveillance-2024"),
    );
    return {
      tier: "historical-archive",
      subGroup: isMumbaiArchive ? "surveillance-archive" : "historical-tobacco",
      isDiscontinuedOrHistorical: true,
    };
  }

  if (allTobacco) {
    return {
      tier: "oral-tobacco",
      subGroup: "current-tobacco",
      isDiscontinuedOrHistorical: false,
    };
  }

  if (NRT_BRAND_IDS.has(brand.id)) {
    return {
      tier: "oral-nrt",
      subGroup: "nrt-medicine",
      isDiscontinuedOrHistorical: false,
    };
  }

  return {
    tier: "oral-nicotine",
    subGroup: "consumer-nicotine",
    isDiscontinuedOrHistorical: false,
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
  switch (entry.tier) {
    case "oral-nicotine": {
      const idx = PRIORITY_NICOTINE_BRANDS.indexOf(
        entry.brand.id as (typeof PRIORITY_NICOTINE_BRANDS)[number],
      );
      return idx === -1 ? 100 : idx;
    }
    case "oral-nrt":
      return 200 + (entry.brand.id === "nicorette" ? 0 : 1);
    case "oral-tobacco": {
      const idx = (CURRENT_TOBACCO_ORDER as readonly string[]).indexOf(entry.brand.id);
      return 300 + (idx === -1 ? 50 : idx);
    }
    case "historical-archive": {
      const subOffset =
        entry.subGroup === "historical-nicotine"
          ? 400
          : entry.subGroup === "historical-tobacco"
            ? 500
            : 600;
      return subOffset;
    }
  }
}

export const brandDirectoryEntries: BrandDirectoryEntry[] = brands
  .map((brand) => {
    const brandProducts = products.filter((item) => item.brandId === brand.id);
    const families = groupProductFamilies(brandProducts);
    const { tier, subGroup, isDiscontinuedOrHistorical } = classifyBrand(brand, brandProducts);
    const categoryIds = [...new Set(brandProducts.map((item) => resolveCategoryId(item.categoryId)))];
    const formatIds = [...new Set(brandProducts.map((item) => resolveFormatId(item.formatId)))];
    return {
      brand,
      tier,
      subGroup,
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

export const consumerOralNicotineBrands = brandDirectoryEntries.filter(
  (entry) => entry.tier === "oral-nicotine",
);

export const nrtOralBrands = brandDirectoryEntries.filter(
  (entry) => entry.tier === "oral-nrt",
);

export const currentOralNicotineBrands = brandDirectoryEntries.filter(
  (entry) => entry.tier === "oral-nicotine" || entry.tier === "oral-nrt",
);

export const currentTobaccoBrands = brandDirectoryEntries.filter(
  (entry) => entry.tier === "oral-tobacco",
);

export const historicalArchiveBrands = brandDirectoryEntries.filter(
  (entry) => entry.tier === "historical-archive",
);

export const brandPriorityRank = new Map(
  brandDirectoryEntries.map((entry, idx) => [entry.brand.id, idx]),
);
