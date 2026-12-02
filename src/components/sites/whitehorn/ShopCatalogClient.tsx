"use client";

import { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { MapPin, Phone, Search, SlidersHorizontal, X } from "lucide-react";
import {
  FEATURED_PRODUCTS,
  FILTER_CATEGORIES,
  STORE_INFO,
  matchesSearch,
} from "./data";
import { ProductCard } from "./ProductCard";
import { cn } from "@/lib/utils";

type SortOption = "featured" | "price-asc" | "price-desc" | "name-asc" | "abv-desc";
type PriceBand = "all" | "under-25" | "25-60" | "over-60";

function parseAbv(abv?: string): number {
  if (!abv) return 0;
  const num = parseFloat(abv.replace(/[^0-9.]/g, ""));
  return Number.isNaN(num) ? 0 : num;
}

export function ShopCatalogClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  // The aisle lives in the URL (?category=...) so a filtered view is
  // shareable and Back from a product page restores the filter. The URL
  // is the source of truth — no state sync needed. Unknown values fall
  // back to "all" instead of an empty shelf.
  const paramCat = searchParams.get("category");
  const category =
    paramCat && FILTER_CATEGORIES.some((c) => c.slug === paramCat)
      ? paramCat
      : "all";

  const [origin, setOrigin] = useState<string>("all");
  const [priceBand, setPriceBand] = useState<PriceBand>("all");
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [query, setQuery] = useState<string>("");

  const selectCategory = (slug: string) => {
    const url = slug === "all" ? pathname : `${pathname}?category=${slug}`;
    router.replace(url, { scroll: false });
  };

  const origins = useMemo(() => {
    const unique = Array.from(new Set(FEATURED_PRODUCTS.map((p) => p.origin)));
    return unique.sort();
  }, []);

  const filtered = useMemo(() => {
    const list = FEATURED_PRODUCTS.filter((p) => {
      if (category !== "all" && p.categorySlug !== category) return false;
      if (origin !== "all" && p.origin !== origin) return false;
      if (inStockOnly && !p.inStock) return false;
      if (priceBand === "under-25" && p.price >= 25) return false;
      if (priceBand === "25-60" && (p.price < 25 || p.price > 60)) return false;
      if (priceBand === "over-60" && p.price <= 60) return false;
      if (!matchesSearch(p, query)) return false;
      return true;
    });

    const sorted = [...list];
    if (sortBy === "price-asc") sorted.sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") sorted.sort((a, b) => b.price - a.price);
    if (sortBy === "name-asc") sorted.sort((a, b) => a.name.localeCompare(b.name));
    if (sortBy === "abv-desc")
      sorted.sort((a, b) => parseAbv(b.abv) - parseAbv(a.abv));
    return sorted;
  }, [category, origin, priceBand, inStockOnly, sortBy, query]);

  const resetAll = () => {
    setOrigin("all");
    setPriceBand("all");
    setInStockOnly(false);
    setSortBy("featured");
    setQuery("");
    router.replace(pathname, { scroll: false });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
      {/* Search + Sort Bar */}
      <div className="rounded-md border border-hairline bg-white p-4 sm:p-5 mb-8 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by bottle, category, origin, or tasting notes..."
            aria-label="Search product catalogue"
            className="w-full rounded-md border border-hairline bg-stone-ground pl-10 pr-10 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-juniper-900 focus:bg-white focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted hover:text-ink"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="inline-flex items-center gap-2 text-sm text-ink">
            <SlidersHorizontal className="h-4 w-4 text-ink-muted" />
            <span className="font-medium">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="rounded-md border border-hairline bg-stone-ground px-3 py-2 text-sm font-medium text-ink focus:border-juniper-900 focus:outline-none"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name-asc">Name: A to Z</option>
              <option value="abv-desc">ABV: Highest First</option>
            </select>
          </label>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Sidebar Filters */}
        <aside className="lg:col-span-3 space-y-6 rounded-md border border-hairline bg-white p-5">
          <div>
            <h2 className="disp text-base font-bold text-ink mb-3">Aisle</h2>
            <div className="flex flex-wrap lg:flex-col gap-1.5">
              {FILTER_CATEGORIES.map((cat) => {
                const active = category === cat.slug;
                return (
                  <button
                    key={cat.slug}
                    type="button"
                    aria-pressed={active}
                    onClick={() => selectCategory(cat.slug)}
                    className={cn(
                      "flex items-center justify-between rounded-md px-3 py-2 text-sm font-medium transition-colors text-left",
                      active
                        ? "bg-juniper-900 text-white"
                        : "text-ink-muted hover:text-ink hover:bg-stone-ground"
                    )}
                  >
                    <span>{cat.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-4 border-t border-hairline">
            <label
              htmlFor="origin-filter"
              className="disp block text-sm font-bold text-ink mb-2"
            >
              Origin
            </label>
            <select
              id="origin-filter"
              value={origin}
              onChange={(e) => setOrigin(e.target.value)}
              className="w-full rounded-md border border-hairline bg-stone-ground px-3 py-2 text-sm text-ink focus:border-juniper-900 focus:outline-none"
            >
              <option value="all">All Origins</option>
              {origins.map((orig) => (
                <option key={orig} value={orig}>
                  {orig}
                </option>
              ))}
            </select>
          </div>

          <div className="pt-4 border-t border-hairline">
            <h3 className="disp text-sm font-bold text-ink mb-2">Price Range (CAD)</h3>
            <div className="space-y-1.5">
              {(
                [
                  ["all", "Any Price"],
                  ["under-25", "Under $25"],
                  ["25-60", "$25 – $60"],
                  ["over-60", "Over $60"],
                ] as const
              ).map(([val, label]) => (
                <button
                  key={val}
                  type="button"
                  aria-pressed={priceBand === val}
                  onClick={() => setPriceBand(val)}
                  className={cn(
                    "w-full rounded-md px-3 py-2 text-sm font-medium text-left transition-colors",
                    priceBand === val
                      ? "bg-amber-700 text-white"
                      : "text-ink-muted hover:text-ink hover:bg-stone-ground"
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-hairline flex items-center justify-between">
            <label className="inline-flex items-center gap-2 text-sm font-medium text-ink cursor-pointer">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="h-4 w-4 rounded border-hairline accent-juniper-900"
              />
              <span>In stock only</span>
            </label>
            <button
              type="button"
              onClick={resetAll}
              className="text-xs font-semibold text-amber-700 hover:underline"
            >
              Reset
            </button>
          </div>

          {/* Direct Store Hold Card */}
          <div className="pt-4 border-t border-hairline space-y-2.5">
            <p className="text-sm font-semibold text-ink">
              Looking for a specific bottle?
            </p>
            <p className="text-sm text-ink-muted">
              Call our 52 Street NE counter to check shelf availability.
            </p>
            <div className="flex flex-col gap-2 pt-1">
              <a
                href={STORE_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-juniper-900 hover:bg-juniper-800 text-white px-3.5 py-2.5 text-sm font-semibold transition-colors"
              >
                <Phone className="h-4 w-4" />
                <span>{STORE_INFO.phoneDisplay}</span>
              </a>
              <a
                href={STORE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-hairline bg-stone-ground hover:bg-white text-ink px-3.5 py-2.5 text-sm font-semibold transition-colors"
              >
                <MapPin className="h-4 w-4 text-amber-700" />
                <span>Directions</span>
              </a>
            </div>
          </div>
        </aside>

        {/* Results Grid */}
        <div className="lg:col-span-9">
          <div className="flex items-center justify-between mb-4">
            <h2 className="disp text-lg font-bold text-ink">
              Showing {filtered.length} of {FEATURED_PRODUCTS.length} bottles
            </h2>
          </div>

          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {filtered.map((product, idx) => (
                <ProductCard
                  key={product.slug}
                  product={product}
                  priority={idx < 3}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-md border border-hairline bg-white p-12 text-center space-y-3">
              <p className="disp text-lg font-bold text-ink">
                No bottles match those filters
              </p>
              <p className="text-sm text-ink-muted">
                Clear one or more filters to view the full Whitehorn&apos;s selection.
              </p>
              <button
                type="button"
                onClick={resetAll}
                className="inline-flex items-center rounded-md bg-juniper-900 text-white px-5 py-2.5 text-sm font-semibold hover:bg-juniper-800 transition-colors"
              >
                Show All {FEATURED_PRODUCTS.length} Bottles
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
