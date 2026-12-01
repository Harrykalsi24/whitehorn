"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ChevronUp,
  Clock,
  ExternalLink,
  MapPin,
  Phone,
  ShieldCheck,
  Wine,
} from "lucide-react";
import { WhitehornEmblem } from "./Header";

export interface FooterProps {
  className?: string;
}

const FOOTER_CATEGORIES = [
  { label: "Fine Wines & Rosé", href: "/shop?category=wine" },
  { label: "Champagne & Sparkling", href: "/shop?category=champagne" },
  { label: "Whiskies & Bourbon", href: "/shop?category=whiskey" },
  { label: "Tequila & Agave Spirits", href: "/shop?category=tequila" },
  { label: "Vodka & Gins", href: "/shop?category=vodka" },
  { label: "Domestic & Craft Beer", href: "/shop?category=beer" },
] as const;

const STORE_DETAILS = {
  name: "Whitehorn's Liquor Store",
  addressLine1: "4525 52 Street NE, Unit 9",
  addressLine2: "Calgary, AB T1Y 7M3, Canada",
  phoneDisplay: "(403) 568-1551",
  phoneHref: "tel:+14035681551",
  mapsUrl: "https://maps.app.goo.gl/q1tyEWsur1xp2ffg7",
  hours: "10:00 AM–2:00 AM daily",
} as const;

