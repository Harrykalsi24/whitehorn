import Link from "next/link";
import { Clock, ExternalLink, MapPin, Phone, ShieldCheck } from "lucide-react";
import { STORE_INFO } from "@/components/sites/whitehorn/data";

export function StoreVisitSection() {
  return (
    <section className="border-y border-hairline bg-stone/60 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Storefront Details Card */}
          <div className="flex flex-col justify-between rounded-md border border-pine-800/20 bg-pine-900 p-6 text-white shadow-lg sm:p-8 lg:col-span-5">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-copper-400/30 bg-copper-500/15 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-copper-300">
                <Clock className="h-3 w-3" />
                <span>Open {STORE_INFO.hours}</span>
              </div>

              <h2 className="disp mt-4 text-2xl font-semibold text-white sm:text-3xl">
                {STORE_INFO.name}
              </h2>
              <p className="mt-1 text-xs uppercase tracking-[0.14em] text-copper-300">
                {STORE_INFO.neighborhood}
              </p>

              <div className="mt-6 space-y-4 border-t border-white/10 pt-5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-copper-300" />
                  <div>
                    <div className="font-semibold text-white">
                      {STORE_INFO.addressDisplay}
                    </div>
                    <div className="text-xs text-white/70">
                      {STORE_INFO.cityProvince}, {STORE_INFO.country}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-copper-300" />
                  <div>
                    <a
                      href={STORE_INFO.phoneHref}
                      className="font-semibold text-white transition hover:text-copper-300"
                    >
                      {STORE_INFO.phoneDisplay}
                    </a>
                    <div className="text-xs text-white/70">
                      Call for stock checks or bottle holds
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-copper-300" />
                  <div>
                    <div className="font-semibold text-white">
                      {STORE_INFO.hours}
                    </div>
                    <div className="text-xs text-white/70">
                      Monday through Sunday, late-night service
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={STORE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-sm bg-copper-500 px-4 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-obsidian transition hover:bg-copper-400"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href={STORE_INFO.phoneHref}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-white transition hover:bg-white/20"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>Call Store</span>
              </a>
            </div>
          </div>

          {/* Right: Neighbourhood Bottle Shop Story & Perks */}
          <div className="flex flex-col justify-center space-y-5 lg:col-span-7">
            <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-copper-600">
              Visit Our Calgary NE Bottle Shop
            </div>
            <h3 className="disp text-3xl font-semibold leading-tight text-obsidian sm:text-4xl">
              Conveniently located on 52 Street NE—open until 2:00 AM every night.
            </h3>
            <p className="text-sm leading-relaxed text-umber sm:text-base">
              Whether you are picking up a chilled six-pack after a late shift,
              grabbing a grower Champagne for a celebration, or stocking the home
              bar for the weekend, {STORE_INFO.name} keeps a thoughtfully stocked
              cellar right in the heart of Whitehorn.
            </p>

            <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
              <div className="rounded-sm border border-hairline bg-white p-4">
                <div className="text-xs font-bold uppercase tracking-wider text-pine-800">
                  Late-Night Convenience
                </div>
                <p className="mt-1 text-xs leading-relaxed text-umber">
                  Consistent daily hours from 10:00 AM to 2:00 AM so you never
                  have to guess when we&apos;re open.
                </p>
              </div>
              <div className="rounded-sm border border-hairline bg-white p-4">
                <div className="text-xs font-bold uppercase tracking-wider text-pine-800">
                  Call-Ahead Stock Check
                </div>
                <p className="mt-1 text-xs leading-relaxed text-umber">
                  Looking for a specific vintage or mixer? Ring us at{" "}
                  <a
                    href={STORE_INFO.phoneHref}
                    className="font-semibold text-obsidian underline decoration-copper-500/60 underline-offset-2"
                  >
                    {STORE_INFO.phoneDisplay}
                  </a>{" "}
                  before you head over.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/about"
                className="inline-flex min-h-[44px] items-center justify-center rounded-sm bg-obsidian px-6 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-white transition hover:bg-charcoal"
              >
                About Our Store
              </Link>
              <Link
                href="/contact"
                className="inline-flex min-h-[44px] items-center justify-center rounded-sm border border-hairline bg-white px-6 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-obsidian transition hover:border-copper-500 hover:text-copper-700"
              >
                Contact &amp; Hours
              </Link>
              <div className="inline-flex items-center gap-1.5 text-xs text-umber">
                <ShieldCheck className="h-4 w-4 text-pine-700" />
                <span>18+ Government-issued ID required (AGLC)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
