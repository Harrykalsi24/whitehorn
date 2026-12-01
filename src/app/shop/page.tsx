import { Suspense } from "react";
import { Header } from "@/components/sites/mh2/Header";
import { ShopCatalogClient } from "@/components/sites/mh2/ShopCatalogClient";
import { CategoryCarousel } from "@/components/sites/mh2/CategoryCarousel";
import { Footer } from "@/components/sites/mh2/Footer";

export default function ShopPage() {
  return (
    <>
      <Header />
      <main className="flex-1 py-6 sm:py-10 space-y-10">
        <Suspense
          fallback={
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-sm text-cellar-muted">
              Loading cellar catalog...
            </div>
          }
        >
          <ShopCatalogClient />
        </Suspense>
        <CategoryCarousel />
      </main>
      <Footer />
    </>
  );
}
