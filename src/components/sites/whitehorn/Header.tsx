"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Clock, MapPin, Menu, Phone, X } from "lucide-react";

export interface HeaderProps {
  className?: string;
}

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

const STORE_CONTACT = {
  name: "Whitehorn's",
  subtitle: "Liquor Store · Calgary NE",
  addressShort: "4525 52 Street NE, Unit 9",
  hoursBadge: "10 AM–2 AM",
  hoursFull: "10:00 AM – 2:00 AM daily",
  phoneDisplay: "(403) 568-1551",
  phoneHref: "tel:+14035681551",
  mapsUrl: "https://maps.app.goo.gl/q1tyEWsur1xp2ffg7",
} as const;

export function WhitehornEmblem({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="1.5"
        y="1.5"
        width="41"
        height="41"
        rx="10"
        className="fill-pine-800 stroke-copper-400/60"
        strokeWidth="1.5"
      />
      <path
        d="M11 28L17.5 14.5L22 22.5L26.5 14.5L33 28"
        className="stroke-copper-300"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M13 31.5H31"
        className="stroke-copper-500"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <circle cx="22" cy="11.5" r="1.75" className="fill-copper-400" />
    </svg>
  );
}

export function Header({ className = "" }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className={className}>
      {/* Top Info Strip */}
      <div className="bg-pine-900 text-alabaster/90 text-xs py-1.5 px-4 sm:px-6 lg:px-8 border-b border-pine-800">
        <div className="max-w-[1440px] w-full mx-auto flex justify-between items-center gap-3">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-2 font-medium text-[11px] sm:text-xs">
              <span className="w-2 h-2 rounded-full bg-copper-400 animate-pulse" />
              <span>Open daily</span>
              <span className="font-mono text-copper-300">{STORE_CONTACT.hoursBadge}</span>
            </span>
            <a
              href={STORE_CONTACT.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-1.5 text-alabaster/75 hover:text-copper-300 transition text-xs"
            >
              <MapPin className="w-3.5 h-3.5 text-copper-400 shrink-0" />
              <span>{STORE_CONTACT.addressShort}, Calgary, AB</span>
            </a>
          </div>

          <a
            href={STORE_CONTACT.phoneHref}
            className="inline-flex items-center gap-1.5 text-alabaster hover:text-copper-300 font-semibold transition text-[11px] sm:text-xs"
            title="Call Whitehorn's Liquor Store"
          >
            <Phone className="w-3 h-3 text-copper-400 shrink-0" />
            <span className="font-mono">{STORE_CONTACT.phoneDisplay}</span>
          </a>
        </div>
      </div>

      {/* Main Sticky Navigation */}
      <header className="sticky top-0 z-50 bg-alabaster/92 backdrop-blur-xl border-b border-hairline shadow-[0_1px_12px_rgba(24,20,16,0.05)]">
        <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="flex items-center gap-3 group shrink-0"
            aria-label="Whitehorn's Liquor Store Home"
          >
            <WhitehornEmblem className="w-10 h-10 sm:w-11 sm:h-11 transition-transform duration-200 group-hover:scale-105" />
            <div className="flex flex-col">
              <span className="disp text-xl sm:text-2xl leading-none text-obsidian font-bold group-hover:text-pine-700 transition-colors">
                {STORE_CONTACT.name}
              </span>
              <span className="text-[9px] sm:text-[10px] tracking-[0.18em] uppercase font-semibold text-copper-600 mt-1">
                {STORE_CONTACT.subtitle}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative text-xs font-bold tracking-[0.12em] uppercase py-1.5 transition-colors ${
                    isActive
                      ? "text-pine-700"
                      : "text-umber hover:text-obsidian"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full transition-all duration-200 ${
                      isActive ? "bg-copper-500 opacity-100" : "bg-copper-400/60 opacity-0"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5">
            <div className="hidden xl:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-pine-50 border border-pine-100 text-pine-800 text-xs font-medium">
              <Clock className="w-3.5 h-3.5 text-copper-600 shrink-0" />
              <span className="font-mono text-[11px] font-semibold">
                {STORE_CONTACT.hoursBadge}
              </span>
            </div>

            <a
              href={STORE_CONTACT.phoneHref}
              className="inline-flex items-center justify-center gap-2 px-3.5 sm:px-4 py-2 bg-pine-700 hover:bg-pine-800 active:scale-[0.98] text-alabaster text-xs font-semibold rounded-lg transition shadow-sm min-h-[38px]"
            >
              <Phone className="w-3.5 h-3.5 text-copper-300 shrink-0" />
              <span className="hidden sm:inline font-mono">
                {STORE_CONTACT.phoneDisplay}
              </span>
              <span className="sm:hidden">Call</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden w-9 h-9 flex items-center justify-center text-obsidian hover:text-pine-700 bg-stone/80 hover:bg-stone border border-hairline rounded-lg active:scale-95 transition"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="w-4 h-4" />
              ) : (
                <Menu className="w-4 h-4" strokeWidth={2.2} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-hairline bg-alabaster px-4 py-4 space-y-2 shadow-lg">
            <nav className="space-y-1" aria-label="Mobile navigation">
              {NAV_LINKS.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between py-2.5 px-3 rounded-lg text-xs font-bold tracking-[0.1em] uppercase transition ${
                      isActive
                        ? "bg-pine-50 text-pine-800 border border-pine-100"
                        : "text-obsidian hover:bg-stone/70"
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-copper-500" />
                    )}
                  </Link>
                );
              })}
            </nav>

            <div className="pt-3 mt-2 border-t border-hairline flex flex-col gap-2 text-xs text-umber">
              <div className="flex items-center gap-2 px-2">
                <Clock className="w-3.5 h-3.5 text-copper-600 shrink-0" />
                <span>Open {STORE_CONTACT.hoursFull}</span>
              </div>
              <a
                href={STORE_CONTACT.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-2 text-pine-700 font-medium hover:underline"
              >
                <MapPin className="w-3.5 h-3.5 text-copper-600 shrink-0" />
                <span>{STORE_CONTACT.addressShort}, Calgary, AB</span>
              </a>
            </div>
          </div>
        )}
      </header>
    </div>
  );
}
