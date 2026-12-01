import { Header } from "@/components/sites/mh2/Header";
import { NeighborhoodSection } from "@/components/sites/mh2/NeighborhoodSection";
import { ReviewsSection } from "@/components/sites/mh2/ReviewsSection";
import { Footer } from "@/components/sites/mh2/Footer";

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <NeighborhoodSection />
        <ReviewsSection />
      </main>
      <Footer />
    </>
  );
}
