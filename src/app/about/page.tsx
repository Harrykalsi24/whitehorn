import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  ExternalLink,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Wine,
} from "lucide-react";
import { Header } from "@/components/sites/whitehorn/Header";
import { Footer } from "@/components/sites/whitehorn/Footer";
import { BROWSE_CATEGORIES, STORE_INFO } from "@/components/sites/whitehorn/data";

export const metadata: Metadata = {
  title: `About Us | ${STORE_INFO.name}`,
  description: `Learn about ${STORE_INFO.name} at ${STORE_INFO.fullAddress}. Serving Whitehorn and Calgary NE with curated wine, spirits, and cold beer daily from ${STORE_INFO.hours}.`,
};

const STORE_PILLARS = [
  {
    icon: Wine,
    title: "Curated Cellar & Cold Room",
    description:
      "From Champagne and fine wines to single malt whisky, tequila, vodka, gin, rum, and ice-cold craft and domestic beers — stocked for every occasion.",
  },
  {
    icon: Clock,
    title: "Open Late Every Night",
    description: `Whether you are planning ahead or picking up on your way home, our doors are open ${STORE_INFO.hours} — seven days a week.`,
  },
  {
    icon: ShieldCheck,
    title: "Friendly Local Service",
    description:
      "Not sure what pairs with dinner or looking for a specific bottle? Call our team ahead and we will check the shelf or set a bottle aside for you.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-alabaster text-obsidian">
        {/* Editorial Hero */}
        <section className="relative overflow-hidden bg-pine-900 text-alabaster border-b border-pine-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
            <div className="max-w-3xl space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-copper-400/30 bg-pine-800/70 px-3.5 py-1 text-xs font-semibold tracking-widest uppercase text-copper-300">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{STORE_INFO.neighborhood}</span>
              </div>
              <h1 className="disp text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.08]">
                Your Neighbourhood Bottle Shop on 52 Street NE
              </h1>
              <p className="text-base sm:text-lg text-alabaster/80 leading-relaxed max-w-2xl">
                {STORE_INFO.name} serves Whitehorn, Temple, Rundle, Castleridge,
                and greater Northeast Calgary with a thoughtfully curated
                selection of wine, Champagne, spirits, and cold beer — open{" "}
                <span className="text-copper-300 font-semibold">
                  {STORE_INFO.hours}
                </span>
                .
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-2 rounded-lg bg-copper-500 hover:bg-copper-600 px-5 py-3 text-sm font-semibold text-white transition"
                >
                  <span>Browse Catalogue</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={STORE_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-alabaster/25 bg-pine-800/60 hover:bg-pine-800 px-5 py-3 text-sm font-semibold text-alabaster transition"
                >
                  <MapPin className="w-4 h-4 text-copper-300" />
                  <span>Get Directions</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-75" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Story & Pillars */}
        <section className="py-14 sm:py-20 border-b border-hairline">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-5 space-y-3">
                <p className="text-xs font-bold uppercase tracking-widest text-copper-600">
                  Built for Calgary NE
                </p>
                <h2 className="disp text-3xl sm:text-4xl font-semibold text-obsidian leading-tight">
                  Quality bottles, chilled beer, and straightforward advice.
                </h2>
              </div>
              <div className="lg:col-span-7 space-y-4 text-base text-umber leading-relaxed">
                <p>
                  Located at{" "}
                  <span className="font-semibold text-obsidian">
                    {STORE_INFO.addressLine1}
                  </span>
                  , {STORE_INFO.name} is designed around how our neighbourhood
                  actually shops: easy plaza parking, clearly organized aisles,
                  and a walk-in cooler stocked with ready-to-pour favourites.
                </p>
                <p>
                  Whether you are picking up a crisp bottle of Champagne for a
                  celebration, exploring single malt whiskies and agave spirits,
                  or grabbing mixers and cold beer late in the evening, our team
                  is here until 2:00 AM every night.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {STORE_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="rounded-xl border border-hairline bg-card p-6 sm:p-7 space-y-3"
                  >
                    <div className="w-10 h-10 rounded-lg bg-pine-50 text-pine-700 flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="disp text-xl font-semibold text-obsidian">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-umber leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Aisles Preview */}
        <section className="py-14 sm:py-16 bg-stone/60 border-b border-hairline">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-copper-600 mb-1">
                  In-Store Aisles
                </p>
                <h2 className="disp text-2xl sm:text-3xl font-semibold text-obsidian">
                  Explore What&apos;s on Our Shelves
                </h2>
              </div>
              <Link
                href="/shop"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-pine-700 hover:text-pine-900 transition"
              >
                <span>View full catalogue</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
              {BROWSE_CATEGORIES.map((category) => (
                <Link
                  key={category.slug}
                  href={`/shop?category=${category.slug}`}
                  className="group rounded-xl border border-hairline bg-card hover:border-copper-500 p-4 transition flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-obsidian group-hover:text-pine-700 transition truncate">
                      {category.name}
                    </div>
                    <div className="text-xs text-umber">Browse aisle</div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-umber group-hover:text-copper-600 shrink-0 transition" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Visit / Call Strip */}
        <section className="py-14 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl border border-hairline bg-card p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-widest text-copper-600">
                  Visit Whitehorn&apos;s Liquor Store
                </p>
                <h2 className="disp text-2xl sm:text-3xl font-semibold text-obsidian">
                  {STORE_INFO.fullAddress}
                </h2>
                <p className="text-sm text-umber">
                  Open daily {STORE_INFO.hours}. Call ahead to check stock or
                  ask our staff for a recommendation.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href={STORE_INFO.phoneHref}
                  className="inline-flex items-center gap-2 rounded-lg bg-pine-700 hover:bg-pine-800 px-5 py-3 text-sm font-semibold text-white transition"
                >
                  <Phone className="w-4 h-4" />
                  <span>{STORE_INFO.phoneDisplay}</span>
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-lg border border-hairline bg-alabaster hover:border-copper-500 px-5 py-3 text-sm font-semibold text-obsidian transition"
                >
                  <span>Hours &amp; Location</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
