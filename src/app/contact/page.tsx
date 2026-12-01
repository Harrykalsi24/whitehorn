import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  ExternalLink,
  MapPin,
  Phone,
  ShieldAlert,
} from "lucide-react";
import { Header } from "@/components/sites/whitehorn/Header";
import { Footer } from "@/components/sites/whitehorn/Footer";
import { STORE_INFO } from "@/components/sites/whitehorn/data";

export const metadata: Metadata = {
  title: `Contact & Location | ${STORE_INFO.name}`,
  description: `Visit ${STORE_INFO.name} at ${STORE_INFO.fullAddress}. Call ${STORE_INFO.phoneDisplay}. Open ${STORE_INFO.hours}.`,
};

const WEEKLY_HOURS = [
  { day: "Monday", hours: "10:00 AM – 2:00 AM" },
  { day: "Tuesday", hours: "10:00 AM – 2:00 AM" },
  { day: "Wednesday", hours: "10:00 AM – 2:00 AM" },
  { day: "Thursday", hours: "10:00 AM – 2:00 AM" },
  { day: "Friday", hours: "10:00 AM – 2:00 AM" },
  { day: "Saturday", hours: "10:00 AM – 2:00 AM" },
  { day: "Sunday", hours: "10:00 AM – 2:00 AM" },
];

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-alabaster text-obsidian py-12 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Page Header */}
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-copper-600">
              Visit Us in {STORE_INFO.neighborhood}
            </p>
            <h1 className="disp text-4xl sm:text-5xl font-semibold text-obsidian tracking-tight">
              Contact &amp; Location
            </h1>
            <p className="text-base text-umber leading-relaxed">
              Stop by our store on 52 Street NE or give us a call to check
              availability, ask for a pairing suggestion, or hold a bottle for
              in-store pickup.
            </p>
          </div>

          {/* Primary Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Address */}
            <div className="rounded-xl border border-hairline bg-card p-6 sm:p-7 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-copper-600">
                  <MapPin className="w-4 h-4" />
                  <span>Store Address</span>
                </div>
                <div className="space-y-1">
                  <p className="disp text-xl font-semibold text-obsidian">
                    {STORE_INFO.name}
                  </p>
                  <p className="text-sm font-medium text-charcoal">
                    {STORE_INFO.addressLine1}
                  </p>
                  <p className="text-sm text-umber">
                    {STORE_INFO.cityProvince}, {STORE_INFO.country}
                  </p>
                </div>
                <p className="text-xs text-umber leading-relaxed">
                  Convenient plaza access off 52 Street NE with customer parking
                  steps from the front entrance.
                </p>
              </div>
              <a
                href={STORE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-pine-700 hover:bg-pine-800 px-4 py-2.5 text-sm font-semibold text-white transition"
              >
                <MapPin className="w-4 h-4" />
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-80" />
              </a>
            </div>

            {/* Phone */}
            <div className="rounded-xl border border-hairline bg-card p-6 sm:p-7 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-copper-600">
                  <Phone className="w-4 h-4" />
                  <span>Call the Store</span>
                </div>
                <div className="space-y-1">
                  <a
                    href={STORE_INFO.phoneHref}
                    className="font-price text-2xl font-semibold text-obsidian hover:text-pine-700 transition block"
                  >
                    {STORE_INFO.phoneDisplay}
                  </a>
                  <p className="text-xs text-umber">
                    Answered during store hours ({STORE_INFO.hours})
                  </p>
                </div>
                <p className="text-xs text-umber leading-relaxed">
                  Call ahead to confirm stock on featured wines, spirits, or
                  chilled cases and ask our staff to hold items at the counter.
                </p>
              </div>
              <a
                href={STORE_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-copper-500 hover:bg-copper-600 px-4 py-2.5 text-sm font-semibold text-white transition"
              >
                <Phone className="w-4 h-4" />
                <span>Call {STORE_INFO.phoneDisplay}</span>
              </a>
            </div>

            {/* Hours Summary */}
            <div className="rounded-xl border border-hairline bg-card p-6 sm:p-7 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-copper-600">
                  <Clock className="w-4 h-4" />
                  <span>Hours of Operation</span>
                </div>
                <div className="space-y-1">
                  <p className="disp text-xl font-semibold text-obsidian">
                    {STORE_INFO.hours}
                  </p>
                  <p className="text-xs text-umber">
                    Open 7 days a week, late-night service until 2:00 AM.
                  </p>
                </div>
                <p className="text-xs text-umber leading-relaxed">
                  Browse our current selection online before you head over to
                  Unit 9 on 52 Street NE.
                </p>
              </div>
              <Link
                href="/shop"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-hairline bg-alabaster hover:border-copper-500 px-4 py-2.5 text-sm font-semibold text-obsidian transition"
              >
                <span>Browse Catalogue</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Weekly Schedule + AGLC Notice */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 rounded-xl border border-hairline bg-card p-6 sm:p-8 space-y-4">
              <h2 className="disp text-2xl font-semibold text-obsidian">
                Weekly Store Hours
              </h2>
              <div className="divide-y divide-hairline">
                {WEEKLY_HOURS.map((row) => (
                  <div
                    key={row.day}
                    className="py-2.5 flex items-center justify-between text-sm"
                  >
                    <span className="font-medium text-obsidian">{row.day}</span>
                    <span className="font-price text-charcoal">{row.hours}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 rounded-xl border border-hairline bg-stone/70 p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-pine-700">
                  <ShieldAlert className="w-4 h-4" />
                  <span>In-Store Policy &amp; ID</span>
                </div>
                <h2 className="disp text-2xl font-semibold text-obsidian">
                  18+ Valid Photo ID Required
                </h2>
                <p className="text-sm text-umber leading-relaxed">
                  In accordance with Alberta Gaming, Liquor and Cannabis (AGLC)
                  regulations, guests must be 18 years of age or older and
                  present valid government-issued photo identification for all
                  in-store purchases.
                </p>
              </div>

              <div className="rounded-lg border border-hairline bg-card p-4 space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-copper-600">
                  Quick Directions
                </p>
                <p className="text-xs text-umber leading-relaxed">
                  Find us at {STORE_INFO.fullAddress}.{" "}
                  <a
                    href={STORE_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-pine-700 hover:underline"
                  >
                    Launch Google Maps
                  </a>{" "}
                  for turn-by-turn navigation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
