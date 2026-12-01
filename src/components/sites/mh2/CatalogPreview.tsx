"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight, Search, Star, X } from "lucide-react";
import { FEATURED_PRODUCTS, FILTER_CATEGORIES } from "./data";

export function CatalogPreview() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const pillsRef = useRef<HTMLDivElement>(null);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FEATURED_PRODUCTS.filter((p) => {
      const matchesCat =
        selectedCategory === "all" || p.categorySlug === selectedCategory;
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.origin.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const scrollCategoriesRight = () => {
    pillsRef.current?.scrollBy({ left: 220, behavior: "smooth" });
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-6">
        <div className="text-[11px] sm:text-xs font-bold tracking-widest uppercase text-gold-700 mb-1">
          Browse Cellar Bottles
        </div>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <h2 className="disp text-2xl sm:text-4xl font-bold text-cellar-charcoal">
            Our Cellar &amp; Bottle Shop
          </h2>
          <Link
            className="text-xs font-bold text-wine-700 hover:text-wine-800 transition flex items-center gap-1"
            href="/shop"
          >
            <span>View All Bottles</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      <div className="space-y-6">
        {/* Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-cellar-border pb-4">
          <div className="relative flex-1 min-w-0 flex items-center">
            <div
              ref={pillsRef}
              className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-1 scrollbar-none px-2 sm:px-10 touch-pan-x scroll-smooth w-full"
            >
              {FILTER_CATEGORIES.map((cat) => {
                const isActive = selectedCategory === cat.slug;
                return (
                  <button
                    key={cat.slug}
                    type="button"
                    onClick={() => setSelectedCategory(cat.slug)}
                    className={`min-h-[38px] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition whitespace-nowrap active:scale-95 shrink-0 cursor-pointer ${
                      isActive
                        ? "bg-wine-700 text-white shadow-xs"
                        : "bg-white border border-cellar-border text-cellar-charcoal hover:bg-wine-50"
                    }`}
                  >
                    {cat.label}
                    {cat.count !== undefined ? ` (${cat.count})` : ""}
                  </button>
                );
              })}
            </div>

            <div className="hidden sm:flex absolute right-0 top-0 bottom-0 z-10 items-center pl-3 bg-gradient-to-l from-[#F8F5EF] via-[#F8F5EF]/95 to-transparent">
              <button
                type="button"
                onClick={scrollCategoriesRight}
                className="w-7 h-7 rounded-full bg-white border border-cellar-border shadow-md flex items-center justify-center text-cellar-charcoal hover:text-wine-700 hover:border-gold-500 transition active:scale-95 cursor-pointer"
                aria-label="Scroll categories right"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="relative w-full lg:w-64 shrink-0">
            <Search className="w-3.5 h-3.5 text-cellar-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder="Filter bottles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-8 pr-8 py-1.5 text-base sm:text-xs bg-white border border-cellar-border rounded-full focus:outline-none focus:border-gold-600 text-cellar-charcoal min-h-[40px] sm:min-h-[36px]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear filter"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-cellar-muted hover:text-cellar-charcoal cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="bg-white border border-cellar-border rounded-sm p-8 text-center">
            <p className="text-sm text-cellar-muted">
              No featured bottles match your filter.{" "}
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("all");
                  setSearchQuery("");
                }}
                className="text-wine-700 font-bold underline cursor-pointer"
              >
                Reset filters
              </button>{" "}
              or browse the{" "}
              <Link href="/shop" className="text-wine-700 font-bold underline">
                full catalog
              </Link>
              .
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
            {filteredProducts.map((product) => (
              <div key={product.slug} className="h-full">
                <div className="product-card group flex flex-col bg-white border border-cellar-border hover:border-gold-600 rounded-sm overflow-hidden h-full transition duration-200 shadow-2xs hover:shadow-md">
                  <Link
                    className="relative h-44 sm:h-56 w-full flex items-center justify-center p-3 sm:p-4 overflow-hidden cursor-pointer"
                    style={{ backgroundColor: product.cardBg }}
                    href={`/shop/${product.slug}`}
                  >
                    <div className="absolute top-2 right-2 sm:top-2.5 sm:right-2.5 bg-white/95 backdrop-blur-xs px-2 py-0.5 rounded-full text-[10px] sm:text-[11px] font-bold text-cellar-charcoal flex items-center gap-1 shadow-xs z-30 border border-black/5 whitespace-nowrap shrink-0 pointer-events-none">
                      <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                      <span className="shrink-0 leading-none">
                        {product.rating}
                      </span>
                    </div>
                    <div className="relative w-full h-full flex items-center justify-center">
                      <Image
                        alt={product.name}
                        src={product.image}
                        width={160}
                        height={200}
                        className="bottle-img max-h-36 sm:max-h-48 w-auto object-contain drop-shadow-md group-hover:scale-105 transition-all duration-300 relative z-0"
                      />
                    </div>
                  </Link>

                  <div className="p-3 sm:p-4 flex-1 flex flex-col justify-between bg-white">
                    <div>
                      <div className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-gold-700 mb-1 flex items-center justify-between">
                        <span className="truncate">{product.category}</span>
                        <span className="text-cellar-muted font-normal lowercase ml-1 shrink-0 text-[10px]">
                          {product.volume}
                        </span>
                      </div>
                      <Link className="block" href={`/shop/${product.slug}`}>
                        <h3 className="disp text-sm sm:text-base font-bold text-cellar-charcoal leading-snug group-hover:text-wine-700 transition line-clamp-2 min-h-[2.5rem] sm:min-h-[2.75rem]">
                          {product.name}
                        </h3>
                      </Link>
                      <div className="text-[11px] text-cellar-muted mt-1 flex items-center gap-1.5 truncate">
                        <span className="truncate">{product.origin}</span>
                        <span>•</span>
                        <span className="font-mono text-[10px] shrink-0">
                          {product.abv}
                        </span>
                      </div>
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-cellar-border/60 flex items-center justify-between gap-2">
                      <div>
                        <div className="text-[9px] sm:text-[10px] text-cellar-muted uppercase font-medium">
                          Price
                        </div>
                        <div className="text-sm sm:text-base font-bold text-wine-800">
                          ${product.price.toFixed(2)}
                        </div>
                      </div>
                      <Link
                        className="min-h-[36px] sm:min-h-[38px] px-2.5 sm:px-3 py-1.5 rounded-sm text-[10px] sm:text-xs font-bold tracking-wider uppercase transition flex items-center gap-1 bg-cellar-cream hover:bg-wine-700 hover:text-white text-cellar-charcoal border border-cellar-border hover:border-wine-700 active:scale-98"
                        href={`/shop/${product.slug}`}
                      >
                        <span>View</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="pt-4 text-center">
          <Link
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-cellar-charcoal hover:bg-wine-700 text-white font-bold text-xs uppercase tracking-widest rounded-sm transition shadow-sm active:scale-98"
            href="/shop"
          >
            <span>View All Bottles</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
