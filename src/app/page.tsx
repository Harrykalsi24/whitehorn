import { Header } from "@/components/sites/mh2/Header";
import { HeroCarousel } from "@/components/sites/mh2/HeroCarousel";
import { TrustBar } from "@/components/sites/mh2/TrustBar";
import { CatalogPreview } from "@/components/sites/mh2/CatalogPreview";
import { CategoryCarousel } from "@/components/sites/mh2/CategoryCarousel";
import { ReviewsSection } from "@/components/sites/mh2/ReviewsSection";
import { NeighborhoodSection } from "@/components/sites/mh2/NeighborhoodSection";
import { HolidayBanner } from "@/components/sites/mh2/HolidayBanner";
import { Footer } from "@/components/sites/mh2/Footer";

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <div className="space-y-6 sm:space-y-10">
          <h1 className="sr-only">
            MH2 Liquor Store | Wine, Spirits &amp; Cold Craft Beer Bottle Shop
            in Calgary NW (3106 4th St NW)
          </h1>
          <HeroCarousel />
          <TrustBar />
          <CatalogPreview />
          <CategoryCarousel />
          <ReviewsSection />
          <NeighborhoodSection />
          <HolidayBanner />
        </div>
      </main>
      <Footer />
    </>
  );
}
