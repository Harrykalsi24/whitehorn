import { Suspense } from "react";
import type { Metadata } from "next";
import { Header } from "@/components/sites/whitehorn/Header";
import { Footer } from "@/components/sites/whitehorn/Footer";
import { ShopCatalogClient } from "@/components/sites/whitehorn/ShopCatalogClient";
import { STORE_INFO } from "@/components/sites/whitehorn/data";

export const metadata: Metadata = {
  title: `Shop Bottles & Spirits | ${STORE_INFO.name}`,
  description: `Browse featured wines, Champagne, spirits, beer, and mixers at ${STORE_INFO.name} (${STORE_INFO.fullAddress}). Open ${STORE_INFO.hours}. Call ${STORE_INFO.phoneDisplay} for in-store holds.`,
};

export default function ShopPage() {
  return (
    <>
      <Header />
      <main className="flex-1 py-8 sm:py-12">
        <Suspense
          fallback={
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-sm text-umber">
              Loading bottle catalog...
            </div>
          }
        >
          <ShopCatalogClient />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
