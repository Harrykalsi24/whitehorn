"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Clock, MapPin, Menu, Phone, X } from "lucide-react";
import { STORE_INFO } from "./data";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Catalogue" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Visit & Contact" },
] as const;

export function WhitehornEmblem({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-9 w-9 shrink-0", className)}
      aria-hidden="true"
    >
      <rect
        x="1.5"
        y="1.5"
        width="33"
        height="33"
        rx="4"
        fill="#112C26"
        stroke="#B5580A"
        strokeWidth="1.5"
      />
      <path
        d="M9 11.5L13 24.5L18 15L23 24.5L27 11.5"
        stroke="#FFFFFF"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="18" cy="9.5" r="1.5" fill="#E09132" />
    </svg>
  );
}

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  // Move focus into the drawer on open; return it to the menu button on close.
  useEffect(() => {
    if (mobileOpen) {
      wasOpenRef.current = true;
      drawerRef.current
        ?.querySelector<HTMLAnchorElement>("a")
        ?.focus();
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      menuButtonRef.current?.focus();
    }
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-stone-ground/95 backdrop-blur-md">
      {/* Top Store Strip */}
      <div className="bg-juniper-950 text-white border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between text-xs">
          <div className="flex items-center gap-4 min-w-0">
            <span className="inline-flex items-center gap-1.5 text-juniper-100 truncate">
              <MapPin className="h-3.5 w-3.5 text-amber-400 shrink-0" />
              <span className="truncate sm:hidden">4525 52 St NE, Calgary</span>
              <span className="truncate hidden sm:inline">4525 52 St NE, Unit 9, Calgary</span>
            </span>
            <span className="hidden md:inline-flex items-center gap-1.5 text-juniper-200">
              <Clock className="h-3.5 w-3.5 text-amber-400 shrink-0" />
              <span>{STORE_INFO.hours}</span>
            </span>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <a
              href={STORE_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1 text-juniper-200 hover:text-white transition-colors"
            >
              Directions
            </a>
            <a
              href={STORE_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 font-medium text-amber-400 hover:text-white transition-colors"
            >
              <Phone className="h-3.5 w-3.5 shrink-0" />
              <span>{STORE_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-center gap-3 min-w-0 group"
          aria-label={`${STORE_INFO.name} Home`}
        >
          <WhitehornEmblem className="transition-transform duration-200 group-hover:scale-105" />
          <div className="min-w-0">
            <span className="disp block text-base sm:text-lg font-bold text-ink leading-tight truncate">
              Whitehorn&apos;s
            </span>
            <span className="block text-xs text-ink-muted leading-tight truncate">
              Liquor Store · Calgary NE
            </span>
          </div>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-1"
        >
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-3.5 py-2 rounded-md text-sm font-medium transition-colors",
                  active
                    ? "bg-juniper-900 text-white"
                    : "text-ink-muted hover:text-ink hover:bg-stone-surface"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <div className="inline-flex items-center gap-2 rounded-md border border-hairline bg-stone-surface px-3 py-1.5 text-xs font-medium text-ink">
            <Clock className="h-3.5 w-3.5 text-amber-700" />
            <span>Open 10 AM–2 AM</span>
          </div>
          <a
            href={STORE_INFO.phoneHref}
            className="inline-flex items-center gap-2 rounded-md bg-amber-700 hover:bg-amber-600 text-white px-4 py-2 text-sm font-semibold transition-colors"
          >
            <Phone className="h-4 w-4" />
            <span>Call Store</span>
          </a>
        </div>

        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="md:hidden inline-flex items-center justify-center rounded-md border border-hairline bg-stone-surface p-2 text-ink hover:bg-white transition-colors"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          ref={drawerRef}
          className="md:hidden border-t border-hairline bg-stone-surface px-4 py-4 space-y-3"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "px-3.5 py-2.5 rounded-md text-sm font-medium transition-colors",
                    active
                      ? "bg-juniper-900 text-white"
                      : "text-ink hover:bg-stone-ground"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="pt-3 border-t border-hairline grid grid-cols-2 gap-2.5">
            <a
              href={STORE_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-amber-700 text-white px-3 py-2.5 text-sm font-semibold"
            >
              <Phone className="h-4 w-4" />
              <span>Call Store</span>
            </a>
            <a
              href={STORE_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-hairline bg-white text-ink px-3 py-2.5 text-sm font-semibold"
            >
              <MapPin className="h-4 w-4 text-amber-700" />
              <span>Directions</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
