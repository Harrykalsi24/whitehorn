import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock, MapPin, Phone, Sparkles } from "lucide-react";
import { FEATURED_PRODUCTS, STORE_INFO } from "@/components/sites/whitehorn/data";

export function HeroSection() {
  const spotlightBottles = FEATURED_PRODUCTS.slice(0, 3);

  return (
    <section className="relative overflow-hidden border-b border-hairline bg-alabaster">
      {/* Subtle radial ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-[480px] w-[480px] rounded-full bg-copper-400/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-0 h-[360px] w-[360px] rounded-full bg-pine-700/8 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-pine-700/20 bg-pine-50 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-pine-800">
              <span className="h-2 w-2 rounded-full bg-pine-600 animate-pulse" />
              <span>{STORE_INFO.neighborhood}</span>
              <span className="text-pine-600/50">•</span>
              <span>Open {STORE_INFO.hours}</span>
            </div>

            <div className="space-y-4">
              <h1 className="disp text-4xl font-semibold tracking-tight text-obsidian sm:text-5xl lg:text-6xl lg:leading-[1.06]">
                Your Late-Night{" "}
                <span className="italic text-copper-600">Cellar &amp;</span>{" "}
                Cold Craft Bottle Shop.
              </h1>
              <p className="max-w-xl text-sm leading-relaxed text-umber sm:text-base">
                Curated grower Champagnes, small-batch spirits, fine wines, and
                ice-cold beer in Northeast Calgary. Open every day from 10:00 AM
                to 2:00 AM—stop in on 52 Street NE or call ahead to check bottle
                availability.
              </p>
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/shop"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm bg-pine-800 px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white shadow-sm transition hover:bg-pine-900 active:scale-[0.98]"
              >
                <span>Shop All Bottles</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <a
                href={STORE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm border border-hairline bg-white px-5 py-3 text-xs font-bold uppercase tracking-[0.12em] text-obsidian transition hover:border-copper-500 hover:text-copper-700"
              >
                <MapPin className="h-4 w-4 text-copper-600" />
                <span>Directions</span>
              </a>

              <a
                href={STORE_INFO.phoneHref}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm border border-hairline bg-stone/60 px-5 py-3 text-xs font-bold uppercase tracking-[0.12em] text-obsidian transition hover:border-pine-700 hover:bg-pine-50 hover:text-pine-800"
              >
                <Phone className="h-4 w-4 text-pine-700" />
                <span>{STORE_INFO.phoneDisplay}</span>
              </a>
            </div>

            {/* Quick Store Facts */}
            <div className="grid grid-cols-1 gap-3 border-t border-hairline pt-5 sm:grid-cols-3 sm:gap-4">
              <div className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-copper-600" />
                <div>
                  <div className="text-xs font-bold text-obsidian">
                    10:00 AM – 2:00 AM
                  </div>
                  <div className="text-[11px] text-umber">
                    Open 7 days a week
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-copper-600" />
                <div>
                  <div className="text-xs font-bold text-obsidian">
                    4525 52 St NE, Unit 9
                  </div>
                  <div className="text-[11px] text-umber">
                    Whitehorn, Calgary AB
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-copper-600" />
                <div>
                  <div className="text-xs font-bold text-obsidian">
                    Walk-In Cold Room
                  </div>
                  <div className="text-[11px] text-umber">
                    Chilled beer &amp; mixers
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Editorial Cellar Showcase Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-md border border-pine-800/30 bg-pine-900 p-5 text-white shadow-xl sm:p-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-copper-300">
                    Tonight&apos;s Cellar Spotlight
                  </div>
                  <h2 className="disp mt-0.5 text-xl font-semibold text-white">
                    Ready on the Shelf
                  </h2>
                </div>
                <Link
                  href="/shop"
                  className="text-[11px] font-semibold uppercase tracking-wider text-copper-300 transition hover:text-white"
                >
                  Full Menu →
                </Link>
              </div>

              <div className="mt-4 space-y-3">
                {spotlightBottles.map((bottle) => (
                  <Link
                    key={bottle.slug}
                    href={`/shop/${bottle.slug}`}
                    className="group flex items-center gap-3.5 rounded-sm border border-white/10 bg-white/5 p-2.5 transition hover:border-copper-400/50 hover:bg-white/10"
                  >
                    <div
                      className="relative h-14 w-14 shrink-0 overflow-hidden rounded-sm p-1"
                      style={{ backgroundColor: bottle.cardBg }}
                    >
                      <Image
                        src={bottle.image}
                        alt={bottle.name}
                        fill
                        sizes="56px"
                        className="object-contain p-1 transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-[10px] font-semibold uppercase tracking-wider text-copper-300">
                        {bottle.category} · {bottle.volume}
                      </div>
                      <div className="truncate text-sm font-semibold text-white group-hover:text-copper-300 transition">
                        {bottle.name}
                      </div>
                      <div className="text-[11px] text-white/60">
                        {bottle.origin} · {bottle.abv} ABV
                      </div>
                    </div>
                    <div className="font-price shrink-0 text-sm font-bold text-copper-300">
                      ${bottle.price.toFixed(2)}
                    </div>
                  </Link>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3.5 text-[11px] text-white/75">
                <span>In-store pickup &amp; bottle holds</span>
                <a
                  href={STORE_INFO.phoneHref}
                  className="font-semibold text-copper-300 hover:underline"
                >
                  Call {STORE_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
