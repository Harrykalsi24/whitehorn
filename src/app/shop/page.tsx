import React, { Suspense } from "react";
import type { Metadata } from "next";
import { Header } from "@/components/sites/whitehorn/Header";
import { Footer } from "@/components/sites/whitehorn/Footer";
import { ShopCatalogClient } from "@/components/sites/whitehorn/ShopCatalogClient";
import { STORE_INFO } from "@/components/sites/whitehorn/data";

export const metadata: Metadata = {
  title: "Catalogue",
  description: `Browse champagne, vodka, wine, beer, and mixers at ${STORE_INFO.name} (${STORE_INFO.fullAddress}). Open ${STORE_INFO.hours}.`,
};

export default function ShopPage() {
  return (
    <div className="min-h-screen flex flex-col bg-stone-ground text-ink">
      <Header />
      <main className="flex-1">
        <section className="border-b border-hairline bg-juniper-950 text-white py-10 sm:py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h1 className="disp text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white">
              Whitehorn&apos;s Bottle Catalogue
            </h1>
            <p className="mt-2.5 text-base text-juniper-100 max-w-2xl">
              Search by bottle, aisle, origin, or price. Call {STORE_INFO.phoneDisplay} to check live
              shelf availability or ask us to hold a bottle at 4525 52 Street NE.
            </p>
          </div>
        </section>

        <Suspense
          fallback={
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 text-sm text-ink-muted">
              Loading catalogue…
            </div>
          }
        >
          <ShopCatalogClient />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
