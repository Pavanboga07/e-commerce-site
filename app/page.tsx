import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { CatalogClient } from "components/catalog-client";
import { PRODUCTS } from "lib/mock-store";
import { formatInr } from "lib/utils";

export default function HomePage() {
  const heroPrimary = PRODUCTS[0]!;
  const heroTopRight = PRODUCTS[2]!;
  const heroBottomRight = PRODUCTS[3]!;

  return (
    <>
      {/* Editorial Hero Grid */}
      <section className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        <div className="grid gap-4 lg:grid-cols-12">
          {/* Primary Feature Card */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl bg-stone-900 p-7 text-stone-100 sm:p-10 lg:col-span-7">
            <div className="max-w-lg">
              <span className="inline-flex items-center rounded-full bg-orange-700/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-orange-400 ring-1 ring-inset ring-orange-500/30">
                Autumn Studio Drop
              </span>
              <h1 className="mt-5 text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl">
                Quiet tools for{" "}
                <span className="text-orange-500">focused</span> daily work.
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-stone-300 sm:text-base">
                Minimalist everyday carry and machined desk hardware crafted in
                warm charcoal, brushed stone, and anodized burnt orange.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#catalog"
                  className="inline-flex items-center gap-2 rounded-xl bg-orange-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-orange-600"
                >
                  Shop Collection
                  <ArrowRightIcon className="h-4 w-4" />
                </a>
                <Link
                  href={`/product/${heroPrimary.handle}`}
                  className="inline-flex items-center rounded-xl border border-stone-700 bg-stone-800 px-5 py-3 text-sm font-semibold text-stone-100 transition-colors hover:border-stone-500"
                >
                  Explore Monolith 65
                </Link>
              </div>
            </div>

            <div className="mt-8 flex items-center justify-between gap-4 border-t border-stone-800 pt-5 text-xs text-stone-400">
              <span>8 studio essentials · INR (₹) pricing</span>
              <span className="font-semibold text-stone-200">
                {heroPrimary.title} — {formatInr(heroPrimary.priceInr)}
              </span>
            </div>
          </div>

          {/* Right Split Bento */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {[heroTopRight, heroBottomRight].map((item) => (
              <Link
                key={item.id}
                href={`/product/${item.handle}`}
                className="group relative flex items-center gap-4 overflow-hidden rounded-3xl border border-stone-200 bg-white p-4 transition-all hover:border-orange-700/40 hover:shadow-md"
              >
                <div className="h-28 w-28 shrink-0 overflow-hidden rounded-2xl bg-stone-200/70 sm:h-32 sm:w-32">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-orange-700">
                    {item.category}
                  </p>
                  <h2 className="mt-1 text-lg font-bold leading-snug text-stone-900">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-xs text-stone-500 line-clamp-2">
                    {item.subtitle}
                  </p>
                  <p className="mt-2.5 text-sm font-bold text-stone-900">
                    {formatInr(item.priceInr)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Main Interactive Catalog */}
      <CatalogClient />

      {/* Craftsmanship Strip */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 rounded-3xl border border-stone-200 bg-white p-7 sm:grid-cols-3 sm:p-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-orange-700">
              01 · Materials
            </p>
            <h3 className="mt-2 text-lg font-bold text-stone-900">
              Recycled &amp; Tactile
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-stone-600">
              6063 recycled aluminum, oiled walnut, ballistic nylon, and
              full-grain leather chosen to age gracefully.
            </p>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-orange-700">
              02 · Shipping
            </p>
            <h3 className="mt-2 text-lg font-bold text-stone-900">
              Dispatched in 24 Hours
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-stone-600">
              Free express delivery across India on orders above ₹4,999 with
              plastic-free studio packaging.
            </p>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-orange-700">
              03 · Guarantee
            </p>
            <h3 className="mt-2 text-lg font-bold text-stone-900">
              2-Year Studio Warranty
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-stone-600">
              Every keypad, charger, lamp, and carry piece is backed by direct
              replacement support from Bengaluru.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
