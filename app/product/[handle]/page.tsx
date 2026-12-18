import { notFound } from "next/navigation";
import { ProductDetailClient } from "components/product-detail-client";
import {
  PRODUCTS,
  getProductByHandle,
  getRelatedProducts,
} from "lib/mock-store";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ handle: p.handle }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ handle: string }>;
}) {
  const { handle } = await params;
  const product = getProductByHandle(handle);
  if (!product) return { title: "Product Not Found" };
  return {
    title: product.title,
    description: product.subtitle,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ handle: string }>;
}) {
  const { handle } = await params;
  const product = getProductByHandle(handle);

  if (!product) {
    notFound();
  }

  const related = getRelatedProducts(handle, 4);
  return <ProductDetailClient product={product} related={related} />;
}
