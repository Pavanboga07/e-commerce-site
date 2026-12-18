"use client";

export default function Error({ reset }: { reset: () => void }) {
  return (
    <div className="mx-auto my-12 flex max-w-xl flex-col rounded-2xl border border-stone-200 bg-white p-8 text-center">
      <h2 className="text-xl font-bold text-stone-900">Something went wrong</h2>
      <p className="mt-2 text-sm text-stone-600">
        Please try refreshing the storefront.
      </p>
      <button
        type="button"
        onClick={() => reset()}
        className="mx-auto mt-5 rounded-xl bg-stone-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-700"
      >
        Try Again
      </button>
    </div>
  );
}
