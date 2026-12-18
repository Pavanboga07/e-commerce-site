export type SortFilterItem = {
  title: string;
  slug: string;
};

export const sorting: SortFilterItem[] = [
  { title: "Featured", slug: "featured" },
  { title: "Price: Low to high", slug: "price-asc" },
  { title: "Price: High to low", slug: "price-desc" },
  { title: "Newest", slug: "newest" },
];

export const FREE_SHIPPING_THRESHOLD = 4999;
export const STANDARD_SHIPPING_FEE = 199;
export const SITE_NAME = "Kora Essentials";
