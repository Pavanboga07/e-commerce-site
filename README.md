# Kora Essentials

Minimalist everyday carry & desk accessories storefront built with Next.js, TypeScript, and Tailwind CSS.

## Features

- Warm charcoal (`#1C1917`), `stone-100`, and burnt-orange (`#C2410C`) design system
- Local catalog in `lib/mock-store.ts` with 8 desk/tech/carry products, color & size variants, and INR (`₹`) pricing
- Live category filtering, search, and price/featured sorting
- Product detail pages with variant selection, specs, and related items
- Slide-out shopping bag persisted in `localStorage` with free-shipping progress bar, quantity controls, and subtotal calculation
- Mock express checkout flow with order confirmation modal (`KORA-XXXXX`)

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm start
```

No external store backend or environment variables are required.
