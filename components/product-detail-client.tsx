"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  CheckCircleIcon,
  ShieldCheckIcon,
  ShoppingBagIcon,
  TruckIcon,
} from "@heroicons/react/24/outline";
import { StarIcon } from "@heroicons/react/24/solid";
import { useCart } from "components/cart/cart-context";
import { ProductCard } from "components/product-card";
import type { Product } from "lib/mock-store";
import { formatInr } from "lib/utils";

interface ProductDetailClientProps {
  product: Product;
  related: Product[];
}

export function ProductDetailClient({
  product,
  related,
}: ProductDetailClientProps) {
  const { addItem } = useCart();
  const [selectedColor, setSelectedColor] = useState(
    product.colors[0]?.name ?? "",
  );
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] ?? "");

  const activeVariant = useMemo(() => {
    return (
      product.variants.find(
        (v) => v.color === selectedColor && v.size === selectedSize,
      ) ?? product.variants[0]
    );
  }, [product.variants, selectedColor, selectedSize]);

  const activeColorObj = product.colors.find((c) => c.name === selectedColor);

  const handleAddToCart = () => {
    if (!activeVariant) return;
    addItem({
      variantId: activeVariant.id,
      productId: product.id,
      handle: product.handle,
      title: product.title,
      image: product.image,
      color: activeVariant.color,
      colorHex: activeVariant.colorHex,
      size: activeVariant.size,
      priceInr: activeVariant.priceInr,
    });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <nav className="mb-6 flex flex-wrap items-center gap-2 text-xs font-medium text-stone-500">
        <Link href="/" className="hover:text-orange-700">
          Home
        </Link>
        <span>/</span>
        <Link
          href={`/search/${product.categorySlug}`}
          className="hover:text-orange-700"
        >
          {product.category}
        </Link>
        <span>/</span>
        <span className="text-stone-900">{product.title}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="relative overflow-hidden rounded-3xl border border-stone-200 bg-stone-200/70">
            <img
              src={product.image}
              alt={`${product.title} in ${selectedColor}`}
              className="aspect-square w-full object-cover"
            />
            {activeColorObj && (
              <div className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-stone-800 shadow-sm">
                <span
                  className="h-3.5 w-3.5 rounded-full border border-stone-300"
                  style={{ backgroundColor: activeColorObj.hex }}
                />
                {activeColorObj.name}
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-5">
          <span className="inline-block rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-800 ring-1 ring-inset ring-orange-700/20">
            {product.category}
          </span>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-stone-900">
            {product.title}
          </h1>
          <p className="mt-1.5 text-sm text-stone-500">{product.subtitle}</p>

          <div className="mt-4 flex items-center gap-3">
            <p className="text-2xl font-bold text-stone-900">
              {formatInr(activeVariant?.priceInr ?? product.priceInr)}
            </p>
            {product.compareAtPriceInr && (
              <p className="text-base text-stone-400 line-through">
                {formatInr(product.compareAtPriceInr)}
              </p>
            )}
            <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-stone-700 ring-1 ring-stone-200">
              <StarIcon className="h-3.5 w-3.5 text-orange-600" />
              {product.rating.toFixed(1)} ({product.reviewCount})
            </span>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-stone-600">
            {product.description}
          </p>

          {/* Color Picker */}
          <div className="mt-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-stone-600">
              Finish:{" "}
              <span className="font-bold text-stone-900">{selectedColor}</span>
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2.5">
              {product.colors.map((c) => {
                const active = c.name === selectedColor;
                return (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setSelectedColor(c.name)}
                    className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                      active
                        ? "border-orange-700 bg-orange-50 text-orange-900"
                        : "border-stone-300 bg-white text-stone-700 hover:border-stone-400"
                    }`}
                  >
                    <span
                      className="h-4 w-4 rounded-full border border-stone-300"
                      style={{ backgroundColor: c.hex }}
                    />
                    {c.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Size / Option Picker */}
          <div className="mt-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-stone-600">
              Configuration:{" "}
              <span className="font-bold text-stone-900">{selectedSize}</span>
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2.5">
              {product.sizes.map((s) => {
                const active = s === selectedSize;
                return (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSelectedSize(s)}
                    className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
                      active
                        ? "border-stone-900 bg-stone-900 text-white"
                        : "border-stone-300 bg-white text-stone-700 hover:border-stone-500"
                    }`}
                  >
                    {s}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={handleAddToCart}
            className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-orange-700 px-6 py-4 text-sm font-bold text-white shadow-sm transition-colors hover:bg-orange-800"
          >
            <ShoppingBagIcon className="h-5 w-5" />
            Add to Bag —{" "}
            {formatInr(activeVariant?.priceInr ?? product.priceInr)}
          </button>

          <p className="mt-2.5 flex items-center justify-center gap-1.5 text-xs text-stone-500">
            <CheckCircleIcon className="h-4 w-4 text-orange-700" />
            In stock · Ships within 24 hours · SKU: {activeVariant?.sku}
          </p>

          <div className="mt-6 grid grid-cols-2 gap-3 border-y border-stone-200 py-4 text-xs text-stone-600">
            <div className="flex items-center gap-2">
              <TruckIcon className="h-4 w-4 text-orange-700" />
              Free shipping over ₹4,999
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheckIcon className="h-4 w-4 text-orange-700" />
              2-year studio warranty
            </div>
          </div>

          <div className="mt-6">
            <h2 className="text-xs font-bold uppercase tracking-widest text-stone-500">
              Specifications
            </h2>
            <dl className="mt-3 divide-y divide-stone-200 rounded-2xl border border-stone-200 bg-white px-4">
              {product.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex justify-between gap-4 py-3 text-sm"
                >
                  <dt className="text-stone-500">{spec.label}</dt>
                  <dd className="text-right font-medium text-stone-900">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <section className="mt-20 border-t border-stone-200 pt-14">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-2xl font-bold tracking-tight text-stone-900">
            Pairs Well With
          </h2>
          <Link
            href="/search"
            className="text-sm font-semibold text-orange-700 hover:text-orange-800"
          >
            View all →
          </Link>
        </div>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
