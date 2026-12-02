import { Header } from "@/components/sites/whitehorn/Header";
import { Footer } from "@/components/sites/whitehorn/Footer";
import { HeroSection } from "@/components/sites/whitehorn/HeroSection";
import { CategoryShowcase } from "@/components/sites/whitehorn/CategoryShowcase";
import { FeaturedCatalog } from "@/components/sites/whitehorn/FeaturedCatalog";
import { StoreVisitSection } from "@/components/sites/whitehorn/StoreVisitSection";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-stone-ground text-ink">
      <Header />
      <main className="flex-1">
        <div className="space-y-12 sm:space-y-16">
          <HeroSection />
          <CategoryShowcase />
          <FeaturedCatalog />
          <StoreVisitSection />
        </div>
      </main>
      <Footer />
    </div>
  );
}
