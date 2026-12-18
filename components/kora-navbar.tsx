"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Bars3Icon,
  MagnifyingGlassIcon,
  ShoppingBagIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { useCart } from "components/cart/cart-context";
import { CATEGORIES } from "lib/mock-store";

export function KoraNavbar() {
  const { totalQuantity, openCart } = useCart();
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    const q = search.trim();
    router.push(q ? `/search?q=${encodeURIComponent(q)}` : "/search");
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200 bg-stone-100/95 backdrop-blur">
      <div className="bg-stone-900 px-4 py-1.5 text-center text-[11px] font-medium tracking-wide text-stone-200">
        Free express shipping on orders over{" "}
        <span className="font-semibold text-orange-400">₹4,999</span> · 2-year
        craftsmanship warranty
      </div>

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileOpen((p) => !p)}
            aria-label="Toggle menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-stone-300 text-stone-700 lg:hidden"
          >
            {mobileOpen ? (
              <XMarkIcon className="h-5 w-5" />
            ) : (
              <Bars3Icon className="h-5 w-5" />
            )}
          </button>

          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-stone-900 text-orange-500">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <rect x="4" y="4" width="6" height="16" rx="1.5" fill="currentColor" />
                <path
                  d="M12 12L19 4M12 12L19 20"
                  stroke="currentColor"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span className="text-base font-bold uppercase tracking-[0.14em] text-stone-900">
              Kora
            </span>
          </Link>
        </div>

        <nav className="hidden items-center gap-6 lg:flex">
          {CATEGORIES.slice(0, 4).map((cat) => (
            <Link
              key={cat.slug}
              href={cat.slug === "all" ? "/search" : `/search/${cat.slug}`}
              className="text-sm font-medium text-stone-600 transition-colors hover:text-orange-700"
            >
              {cat.slug === "all" ? "Shop All" : cat.name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <form onSubmit={handleSearch} className="relative hidden md:block">
            <MagnifyingGlassIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search essentials..."
              className="w-48 rounded-xl border border-stone-300 bg-white py-2 pl-9 pr-3 text-sm text-stone-900 placeholder:text-stone-400 lg:w-60"
            />
          </form>

          <button
            type="button"
            onClick={openCart}
            aria-label={`Open shopping bag with ${totalQuantity} items`}
            className="relative inline-flex h-10 items-center gap-2 rounded-xl border border-stone-300 bg-white px-3.5 text-sm font-semibold text-stone-900 transition-colors hover:border-orange-700 hover:text-orange-700"
          >
            <ShoppingBagIcon className="h-4 w-4" />
            <span className="hidden sm:inline">Bag</span>
            <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-orange-700 px-1 text-[11px] font-bold text-white">
              {totalQuantity}
            </span>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-stone-200 bg-white px-4 py-4 lg:hidden">
          <form onSubmit={handleSearch} className="relative mb-3">
            <MagnifyingGlassIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search desk mats, chargers..."
              className="w-full rounded-xl border border-stone-300 bg-stone-50 py-2.5 pl-9 pr-3 text-sm text-stone-900"
            />
          </form>
          <div className="flex flex-col gap-1">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={cat.slug === "all" ? "/search" : `/search/${cat.slug}`}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-stone-700 hover:bg-stone-100 hover:text-orange-700"
              >
                {cat.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
