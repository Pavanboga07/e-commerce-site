"use client";

import { useMemo, useState } from "react";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { ProductCard } from "components/product-card";
import { sorting } from "lib/constants";
import { CATEGORIES, filterAndSortProducts } from "lib/mock-store";

interface CatalogClientProps {
  initialCategory?: string;
  initialQuery?: string;
  heading?: string;
  subheading?: string;
}

export function CatalogClient({
  initialCategory = "all",
  initialQuery = "",
  heading = "Desk & Carry Collection",
  subheading = "Objects designed to bring calm clarity to every workspace and commute.",
}: CatalogClientProps) {
  const [category, setCategory] = useState(initialCategory);
  const [query, setQuery] = useState(initialQuery);
  const [sort, setSort] = useState("featured");

  const products = useMemo(
    () => filterAndSortProducts({ category, query, sort }),
    [category, query, sort],
  );

  return (
    <section id="catalog" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 border-b border-stone-200 pb-6 md:flex-row md:items-end">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
            {heading}
          </h2>
          <p className="mt-1.5 text-sm text-stone-600">{subheading}</p>
        </div>
        <p className="text-xs font-semibold uppercase tracking-widest text-stone-500">
          {products.length} {products.length === 1 ? "Product" : "Products"}
        </p>
      </div>

      {/* Filters & Search Toolbar */}
      <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = category === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setCategory(cat.slug)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                  active
                    ? "bg-stone-900 text-white"
                    : "border border-stone-300 bg-white text-stone-700 hover:border-orange-700 hover:text-orange-700"
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <div className="relative">
            <MagnifyingGlassIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter products..."
              className="w-full rounded-xl border border-stone-300 bg-white py-2 pl-9 pr-3 text-sm text-stone-900 sm:w-52"
            />
          </div>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            aria-label="Sort products"
            className="rounded-xl border border-stone-300 bg-white px-3.5 py-2 text-sm font-medium text-stone-800"
          >
            {sorting.map((option) => (
              <option key={option.slug} value={option.slug}>
                {option.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      {products.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-stone-300 bg-white p-14 text-center">
          <p className="text-base font-semibold text-stone-900">
            No matching essentials found
          </p>
          <p className="mt-1 text-sm text-stone-500">
            Try clearing your search or selecting another category.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory("all");
              setQuery("");
            }}
            className="mt-4 rounded-xl bg-stone-900 px-4 py-2 text-xs font-semibold text-white hover:bg-orange-700"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
