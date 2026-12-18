import type { Metadata } from "next";
import type { ReactNode } from "react";
import { GeistSans } from "geist/font/sans";
import { Toaster } from "sonner";
import { CartProvider } from "components/cart/cart-context";
import { CartDrawer } from "components/cart/cart-drawer";
import { KoraFooter } from "components/kora-footer";
import { KoraNavbar } from "components/kora-navbar";
import { baseUrl } from "lib/utils";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "Kora Essentials | Minimalist Everyday Carry & Desk Accessories",
    template: "%s | Kora Essentials",
  },
  description:
    "Thoughtfully engineered mechanical keypads, full-grain desk mats, magnetic charging docks, and minimalist carry bags designed for calm workspaces.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={GeistSans.variable}>
      <body className="flex min-h-screen flex-col bg-stone-100 font-sans text-stone-900 antialiased selection:bg-orange-200 selection:text-stone-900">
        <CartProvider>
          <KoraNavbar />
          <main className="flex-1">{children}</main>
          <KoraFooter />
          <CartDrawer />
          <Toaster position="bottom-left" richColors />
        </CartProvider>
      </body>
    </html>
  );
}