export function Footer({ className = "" }: FooterProps) {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 360);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <footer
        className={`bg-obsidian text-alabaster/85 border-t border-white/10 pb-20 lg:pb-0 ${className}`}
      >
        {/* AGLC 18+ Compliance Notice */}
        <div className="bg-charcoal/80 border-b border-white/10 py-5 px-4 sm:px-6 lg:px-8">
          <div className="max-w-[1440px] w-full mx-auto flex flex-col md:flex-row items-center gap-4 text-xs text-alabaster/70 leading-relaxed">
            <div className="shrink-0 inline-flex items-center gap-2 text-copper-300 font-bold uppercase tracking-wider text-[11px] border border-copper-400/35 bg-pine-900/50 px-3 py-1.5 rounded-md">
              <ShieldCheck className="w-4 h-4 text-copper-400" />
              <span>18+ Compliance (Alberta)</span>
            </div>
            <p className="flex-1 text-center md:text-left">
              <strong className="text-alabaster/90">AGLC NOTICE:</strong> Under
              Alberta Gaming, Liquor and Cannabis regulations, you must be{" "}
              <strong className="text-alabaster/90">18 years of age or older</strong>{" "}
              to purchase alcoholic beverages. Valid government-issued photo ID is
              required in-store. Please enjoy responsibly.
            </p>
          </div>
        </div>

        {/* Main Footer Grid */}
        <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Brand Column */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <WhitehornEmblem className="w-11 h-11 shrink-0" />
                <div>
                  <span className="disp text-xl text-alabaster font-bold block leading-tight">
                    {STORE_DETAILS.name}
                  </span>
                  <span className="text-[10px] tracking-[0.16em] uppercase text-copper-400 font-semibold">
                    Calgary NE Bottle Shop
                  </span>
                </div>
              </div>
              <p className="text-sm text-alabaster/65 leading-relaxed">
                Your neighbourhood bottle shop in Whitehorn, Calgary NE. Curated
                wines, single malts, imported spirits, and cold craft beer open
                late every day.
              </p>
            </div>

            {/* Categories Column */}
            <div>
              <h4 className="disp text-lg text-alabaster font-semibold mb-4 tracking-wide border-b border-white/10 pb-2">
                Browse Selection
              </h4>
              <ul className="space-y-2.5 text-sm text-alabaster/75">
                {FOOTER_CATEGORIES.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="hover:text-copper-300 transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Hours Column */}
            <div>
              <h4 className="disp text-lg text-alabaster font-semibold mb-4 tracking-wide border-b border-white/10 pb-2">
                Store Hours
              </h4>
              <div className="space-y-3 text-sm text-alabaster/80">
                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-copper-400 mt-0.5 shrink-0" />
                  <div>
                    <div className="font-semibold text-alabaster font-mono text-xs sm:text-sm">
                      {STORE_DETAILS.hours}
                    </div>
                    <div className="text-xs text-alabaster/55 mt-1">
                      Monday through Sunday, open late 365 days a year.
                    </div>
                  </div>
                </div>
                <div className="text-xs text-pine-100 bg-pine-900/70 border border-pine-700/60 p-3 rounded-lg">
                  In-store shopping &amp; walk-in cold beer room open until 2:00 AM
                  nightly.
                </div>
              </div>
            </div>

            {/* Visit Store Column */}
            <div>
              <h4 className="disp text-lg text-alabaster font-semibold mb-4 tracking-wide border-b border-white/10 pb-2">
                Visit Us
              </h4>
              <div className="space-y-3.5 text-sm text-alabaster/80">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-copper-400 mt-0.5 shrink-0" />
                  <div>
                    <div className="text-alabaster font-medium">
                      {STORE_DETAILS.addressLine1}
                    </div>
                    <div className="text-alabaster/70">
                      {STORE_DETAILS.addressLine2}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-copper-400 shrink-0" />
                  <a
                    href={STORE_DETAILS.phoneHref}
                    className="font-mono font-semibold text-alabaster hover:text-copper-300 transition-colors"
                  >
                    {STORE_DETAILS.phoneDisplay}
                  </a>
                </div>

                <div className="pt-1">
                  <a
                    href={STORE_DETAILS.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-copper-300 hover:text-alabaster border border-copper-400/40 hover:border-copper-300 bg-pine-900/40 px-3.5 py-2 rounded-lg transition"
                  >
                    <span>Directions on Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Legal Row */}
          <div className="border-t border-white/10 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-alabaster/55">
            <div>
              © {new Date().getFullYear()} {STORE_DETAILS.name}. All rights
              reserved.
            </div>
            <div className="flex items-center gap-5">
              <Link href="/shop" className="hover:text-alabaster transition">
                Shop
              </Link>
              <Link href="/about" className="hover:text-alabaster transition">
                About
              </Link>
              <Link href="/contact" className="hover:text-alabaster transition">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Back to Top */}
      <button
        type="button"
        aria-label="Back to top"
        title="Back to Top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`fixed z-40 flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-alabaster/95 border border-hairline shadow-md hover:shadow-lg hover:border-copper-400 text-obsidian hover:text-pine-700 transition-all duration-300 active:scale-90 cursor-pointer bottom-20 right-4 sm:bottom-8 sm:right-8 ${
          showBackToTop
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        <ChevronUp className="w-5 h-5" />
      </button>

      {/* Mobile Fixed Bottom Action Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-alabaster/95 backdrop-blur-md border-t border-hairline shadow-[0_-4px_20px_rgba(24,20,16,0.08)] px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom,0px))]">
        <div className="max-w-md mx-auto grid grid-cols-3 gap-2 items-center">
          <Link
            href="/shop"
            className="flex flex-col items-center justify-center py-1.5 px-2 text-obsidian hover:text-pine-700 active:scale-95 transition rounded-lg"
          >
            <Wine className="w-5 h-5 text-copper-600 mb-0.5" />
            <span className="text-[10px] font-bold uppercase tracking-wider">
              Shop
            </span>
          </Link>

          <a
            href={STORE_DETAILS.phoneHref}
            className="flex flex-col items-center justify-center py-1.5 px-2 text-obsidian hover:text-pine-700 active:scale-95 transition rounded-lg"
          >
            <Phone className="w-5 h-5 text-pine-700 mb-0.5" />
            <span className="text-[10px] font-bold uppercase tracking-wider">
              Call Store
            </span>
          </a>

          <a
            href={STORE_DETAILS.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 py-2.5 px-2 bg-pine-700 hover:bg-pine-800 active:scale-95 text-alabaster rounded-lg font-bold text-[11px] uppercase tracking-wider shadow-sm"
          >
            <MapPin className="w-3.5 h-3.5 shrink-0 text-copper-300" />
            <span>Directions</span>
          </a>
        </div>
      </div>
    </>
  );
}
