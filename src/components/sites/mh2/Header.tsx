"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MapPin, Menu, Phone, Truck, X } from "lucide-react";
import { STORE_INFO } from "./data";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Shop Catalog", href: "/shop" },
  { label: "Pickup & Delivery", href: "/delivery" },
  { label: "About Store", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-cellar-charcoal text-[#D9D2C6] text-xs py-1.5 px-4 sm:px-6 lg:px-8 xl:px-10 border-b border-white/10">
        <div className="max-w-[1680px] w-full mx-auto flex justify-between items-center gap-2">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 font-medium text-[11px] sm:text-xs">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Open daily {STORE_INFO.hours}
            </span>
            <span className="hidden md:inline-flex items-center gap-1 text-[#CFC7B8] text-xs">
              <MapPin className="w-3.5 h-3.5 text-gold-500" />
              {STORE_INFO.addressLine1}, Calgary, AB
            </span>
          </div>
          <div className="flex items-center gap-3">
            <a
              href={STORE_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 text-white font-semibold hover:text-gold-400 transition text-[11px] sm:text-xs min-h-[32px] cursor-pointer"
              title="Call MH2 Liquor Store"
            >
              <Phone className="w-3 h-3 text-gold-500" />
              <span>{STORE_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Sticky Navigation Header */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-[#14100E]/85 border-b border-white/[0.08] shadow-md transition-all duration-200">
        <div className="max-w-[1680px] w-full mx-auto px-3.5 sm:px-6 lg:px-8 xl:px-10 py-2.5 sm:py-3 flex items-center justify-between gap-3">
          <Link
            className="flex items-center gap-2 sm:gap-2.5 group shrink-0"
            href="/"
          >
            <div
              className="relative shrink-0 select-none overflow-hidden rounded-full group-hover:scale-105 transition-transform sm:w-[44px] sm:h-[44px]"
              style={{ width: 40, height: 40 }}
              aria-label="Liquor MH Brand Logo"
            >
              <Image
                alt="Liquor MH Logo"
                src="/sites/mh2/logo.png"
                width={80}
                height={80}
                className="w-full h-full object-cover rounded-full"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="disp text-base sm:text-xl md:text-2xl leading-none text-white font-bold tracking-tight group-hover:text-gold-300 transition">
                {STORE_INFO.name}
              </span>
              <span className="text-[8px] sm:text-[9px] md:text-[10px] tracking-widest uppercase font-semibold text-gold-400 mt-0.5">
                {STORE_INFO.tagline}
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  className={`text-xs font-bold tracking-wider uppercase py-1 transition border-b-2 ${
                    isActive
                      ? "text-gold-400 border-gold-500"
                      : "text-zinc-300 hover:text-white border-transparent hover:border-gold-500/50"
                  }`}
                  href={link.href}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-2.5">
            <a
              href={STORE_INFO.uberEatsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-3 sm:px-3.5 py-1.5 sm:py-2 bg-wine-700 hover:bg-wine-600 active:scale-95 text-white text-[11px] sm:text-xs font-bold tracking-wider uppercase rounded-md transition shadow-sm min-h-[36px] border border-wine-500/30"
            >
              <Truck className="w-3.5 h-3.5 text-gold-400 shrink-0" />
              <span>Uber Eats</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden w-9 h-9 flex items-center justify-center text-white hover:text-gold-400 bg-white/10 hover:bg-white/15 border border-gold-500/40 rounded-md active:scale-95 transition focus:outline-none focus:ring-2 focus:ring-gold-500/50"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="w-4 h-4 text-white" />
              ) : (
                <Menu className="w-4 h-4 text-white" strokeWidth={2.5} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-white/10 bg-[#14100E]/95 px-4 py-3 space-y-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2.5 px-2 text-xs font-bold tracking-wider uppercase text-zinc-200 hover:text-gold-400 border-b border-white/5 last:border-b-0 transition"
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </header>
    </>
  );
}
