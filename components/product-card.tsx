"use client";

import Link from "next/link";
import { PlusIcon, StarIcon } from "@heroicons/react/24/solid";
import { useCart } from "components/cart/cart-context";
import type { Product } from "lib/mock-store";
import { formatInr } from "lib/utils";

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const defaultVariant = product.variants[0];

  const handleQuickAdd = () => {
    if (!defaultVariant) return;
    addItem({
      variantId: defaultVariant.id,
      productId: product.id,
      handle: product.handle,
      title: product.title,
      image: product.image,
      color: defaultVariant.color,
      colorHex: defaultVariant.colorHex,
      size: defaultVariant.size,
      priceInr: defaultVariant.priceInr,
    });
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white transition-all hover:border-stone-300 hover:shadow-md">
      <Link
        href={`/product/${product.handle}`}
        className="relative block aspect-square overflow-hidden bg-stone-200/70"
      >
        <img
          src={product.image}
          alt={product.title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex items-center gap-1.5">
          {product.isNew && (
            <span className="rounded-full bg-orange-700 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
              New
            </span>
          )}
          {product.compareAtPriceInr && (
            <span className="rounded-full bg-stone-900 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-stone-100">
              Save {formatInr(product.compareAtPriceInr - product.priceInr)}
            </span>
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-stone-500">
          <span className="uppercase tracking-wider">{product.category}</span>
          <span className="inline-flex items-center gap-0.5 text-stone-700">
            <StarIcon className="h-3 w-3 text-orange-600" />
            {product.rating.toFixed(1)}
          </span>
        </div>

        <Link
          href={`/product/${product.handle}`}
          className="mt-1.5 text-base font-bold leading-snug text-stone-900 transition-colors hover:text-orange-700"
        >
          {product.title}
        </Link>
        <p className="mt-1 line-clamp-2 text-xs text-stone-500">
          {product.subtitle}
        </p>

        <div className="mt-3 flex items-center gap-1.5">
          {product.colors.map((c) => (
            <span
              key={c.name}
              title={c.name}
              className="h-3.5 w-3.5 rounded-full border border-stone-300"
              style={{ backgroundColor: c.hex }}
            />
          ))}
        </div>

        <div className="mt-auto flex items-center justify-between gap-2 border-t border-stone-100 pt-3.5">
          <div>
            <p className="text-base font-bold text-stone-900">
              {formatInr(product.priceInr)}
            </p>
            {product.compareAtPriceInr && (
              <p className="text-xs text-stone-400 line-through">
                {formatInr(product.compareAtPriceInr)}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={handleQuickAdd}
            className="inline-flex items-center gap-1 rounded-xl bg-stone-900 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-orange-700"
          >
            <PlusIcon className="h-3.5 w-3.5" />
            Add
          </button>
        </div>
      </div>
    </article>
  );
}
