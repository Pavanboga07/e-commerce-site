import type { MetadataRoute } from "next";
import { CATEGORIES, PRODUCTS } from "lib/mock-store";
import { baseUrl } from "lib/utils";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    { url: `${baseUrl}/` },
    { url: `${baseUrl}/search` },
  ];
  const categoryRoutes = CATEGORIES.filter((c) => c.slug !== "all").map(
    (c) => ({ url: `${baseUrl}/search/${c.slug}` }),
  );
  const productRoutes = PRODUCTS.map((p) => ({
    url: `${baseUrl}/product/${p.handle}`,
  }));

  return [...staticRoutes, ...categoryRoutes, ...productRoutes];
}
