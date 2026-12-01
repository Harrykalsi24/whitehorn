"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronUp,
  Clock,
  ExternalLink,
  MapPin,
  Phone,
  ShieldCheck,
  Truck,
  Wine,
} from "lucide-react";
import { STORE_INFO } from "./data";

const FOOTER_CATEGORIES = [
  { label: "Fine Wines & Rosé", href: "/shop?category=wine" },
  { label: "Champagne & Sparkling", href: "/shop?category=champagne" },
  { label: "Whiskies & Bourbon", href: "/shop?category=whiskey" },
  { label: "Tequila & Agave Spirits", href: "/shop?category=tequila" },
  { label: "Vodka & Gins", href: "/shop?category=vodka" },
  { label: "Domestic & Craft Beer", href: "/shop?category=beer" },
];

export function Footer() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 360);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <footer className="bg-cellar-charcoal text-[#D9D2C6] border-t border-white/10 mt-0 pb-16 lg:pb-0">
        {/* 18+ Compliance Notice */}
        <div className="bg-[#1A1616] border-b border-white/10 py-6 px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="max-w-[1680px] w-full mx-auto flex flex-col md:flex-row items-center gap-4 text-xs text-[#B8ADA1] leading-relaxed">
            <div className="flex-shrink-0 flex items-center gap-2 text-gold-400 font-bold uppercase tracking-wider text-[11px] border border-gold-600/30 px-3 py-1.5 rounded-sm">
              <ShieldCheck className="w-4 h-4 text-gold-400" />
              18+ Compliance Notice (Alberta)
            </div>
            <p className="flex-1 text-center md:text-left">
              <strong>AGLC COMPLIANCE NOTICE:</strong> Under Alberta Gaming,
              Liquor and Cannabis (AGLC) regulations, you must be{" "}
              <strong>18 years of age or older</strong> to purchase or receive
              alcoholic beverages. Valid government-issued photo ID verifying
              age (18+) is required at delivery and in-store pickup. Please
              enjoy responsibly and never drive impaired.
            </p>
          </div>
        </div>

        {/* Main Footer Grid */}
        <div className="max-w-[1680px] w-full mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="relative shrink-0 select-none overflow-hidden rounded-full"
                  style={{ width: 48, height: 48 }}
                  aria-label="Liquor MH Brand Logo"
                >
                  <Image
                    alt="Liquor MH Logo"
                    src="/sites/mh2/logo.png"
                    width={96}
                    height={96}
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
                <span className="disp text-2xl text-white font-bold">
                  {STORE_INFO.name}
                </span>
              </div>
              <p className="text-sm text-[#A89E92] leading-relaxed mb-4">
                The premier neighbourhood bottle shop and wine cellar. Curated
                allocations, imported spirits, craft brews, and everyday
                essentials open late 7 days a week.
              </p>
              <div className="text-xs text-gold-400/90 font-medium">
                Rated 4.6 on Uber Eats (130+ Customer Reviews)
              </div>
            </div>

            <div>
              <h4 className="disp text-lg text-white font-semibold mb-4 tracking-wide border-b border-white/10 pb-2">
                Browse Cellar
              </h4>
              <ul className="space-y-2 text-sm text-[#CFC7B8]">
                {FOOTER_CATEGORIES.map((item) => (
                  <li key={item.href}>
                    <Link
                      className="hover:text-gold-400 transition"
                      href={item.href}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="disp text-lg text-white font-semibold mb-4 tracking-wide border-b border-white/10 pb-2">
                Hours of Operation
              </h4>
              <div className="space-y-3 text-sm text-[#CFC7B8]">
                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-gold-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="font-semibold text-white">
                      Daily: {STORE_INFO.hours}
                    </div>
                    <div className="text-xs text-[#8E8478] mt-0.5">
                      Open late 365 days a year
                    </div>
                  </div>
                </div>
                <div className="text-xs text-emerald-400 bg-emerald-950/40 border border-emerald-800/40 p-2.5 rounded-sm">
                  Open regular hours (10 AM – 2 AM) on Christmas Eve, Christmas
                  Day, and New Year&apos;s Eve.
                </div>
              </div>
            </div>

            <div>
              <h4 className="disp text-lg text-white font-semibold mb-4 tracking-wide border-b border-white/10 pb-2">
                Visit Store
              </h4>
              <div className="space-y-3 text-sm text-[#CFC7B8]">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-gold-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <div>{STORE_INFO.addressLine1}</div>
                    <div>{STORE_INFO.cityProvince}</div>
                    <div className="text-xs text-[#8E8478] mt-0.5">
                      {STORE_INFO.parkingNote}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-gold-400 flex-shrink-0" />
                  <a
                    href={STORE_INFO.phoneHref}
                    className="hover:text-white font-semibold transition"
                  >
                    {STORE_INFO.phoneIntl}
                  </a>
                </div>
                <div className="pt-2">
                  <a
                    href={STORE_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold-400 hover:text-gold-300 border border-gold-500/40 px-3 py-2 rounded-sm transition"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8E8478]">
            <div>© 2026 {STORE_INFO.legalName}. All rights reserved.</div>
            <div className="flex items-center gap-4">
              <Link className="hover:text-white transition" href="/about">
                About Store
              </Link>
              <Link className="hover:text-white transition" href="/delivery">
                Delivery Policy
              </Link>
              <Link className="hover:text-white transition" href="/contact">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </footer>

      {/* Back to Top */}
      <button
        type="button"
        aria-label="Back to top"
        title="Back to Top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`fixed z-40 flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/95 border border-cellar-border shadow-md hover:shadow-lg hover:border-gold-500 text-cellar-charcoal hover:text-wine-700 transition-all duration-300 transform active:scale-90 cursor-pointer bottom-20 right-4 sm:bottom-8 sm:right-8 ${
          showBackToTop
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        <ChevronUp className="w-5 h-5 text-[#332E2A] hover:text-wine-800 transition" />
      </button>

      {/* Mobile Fixed Bottom Action Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-cellar-border shadow-[0_-4px_20px_rgba(0,0,0,0.08)] px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom,0px))]">
        <div className="max-w-md mx-auto grid grid-cols-3 gap-2 items-center">
          <Link
            className="flex flex-col items-center justify-center py-1.5 px-2 text-cellar-charcoal hover:text-wine-700 active:scale-95 transition rounded-md"
            href="/shop"
          >
            <Wine className="w-5 h-5 text-gold-700 mb-0.5" />
            <span className="text-[10px] font-bold uppercase tracking-wider">
              Catalog
            </span>
          </Link>
          <a
            href={STORE_INFO.phoneHref}
            className="flex flex-col items-center justify-center py-1.5 px-2 text-cellar-charcoal hover:text-wine-700 active:scale-95 transition rounded-md cursor-pointer"
          >
            <Phone className="w-5 h-5 text-wine-700 mb-0.5" />
            <span className="text-[10px] font-bold uppercase tracking-wider">
              Call Pickup
            </span>
          </a>
          <a
            href={STORE_INFO.uberEatsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 py-2 px-2 bg-wine-700 hover:bg-wine-800 active:scale-95 text-white rounded-md font-bold text-[11px] uppercase tracking-wider shadow-sm"
          >
            <Truck className="w-3.5 h-3.5 shrink-0 text-gold-400" />
            <span>Uber Eats</span>
          </a>
        </div>
      </div>
    </>
  );
}
