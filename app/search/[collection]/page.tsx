import { CatalogClient } from "components/catalog-client";
import { CATEGORIES } from "lib/mock-store";

export function generateStaticParams() {
  return CATEGORIES.filter((c) => c.slug !== "all").map((c) => ({
    collection: c.slug,
  }));
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ collection: string }>;
}) {
  const { collection } = await params;
  const category = CATEGORIES.find((c) => c.slug === collection);

  return (
    <CatalogClient
      initialCategory={category ? category.slug : "all"}
      heading={category ? category.name : "All Essentials"}
      subheading={
        category?.description ??
        "Explore every minimalist workspace and everyday carry object."
      }
    />
  );
}
