"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { FEATURED_PRODUCTS, FILTER_CATEGORIES } from "./data";
import { ProductCard } from "./ProductCard";
import { cn } from "@/lib/utils";

export function FeaturedCatalog() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [query, setQuery] = useState<string>("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FEATURED_PRODUCTS.filter((item) => {
      const matchesCat =
        selectedCategory === "all" || item.categorySlug === selectedCategory;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.origin.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.volume.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, query]);

  return (
    <section className="border-b border-hairline bg-stone-ground py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <h2 className="disp text-2xl sm:text-3xl font-bold text-ink">
              Featured In-Store Bottles
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-ink-muted">
              Filter by category or search by bottle, origin, or size.
            </p>
          </div>

          <div className="relative w-full lg:w-80">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-muted" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search bottles or origins..."
              aria-label="Search featured bottles"
              className="w-full rounded-md border border-hairline bg-white pl-9 pr-9 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-juniper-900 focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-ink-muted hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-4 mb-6">
          {FILTER_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setSelectedCategory(cat.slug)}
                className={cn(
                  "shrink-0 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors border",
                  active
                    ? "bg-juniper-900 text-white border-juniper-900"
                    : "bg-white text-ink-muted border-hairline hover:text-ink hover:border-juniper-800"
                )}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filtered.map((product, idx) => (
              <ProductCard
                key={product.slug}
                product={product}
                priority={idx < 4}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-md border border-hairline bg-white p-10 text-center space-y-3">
            <p className="text-base font-semibold text-ink">
              No matching bottles found in this filter.
            </p>
            <p className="text-sm text-ink-muted">
              Try clearing your search or view the full catalogue.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("all");
                setQuery("");
              }}
              className="inline-flex items-center rounded-md bg-juniper-900 text-white px-4 py-2 text-sm font-semibold hover:bg-juniper-800 transition-colors"
            >
              Reset Filters
            </button>
          </div>
        )}

        <div className="mt-10 flex justify-center">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 rounded-md border border-juniper-900 bg-white hover:bg-juniper-900 hover:text-white text-juniper-900 px-6 py-3 text-sm font-semibold transition-colors"
          >
            Explore All Filters &amp; Sorting in Catalogue
          </Link>
        </div>
      </div>
    </section>
  );
}
