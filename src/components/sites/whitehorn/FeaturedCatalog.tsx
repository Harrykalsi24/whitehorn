"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search, X } from "lucide-react";
import {
  FEATURED_PRODUCTS,
  FILTER_CATEGORIES,
} from "@/components/sites/whitehorn/data";
import { ProductCard } from "@/components/sites/whitehorn/ProductCard";

export function FeaturedCatalog() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const activeCategories = useMemo(() => {
    const presentSlugs = new Set(FEATURED_PRODUCTS.map((p) => p.categorySlug));
    return FILTER_CATEGORIES.filter(
      (cat) => cat.slug === "all" || presentSlugs.has(cat.slug)
    );
  }, []);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FEATURED_PRODUCTS.filter((product) => {
      const matchesCat =
        selectedCategory === "all" || product.categorySlug === selectedCategory;
      const matchesSearch =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q) ||
        product.origin.toLowerCase().includes(q) ||
        (product.region && product.region.toLowerCase().includes(q));
      return matchesCat && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-copper-600">
            Curated Selection
          </div>
          <h2 className="disp mt-1 text-2xl font-semibold text-obsidian sm:text-3xl lg:text-4xl">
            Featured on the Shelf
          </h2>
        </div>

        <Link
          href="/shop"
          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-pine-800 transition hover:text-copper-600"
        >
          <span>Shop All Bottles</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Filter & Search Bar */}
      <div className="mb-7 flex flex-col gap-4 border-b border-hairline pb-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {activeCategories.map((cat) => {
            const isActive = selectedCategory === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setSelectedCategory(cat.slug)}
                className={`min-h-[36px] cursor-pointer rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider transition active:scale-[0.98] ${
                  isActive
                    ? "bg-pine-800 text-white shadow-xs"
                    : "border border-hairline bg-white text-obsidian hover:border-copper-500/60 hover:text-pine-800"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full shrink-0 lg:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-umber" />
          <input
            type="text"
            placeholder="Search featured bottles..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search featured bottles"
            className="min-h-[38px] w-full rounded-full border border-hairline bg-white py-1.5 pl-9 pr-8 text-xs text-obsidian placeholder:text-umber/70 focus:border-copper-500 focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer text-umber hover:text-obsidian"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Grid */}
      {filteredProducts.length === 0 ? (
        <div className="rounded-sm border border-hairline bg-white p-10 text-center">
          <p className="text-sm text-umber">
            No featured bottles match your current filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("all");
              setSearchQuery("");
            }}
            className="mt-3 cursor-pointer text-xs font-bold uppercase tracking-wider text-pine-800 underline underline-offset-4 hover:text-copper-600"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.map((product, index) => (
            <ProductCard
              key={product.slug}
              product={product}
              priority={index < 4}
            />
          ))}
        </div>
      )}
    </section>
  );
}
