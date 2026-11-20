import type { Locale } from "@/lib/i18n";
import type { MarketListingStatus, Product, ProductMarketListing } from "@/types/catalog";
import { tr } from "@/lib/i18n";

export function getMarketListing(product: Product, marketId: string): ProductMarketListing | undefined {
  return product.marketListings?.find((listing) => listing.marketId === marketId);
}

export function getMarketListingStatus(product: Product, marketId?: string): MarketListingStatus {
  const listings = marketId
    ? [getMarketListing(product, marketId)].filter((listing): listing is ProductMarketListing => Boolean(listing))
    : product.marketListings ?? [];
  return listings.some((listing) => listing.status === "marketed") ? "marketed" : "pending";
}

export function productMatchesMarketListingStatus(product: Product, status: MarketListingStatus, marketId?: string): boolean {
  if (marketId) return getMarketListingStatus(product, marketId) === status && product.markets.includes(marketId);
  return getMarketListingStatus(product) === status;
}

export function marketListingLabel(locale: Locale, status: MarketListingStatus): string {
  return tr(locale, status === "marketed" ? "On market" : "Unconfirmed");
}

export function marketListingNotes(locale: Locale, listing?: ProductMarketListing): string | undefined {
  return listing?.notes[locale];
}

export function countMarketListingStatus(products: Product[], marketId: string, status: MarketListingStatus): number {
  return products.filter((product) => product.markets.includes(marketId) && getMarketListingStatus(product, marketId) === status).length;
}
