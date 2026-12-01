import React from "react";
import { Clock, ExternalLink, MapPin, Phone, ShieldCheck } from "lucide-react";
import { STORE_INFO } from "./data";

export function StoreVisitSection() {
  return (
    <section className="bg-juniper-900 text-white py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="disp text-3xl sm:text-4xl font-bold text-white leading-tight">
              Stop In at 4525 52 Street NE, Unit 9
            </h2>
            <p className="text-base text-juniper-100 leading-relaxed max-w-2xl">
              Easy plaza parking right off 52 Street NE in Whitehorn, Calgary. Call ahead if you
              would like us to check stock or set a bottle aside at the counter.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={STORE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-amber-700 hover:bg-amber-600 text-white px-5 py-3 text-sm font-semibold transition-colors"
              >
                <MapPin className="h-4 w-4" />
                <span>Open Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>

              <a
                href={STORE_INFO.phoneHref}
                className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-juniper-950/60 hover:bg-juniper-950 text-white px-5 py-3 text-sm font-semibold transition-colors"
              >
                <Phone className="h-4 w-4 text-amber-400" />
                <span>Call {STORE_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-md border border-white/15 bg-juniper-950 p-6 space-y-4">
            <h3 className="disp text-lg font-bold text-white">Store Details</h3>

            <div className="space-y-3.5 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-amber-400 shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-white">Address</p>
                  <p className="text-juniper-200">{STORE_INFO.fullAddress}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="h-4 w-4 text-amber-400 shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-white">Hours</p>
                  <p className="text-juniper-200">{STORE_INFO.hours}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="h-4 w-4 text-amber-400 shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-white">Phone</p>
                  <a
                    href={STORE_INFO.phoneHref}
                    className="text-amber-400 hover:text-white font-medium transition-colors"
                  >
                    {STORE_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="pt-3 border-t border-white/10 flex items-start gap-3 text-xs text-juniper-200">
                <ShieldCheck className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                <p>
                  AGLC 18+ valid government-issued photo ID required for all in-store alcohol
                  purchases.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
