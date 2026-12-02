import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Clock, ExternalLink, MapPin, Phone, ShieldCheck } from "lucide-react";
import { Header } from "@/components/sites/whitehorn/Header";
import { Footer } from "@/components/sites/whitehorn/Footer";
import { BROWSE_CATEGORIES, STORE_INFO } from "@/components/sites/whitehorn/data";

export const metadata: Metadata = {
  title: "About",
  description: `Learn about ${STORE_INFO.name} at ${STORE_INFO.fullAddress}. Serving Whitehorn, Temple, and Calgary NE from 10:00 AM to 2:00 AM daily.`,
};

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-stone-ground text-ink">
      <Header />
      <main className="flex-1">
        {/* Hero Header */}
        <section className="border-b border-hairline bg-juniper-950 text-white py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-5">
            <h1 className="disp text-4xl sm:text-5xl font-extrabold text-white max-w-3xl leading-[1.08]">
              An Independent Bottle Shop Built for Whitehorn &amp; Northeast Calgary.
            </h1>
            <p className="text-base sm:text-lg text-juniper-100 max-w-2xl leading-relaxed">
              Located at {STORE_INFO.fullAddress}, Whitehorn&apos;s Liquor Store brings together grower
              champagnes, everyday spirits, wine, cold beer, and mixers with late-night hours until
              2:00 AM daily.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 rounded-md bg-amber-700 hover:bg-amber-600 text-white px-5 py-3 text-sm font-semibold transition-colors"
              >
                <span>Browse Catalogue</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={STORE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-juniper-900 hover:bg-juniper-800 text-white px-5 py-3 text-sm font-semibold transition-colors"
              >
                <MapPin className="h-4 w-4 text-amber-400" />
                <span>Directions</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </section>

        {/* Store Pillars */}
        <section className="border-b border-hairline bg-white py-14 sm:py-18">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="disp text-2xl sm:text-3xl font-bold text-ink mb-8">
              How We Serve 52 Street NE
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="rounded-md border border-hairline bg-stone-ground p-6 space-y-2.5">
                <Clock className="h-5 w-5 text-amber-700" />
                <h3 className="disp text-lg font-bold text-ink">Late-Night Convenience</h3>
                <p className="text-sm text-ink-muted leading-relaxed">
                  Open {STORE_INFO.hours} so Whitehorn, Temple, and Rundle neighbours can stop in
                  after work or before evening gatherings.
                </p>
              </div>

              <div className="rounded-md border border-hairline bg-stone-ground p-6 space-y-2.5">
                <Phone className="h-5 w-5 text-amber-700" />
                <h3 className="disp text-lg font-bold text-ink">Call-Ahead Counter Holds</h3>
                <p className="text-sm text-ink-muted leading-relaxed">
                  Need to confirm a bottle is chilled or in stock? Call {STORE_INFO.phoneDisplay} and our
                  staff will check the shelf for you.
                </p>
              </div>

              <div className="rounded-md border border-hairline bg-stone-ground p-6 space-y-2.5">
                <ShieldCheck className="h-5 w-5 text-amber-700" />
                <h3 className="disp text-lg font-bold text-ink">AGLC Licensed Retail</h3>
                <p className="text-sm text-ink-muted leading-relaxed">
                  Operating in full compliance with Alberta Gaming, Liquor and Cannabis guidelines.
                  Valid 18+ government-issued photo ID required.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Aisles Directory */}
        <section className="py-14 sm:py-18 bg-stone-ground">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <h2 className="disp text-2xl sm:text-3xl font-bold text-ink">
                  In-Store Aisles
                </h2>
                <p className="mt-1 text-sm sm:text-base text-ink-muted">
                  Explore every department available in our Whitehorn bottle shop.
                </p>
              </div>
              <Link
                href="/shop"
                className="shrink-0 whitespace-nowrap text-sm font-semibold text-juniper-900 hover:text-amber-700 transition-colors"
              >
                Open full catalogue →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {BROWSE_CATEGORIES.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/shop?category=${cat.slug}`}
                  className="group rounded-md border border-hairline bg-white hover:border-juniper-800 p-5 flex items-center justify-between gap-4 transition-colors"
                >
                  <div>
                    <h3 className="disp text-base font-bold text-ink group-hover:text-amber-700 transition-colors">
                      {cat.name}
                    </h3>
                    <p className="mt-0.5 text-sm text-ink-muted">
                      {cat.count === 0
                        ? "0 in stock — call to order"
                        : `Browse ${cat.name.toLowerCase()} in store`}
                    </p>
                  </div>
                  <span className="font-price text-xs font-semibold text-ink bg-stone-ground border border-hairline rounded px-2.5 py-1">
                    {cat.count}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
