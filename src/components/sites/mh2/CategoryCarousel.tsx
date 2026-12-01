"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { BROWSE_CATEGORIES } from "./data";

export function CategoryCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollButtons = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };

  const scrollBy = (delta: number) => {
    scrollRef.current?.scrollBy({ left: delta, behavior: "smooth" });
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="relative">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="text-[11px] sm:text-xs font-bold tracking-widest uppercase text-gold-700">
              Curated Departments
            </div>
            <h2 className="disp text-2xl sm:text-3xl font-bold text-cellar-charcoal">
              Browse By Category
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <Link
              className="hidden sm:inline-flex items-center gap-1 text-xs font-bold text-wine-700 hover:text-wine-800 transition mr-2"
              href="/shop"
            >
              <span>All Catalog</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <button
              type="button"
              disabled={!canScrollLeft}
              onClick={() => scrollBy(-280)}
              aria-label="Previous categories"
              className={`w-9 h-9 rounded-full flex items-center justify-center border transition ${
                canScrollLeft
                  ? "bg-white border-cellar-border text-cellar-charcoal hover:border-gold-600 hover:text-wine-700 shadow-2xs cursor-pointer"
                  : "bg-stone-100 border-stone-200 text-stone-300 cursor-not-allowed"
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              disabled={!canScrollRight}
              onClick={() => scrollBy(280)}
              aria-label="Next categories"
              className={`w-9 h-9 rounded-full flex items-center justify-center border transition ${
                canScrollRight
                  ? "bg-white border-cellar-border text-cellar-charcoal hover:border-gold-600 hover:text-wine-700 shadow-2xs cursor-pointer"
                  : "bg-stone-100 border-stone-200 text-stone-300 cursor-not-allowed"
              }`}
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          onScroll={updateScrollButtons}
          className="flex items-stretch gap-3 sm:gap-4 overflow-x-auto scrollbar-none scroll-smooth pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 snap-x snap-mandatory"
        >
          {BROWSE_CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              className={`group flex-shrink-0 w-[190px] sm:w-[220px] p-3.5 sm:p-4 rounded-md bg-gradient-to-br ${cat.gradient} border border-cellar-border ${cat.hoverBorder} shadow-2xs hover:shadow-md transition-all duration-200 flex flex-col justify-between snap-start active:scale-98`}
              href={`/shop?category=${cat.slug}`}
            >
              <div className="flex items-start justify-between gap-2 mb-3">
                <span className="text-2xl sm:text-3xl filter drop-shadow-xs group-hover:scale-110 transition-transform duration-200">
                  {cat.emoji}
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/90 text-cellar-muted border border-cellar-border/60">
                  {cat.count} {cat.count === 1 ? "Bottle" : "Bottles"}
                </span>
              </div>
              <div>
                <h3
                  className={`disp text-base sm:text-lg font-bold ${cat.titleColor} group-hover:text-wine-700 transition leading-snug truncate`}
                >
                  {cat.name}
                </h3>
                <div className="flex items-center justify-between text-[11px] font-semibold text-cellar-muted group-hover:text-wine-700 mt-1">
                  <span>Explore</span>
                  <ArrowRight className="w-3 h-3" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
