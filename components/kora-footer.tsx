import Link from "next/link";
import { CATEGORIES } from "lib/mock-store";

export function KoraFooter() {
  return (
    <footer className="border-t border-stone-200 bg-stone-900 text-stone-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4 lg:px-8">
        <div className="md:col-span-2">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-700 text-white">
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
            <span className="text-base font-bold uppercase tracking-[0.16em] text-white">
              Kora Essentials
            </span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-stone-400">
            Minimalist desk architecture and everyday carry engineered with
            recycled aluminum, vegetable-tanned leather, and quiet functional
            clarity.
          </p>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-widest text-stone-400">
            Categories
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {CATEGORIES.map((cat) => (
              <li key={cat.slug}>
                <Link
                  href={cat.slug === "all" ? "/search" : `/search/${cat.slug}`}
                  className="text-stone-300 transition-colors hover:text-orange-400"
                >
                  {cat.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-widest text-stone-400">
            Studio
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-stone-300">
            <li>
              <Link href="/search" className="hover:text-orange-400">
                All Products
              </Link>
            </li>
            <li>
              <Link
                href="/product/monolith-mechanical-keypad"
                className="hover:text-orange-400"
              >
                Featured Keypad
              </Link>
            </li>
            <li className="text-stone-400">Bengaluru · Mumbai · New Delhi</li>
            <li className="text-stone-400">support@koraessentials.in</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-stone-800">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-stone-500 sm:flex-row sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} Kora Essentials. All rights reserved.</p>
          <p>Crafted in small batches · INR (₹) pricing incl. GST</p>
        </div>
      </div>
    </footer>
  );
}
