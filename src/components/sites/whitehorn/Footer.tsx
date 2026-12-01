"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp, Clock, ExternalLink, MapPin, Phone, ShieldCheck } from "lucide-react";
import { BROWSE_CATEGORIES, STORE_INFO } from "./data";
import { WhitehornEmblem } from "./Header";
import { cn } from "@/lib/utils";

export interface FooterProps {
  className?: string;
}

export function Footer({ className }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      className={cn(
        "bg-juniper-950 text-white border-t border-white/10 pb-20 lg:pb-0",
        className
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* AGLC Compliance Banner */}
        <div className="mb-10 rounded-md border border-white/15 bg-juniper-900/70 px-4 py-3.5 flex items-start sm:items-center gap-3 text-sm text-juniper-100">
          <ShieldCheck className="h-5 w-5 text-amber-400 shrink-0 mt-0.5 sm:mt-0" />
          <p>
            <strong className="text-white">AGLC 18+ Notice:</strong> Must be 18 years of age or
            older to purchase alcohol in Alberta. Valid government-issued photo ID is required in
            store.
          </p>
        </div>

        {/* 4-Column Editorial Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Brand */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <WhitehornEmblem />
              <div>
                <span className="disp block text-lg font-bold text-white leading-tight">
                  {STORE_INFO.name}
                </span>
                <span className="block text-xs text-juniper-200">
                  52 Street NE · Calgary, AB
                </span>
              </div>
            </Link>
            <p className="text-sm text-juniper-200 leading-relaxed max-w-xs">
              Independent neighbourhood bottle shop serving Whitehorn, Temple, and Northeast Calgary
              with champagne, spirits, wine, cold beer, and mixers.
            </p>
          </div>

          {/* Column 2: Navigate */}
          <div>
            <h2 className="disp text-sm font-semibold text-white mb-4">Storefront</h2>
            <ul className="space-y-2.5 text-sm text-juniper-200">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/shop" className="hover:text-white transition-colors">
                  Full Catalogue
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Whitehorn&apos;s
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Location &amp; Hours
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Aisles */}
          <div>
            <h2 className="disp text-sm font-semibold text-white mb-4">Aisles</h2>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-juniper-200">
              {BROWSE_CATEGORIES.slice(0, 8).map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/shop?category=${cat.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Visit & Hours */}
          <div className="space-y-3">
            <h2 className="disp text-sm font-semibold text-white mb-4">Visit Us</h2>
            <div className="flex items-start gap-2.5 text-sm text-juniper-200">
              <MapPin className="h-4 w-4 text-amber-400 shrink-0 mt-1" />
              <span>{STORE_INFO.fullAddress}</span>
            </div>
            <div className="flex items-center gap-2.5 text-sm">
              <Phone className="h-4 w-4 text-amber-400 shrink-0" />
              <a
                href={STORE_INFO.phoneHref}
                className="font-medium text-white hover:text-amber-400 transition-colors"
              >
                {STORE_INFO.phoneDisplay}
              </a>
            </div>
            <div className="flex items-center gap-2.5 text-sm text-juniper-200">
              <Clock className="h-4 w-4 text-amber-400 shrink-0" />
              <span>{STORE_INFO.hours}</span>
            </div>
            <a
              href={STORE_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1.5 rounded-md border border-white/20 bg-juniper-900 hover:bg-juniper-800 px-3.5 py-2 text-sm font-medium text-white transition-colors"
            >
              <span>Google Maps Directions</span>
              <ExternalLink className="h-3.5 w-3.5 text-amber-400" />
            </a>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-juniper-200">
          <p>
            © {new Date().getFullYear()} {STORE_INFO.name}. All rights reserved. Please enjoy
            responsibly.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 rounded-md border border-white/20 px-3 py-1.5 text-xs font-medium text-white hover:bg-white/10 transition-colors"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span>Back to top</span>
          </button>
        </div>
      </div>

      {/* Mobile Sticky Quick-Action Bar */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 border-t border-white/15 bg-juniper-950/95 backdrop-blur-md px-3 py-2 grid grid-cols-3 gap-2">
        <Link
          href="/shop"
          className="inline-flex items-center justify-center rounded-md bg-white/10 py-2.5 text-xs font-semibold text-white"
        >
          Catalogue
        </Link>
        <a
          href={STORE_INFO.phoneHref}
          className="inline-flex items-center justify-center gap-1.5 rounded-md bg-amber-700 py-2.5 text-xs font-semibold text-white"
        >
          <Phone className="h-3.5 w-3.5" />
          <span>Call</span>
        </a>
        <a
          href={STORE_INFO.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 rounded-md bg-white/10 py-2.5 text-xs font-semibold text-white"
        >
          <MapPin className="h-3.5 w-3.5 text-amber-400" />
          <span>Directions</span>
        </a>
      </div>
    </footer>
  );
}
