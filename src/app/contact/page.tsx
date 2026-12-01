import React from "react";
import type { Metadata } from "next";
import { Clock, ExternalLink, MapPin, Phone, ShieldCheck } from "lucide-react";
import { Header } from "@/components/sites/whitehorn/Header";
import { Footer } from "@/components/sites/whitehorn/Footer";
import { STORE_INFO } from "@/components/sites/whitehorn/data";

export const metadata: Metadata = {
  title: "Visit & Contact",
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
] as const;

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col bg-stone-ground text-ink">
      <Header />
      <main className="flex-1">
        <section className="border-b border-hairline bg-juniper-950 text-white py-14 sm:py-18">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4">
            <h1 className="disp text-4xl sm:text-5xl font-extrabold text-white">
              Visit Whitehorn&apos;s Liquor Store
            </h1>
            <p className="text-base sm:text-lg text-juniper-100 max-w-2xl">
              {STORE_INFO.fullAddress} · Call {STORE_INFO.phoneDisplay} · Open {STORE_INFO.hours}.
            </p>
          </div>
        </section>

        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Contact Details */}
            <div className="lg:col-span-7 space-y-6">
              <div className="rounded-md border border-hairline bg-white p-6 sm:p-8 space-y-6">
                <h2 className="disp text-2xl font-bold text-ink">Store Information</h2>

                <div className="space-y-5">
                  <div className="flex items-start gap-3.5">
                    <MapPin className="h-5 w-5 text-amber-700 shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-sm font-bold text-ink">Street Address</h3>
                      <p className="mt-1 text-base text-ink-muted">{STORE_INFO.fullAddress}</p>
                      <a
                        href={STORE_INFO.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2.5 inline-flex items-center gap-1.5 rounded-md bg-juniper-900 hover:bg-juniper-800 text-white px-4 py-2 text-sm font-semibold transition-colors"
                      >
                        <span>Open in Google Maps</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>

                  <div className="pt-5 border-t border-hairline flex items-start gap-3.5">
                    <Phone className="h-5 w-5 text-amber-700 shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-sm font-bold text-ink">Phone</h3>
                      <p className="mt-1 text-base text-ink-muted">
                        Call to verify stock or ask about in-store bottle availability.
                      </p>
                      <a
                        href={STORE_INFO.phoneHref}
                        className="mt-2.5 inline-flex items-center gap-2 rounded-md bg-amber-700 hover:bg-amber-600 text-white px-4 py-2 text-sm font-semibold transition-colors"
                      >
                        <Phone className="h-4 w-4" />
                        <span>{STORE_INFO.phoneDisplay}</span>
                      </a>
                    </div>
                  </div>

                  <div className="pt-5 border-t border-hairline flex items-start gap-3.5">
                    <ShieldCheck className="h-5 w-5 text-amber-700 shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-sm font-bold text-ink">AGLC 18+ Identification</h3>
                      <p className="mt-1 text-sm text-ink-muted leading-relaxed">
                        Customers must be 18 years of age or older and present valid
                        government-issued photo ID for all alcohol purchases in Alberta.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Weekly Hours */}
            <div className="lg:col-span-5 rounded-md border border-hairline bg-white p-6 sm:p-8">
              <div className="flex items-center gap-2.5 mb-5">
                <Clock className="h-5 w-5 text-amber-700" />
                <h2 className="disp text-2xl font-bold text-ink">Opening Hours</h2>
              </div>

              <dl className="divide-y divide-hairline">
                {WEEKLY_HOURS.map((row) => (
                  <div
                    key={row.day}
                    className="py-3 flex items-center justify-between gap-4 text-sm"
                  >
                    <dt className="font-semibold text-ink">{row.day}</dt>
                    <dd className="font-price text-ink-muted">{row.hours}</dd>
                  </div>
                ))}
              </dl>

              <p className="mt-4 text-xs text-ink-muted">
                Holiday hours may vary—call {STORE_INFO.phoneDisplay} before visiting on statutory
                holidays.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
