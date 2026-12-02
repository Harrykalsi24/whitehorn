import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock, ExternalLink, MapPin, Phone } from "lucide-react";
import { FEATURED_PRODUCTS, STORE_INFO, thumbFor, withBasePath } from "./data";

export function HeroSection() {
  const spotlightProducts = FEATURED_PRODUCTS.slice(0, 3);

  return (
    <section className="border-b border-hairline bg-stone-ground">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 space-y-6 animate-wh-reveal">
            <h1 className="disp text-4xl sm:text-5xl lg:text-6xl font-extrabold text-ink leading-[1.05]">
              Whitehorn&apos;s Neighbourhood Bottle Shop on 52 Street NE.
            </h1>

            <p className="text-base sm:text-lg text-ink-muted leading-relaxed max-w-2xl">
              Curated grower champagnes, top-shelf vodka, wine, cold beer, and mixers—stocked for
              Northeast Calgary and open late from 10:00 AM to 2:00 AM daily.
            </p>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 rounded-md bg-juniper-900 hover:bg-juniper-800 text-white px-6 py-3.5 text-sm font-semibold transition-colors"
              >
                <span>Browse Full Catalogue</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <a
                href={STORE_INFO.phoneHref}
                className="inline-flex items-center gap-2 rounded-md bg-amber-700 hover:bg-amber-600 text-white px-5 py-3.5 text-sm font-semibold transition-colors"
              >
                <Phone className="h-4 w-4" />
                <span>{STORE_INFO.phoneDisplay}</span>
              </a>

              <a
                href={STORE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-hairline bg-white hover:border-juniper-800 text-ink px-5 py-3.5 text-sm font-semibold transition-colors"
              >
                <MapPin className="h-4 w-4 text-amber-700" />
                <span>Directions</span>
                <ExternalLink className="h-3.5 w-3.5 text-ink-muted" />
              </a>
            </div>

            {/* Verified Store Facts Strip */}
            <dl className="pt-6 border-t border-hairline grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div>
                <dt className="text-xs font-medium text-ink-muted flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-amber-700" />
                  <span>Location</span>
                </dt>
                <dd className="mt-1 text-sm font-semibold text-ink">
                  4525 52 Street NE, Unit 9
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-ink-muted flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-amber-700" />
                  <span>Daily Hours</span>
                </dt>
                <dd className="mt-1 text-sm font-semibold text-ink">
                  10:00 AM – 2:00 AM
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-ink-muted flex items-center gap-1.5">
                  <Phone className="h-3.5 w-3.5 text-amber-700" />
                  <span>In-Store Holds</span>
                </dt>
                <dd className="mt-1 text-sm font-semibold text-ink">
                  Call {STORE_INFO.phoneDisplay}
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Architectural Cellar Spotlight */}
          <div className="lg:col-span-5">
            <div className="rounded-md border border-juniper-800 bg-juniper-950 p-5 sm:p-6 text-white">
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/15">
                <h2 className="disp text-base font-bold text-white">
                  On the Shelf Tonight
                </h2>
                <Link
                  href="/shop"
                  className="shrink-0 whitespace-nowrap text-xs font-semibold text-amber-400 hover:text-white transition-colors"
                >
                  View all {FEATURED_PRODUCTS.length} bottles →
                </Link>
              </div>

              <div className="space-y-3">
                {spotlightProducts.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/shop/${item.slug}`}
                    prefetch={false}
                    className="group flex items-center gap-4 rounded-md border border-white/10 bg-juniper-900/70 hover:bg-juniper-800 p-3 transition-colors"
                  >
                    <div className="relative h-12 w-12 sm:h-16 sm:w-16 shrink-0 rounded bg-white p-1.5">
                      <Image
                        src={withBasePath(thumbFor(item.image))}
                        alt={item.name}
                        fill
                        sizes="(max-width: 639px) 48px, 64px"
                        className="object-contain p-1 transition-transform duration-200 group-hover:scale-105"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-juniper-200 capitalize">
                        {item.categorySlug.replace("-", " ")}
                      </p>
                      <h3 className="text-sm font-bold leading-snug text-white line-clamp-4 group-hover:text-amber-400 transition-colors">
                        {item.name}
                      </h3>
                      <p className="text-xs text-juniper-200 truncate">{item.origin}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="font-price text-sm font-semibold text-amber-400">
                        ${item.price.toFixed(2)}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
