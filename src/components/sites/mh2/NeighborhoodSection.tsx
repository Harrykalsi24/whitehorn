import Image from "next/image";
import Link from "next/link";
import { Truck } from "lucide-react";
import { STORE_INFO } from "./data";

export function NeighborhoodSection() {
  return (
    <section className="bg-white border-y border-cellar-border py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5 bg-[#ECE6DA] p-6 sm:p-10 rounded-sm border border-cellar-border text-center flex flex-col items-center justify-center">
            <div
              className="relative shrink-0 select-none overflow-hidden rounded-full mb-3 shadow-md"
              style={{ width: 88, height: 88 }}
              aria-label="Liquor MH Brand Logo"
            >
              <Image
                alt="Liquor MH Logo"
                src="/sites/mh2/logo.png"
                width={176}
                height={176}
                className="w-full h-full object-cover rounded-full"
              />
            </div>
            <div className="disp text-3xl sm:text-4xl font-bold text-wine-700 mb-1">
              {STORE_INFO.name}
            </div>
            <div className="w-12 h-0.5 bg-gold-600 mb-3" />
            <div className="text-xs sm:text-sm font-semibold tracking-widest uppercase text-cellar-charcoal">
              {STORE_INFO.addressDisplay}
            </div>
            <div className="text-xs text-cellar-muted mt-0.5">
              {STORE_INFO.cityFull}
            </div>
            <div className="mt-4 text-xs bg-white/90 border border-cellar-border px-3.5 py-1.5 rounded-full font-semibold text-emerald-800">
              Open until 2:00 AM Daily
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="text-[11px] sm:text-xs font-bold tracking-widest uppercase text-gold-700">
              The Neighbourhood Bottle Shop
            </div>
            <h2 className="disp text-2xl sm:text-4xl font-bold text-cellar-charcoal leading-tight">
              Your reliable local cellar on 4th Street.
            </h2>
            <p className="text-xs sm:text-sm text-cellar-muted leading-relaxed">
              MH2 Liquor Store keeps its doors open until 2 AM every day of the
              week, so a last-minute dinner, a weekend party, or a quiet night
              in never runs short. Conveniently located beside Pad Thai and
              across from the cemetery, we offer dedicated parking directly in
              front of the store.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                className="min-h-[44px] px-5 py-2.5 bg-wine-700 hover:bg-wine-800 text-white font-bold text-xs uppercase tracking-wider rounded-sm transition flex items-center justify-center"
                href="/about"
              >
                About Our Store
              </Link>
              <a
                href={STORE_INFO.uberEatsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-5 py-2.5 border border-cellar-border hover:border-gold-600 text-cellar-charcoal font-bold text-xs uppercase tracking-wider rounded-sm transition flex items-center justify-center gap-1.5"
              >
                <Truck className="w-4 h-4 text-wine-700" />
                <span>Order on Uber Eats</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
