import { CatalogClient } from "components/catalog-client";

export const metadata = {
  title: "Shop All",
  description:
    "Browse minimalist desk accessories, mechanical keypads, MagSafe chargers, and everyday carry packs.",
};

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const params = await searchParams;
  const query = params?.q ?? "";

  return (
    <CatalogClient
      initialCategory="all"
      initialQuery={query}
      heading={query ? `Search results for "${query}"` : "All Essentials"}
      subheading="Filter by category, refine your search, and sort by INR price."
    />
  );
}
