import type { Metadata } from "next";
import "./globals.css";
import Header from "../src/layout/Header";
import Footer from "../src/layout/footer";
import { Jost, Quicksand } from "next/font/google";
import { CartProvider } from "../src/lib/cart/cart-context";
import { Toaster } from "sonner";
import { Suspense } from "react";

import Analytics from "../src/components/Analytics";
import RouteTracker from "../src/lib/analytics/route-tracker";

const jost = Jost({
  subsets: ["latin"],
  variable: "--font-jost",
});

const quicksand = Quicksand({
  subsets: ["latin"],
  variable: "--font-quicksand",
});

export const metadata: Metadata = {
  title: "Naturaliss",
  description: "Naturaliss — natural supplements & wellness",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${jost.variable} ${quicksand.variable} antialiased`}>
        <CartProvider>
          {/* GA4 */}
          <Analytics />

          {/* Wrap useSearchParams usage in Suspense (Next.js requirement) */}
          <Suspense fallback={null}>
            <RouteTracker />
          </Suspense>

          <Header />
          {children}
          <Footer />

          <Toaster position="top-right" richColors closeButton expand />
        </CartProvider>
      </body>
    </html>
  );
}