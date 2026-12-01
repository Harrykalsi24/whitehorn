"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Check,
  ChevronRight,
  Clock,
  MapPin,
  Phone,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import {
  FEATURED_PRODUCTS,
  FILTER_CATEGORIES,
  STORE_INFO,
} from "./data";
import { ProductCard } from "./ProductCard";

type SortOption =
  | "featured"
  | "price-asc"
  | "price-desc"
  | "name-asc"
  | "abv-desc";
type PriceRange = "all" | "under-25" | "25-60" | "over-60";

const PRICE_OPTIONS: ReadonlyArray<{ id: PriceRange; label: string }> = [
  { id: "all", label: "All Prices" },
  { id: "under-25", label: "Under $25" },
  { id: "25-60", label: "$25 – $60" },
  { id: "over-60", label: "$60+" },
];

function parseAbv(abv: string): number {
  const num = Number.parseFloat(abv.replace("%", ""));
  return Number.isFinite(num) ? num : 0;
}

export function ShopCatalogClient() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category") ?? "all";

  const [prevCategoryParam, setPrevCategoryParam] = useState(categoryParam);
  const [selectedCategory, setSelectedCategory] = useState(categoryParam);
  const [selectedOrigin, setSelectedOrigin] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [priceRange, setPriceRange] = useState<PriceRange>("all");
  const [inStockOnly, setInStockOnly] = useState(true);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  if (prevCategoryParam !== categoryParam) {
    setPrevCategoryParam(categoryParam);
    setSelectedCategory(categoryParam);
  }

  const origins = useMemo(() => {
    const unique = Array.from(
      new Set(FEATURED_PRODUCTS.map((p) => p.origin))
    ).sort((a, b) => a.localeCompare(b));
    return ["all", ...unique];
  }, []);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = FEATURED_PRODUCTS.filter((p) => {
      const matchesCat =
        selectedCategory === "all" || p.categorySlug === selectedCategory;
      const matchesOrigin =
        selectedOrigin === "all" || p.origin === selectedOrigin;
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.origin.toLowerCase().includes(q) ||
        p.volume.toLowerCase().includes(q) ||
        (p.region?.toLowerCase().includes(q) ?? false) ||
        (p.tastingNotes?.toLowerCase().includes(q) ?? false);
      const matchesPrice =
        priceRange === "all" ||
        (priceRange === "under-25" && p.price < 25) ||
        (priceRange === "25-60" && p.price >= 25 && p.price <= 60) ||
        (priceRange === "over-60" && p.price > 60);
      const matchesStock = !inStockOnly || p.inStock !== false;
      return (
        matchesCat &&
        matchesOrigin &&
        matchesSearch &&
        matchesPrice &&
        matchesStock
      );
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.price - a.price);
    }
    if (sortBy === "name-asc") {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    if (sortBy === "abv-desc") {
      return [...list].sort((a, b) => parseAbv(b.abv) - parseAbv(a.abv));
    }
    return list;
  }, [
    selectedCategory,
    selectedOrigin,
    searchQuery,
    sortBy,
    priceRange,
    inStockOnly,
  ]);

  const hasActiveFilters =
    selectedCategory !== "all" ||
    selectedOrigin !== "all" ||
    searchQuery.trim() !== "" ||
    priceRange !== "all" ||
    !inStockOnly;

  const resetFilters = () => {
    setSelectedCategory("all");
    setSelectedOrigin("all");
    setSearchQuery("");
    setSortBy("featured");
    setPriceRange("all");
    setInStockOnly(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
      {/* Header & Breadcrumb */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-hairline pb-6">
        <div className="space-y-2">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-[11px] font-semibold tracking-widest uppercase text-copper-700"
          >
            <Link href="/" className="hover:text-pine-700 transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3 h-3 text-umber" />
            <span className="text-obsidian">Shop Catalog</span>
          </nav>
          <h1 className="disp text-3xl sm:text-4xl lg:text-5xl font-semibold text-obsidian">
            Cellar &amp; Bottle Shop
          </h1>
          <p className="text-sm text-umber max-w-2xl leading-relaxed">
            Browse chilled wines, grower Champagnes, spirits, beers, and mixers
            at {STORE_INFO.name} in Calgary NE. Call ahead to confirm stock or
            place an in-store bottle hold.
          </p>
        </div>

        {/* Store Hold Callout */}
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <a
            href={STORE_INFO.phoneHref}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-pine-700 hover:bg-pine-800 text-alabaster text-xs font-semibold tracking-wide transition-colors shadow-xs"
          >
            <Phone className="w-3.5 h-3.5 text-copper-300" />
            <span>Hold by Phone: {STORE_INFO.phoneDisplay}</span>
          </a>
          <a
            href={STORE_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg bg-card border border-hairline hover:border-copper-500 text-obsidian text-xs font-semibold transition-colors"
          >
            <MapPin className="w-3.5 h-3.5 text-copper-600" />
            <span>Directions</span>
          </a>
        </div>
      </div>

      {/* Search & Sort Controls */}
      <div className="bg-card border border-hairline rounded-xl p-3 sm:p-4 shadow-2xs flex flex-col md:flex-row items-stretch md:items-center gap-3">
        <div className="relative flex-1 flex items-center">
          <Search className="w-4 h-4 text-umber absolute left-3.5 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search bottle, category, country, region, or notes..."
            aria-label="Search catalog"
            className="w-full pl-10 pr-10 py-2.5 text-sm bg-alabaster/70 border border-hairline rounded-lg focus:outline-none focus:border-copper-500 text-obsidian placeholder:text-umber/70"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
              className="absolute right-3 text-umber hover:text-obsidian p-1 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex items-center justify-between md:justify-end gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg border border-hairline bg-alabaster text-xs font-semibold text-obsidian cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-pine-700" />
            <span>{mobileFiltersOpen ? "Hide Filters" : "Filters"}</span>
          </button>

          <div className="flex items-center gap-2">
            <label
              htmlFor="whitehorn-catalog-sort"
              className="text-xs font-medium text-umber whitespace-nowrap"
            >
              Sort:
            </label>
            <select
              id="whitehorn-catalog-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="text-xs font-semibold text-obsidian bg-alabaster border border-hairline rounded-lg px-3 py-2.5 focus:outline-none focus:border-copper-500 cursor-pointer"
            >
              <option value="featured">Featured Selection</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name-asc">Name: A–Z</option>
              <option value="abv-desc">ABV: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Quick Category Pills (horizontal scroll on mobile/tablet) */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        {FILTER_CATEGORIES.map((cat) => {
          const active = selectedCategory === cat.slug;
          return (
            <button
              key={cat.slug}
              type="button"
              onClick={() => setSelectedCategory(cat.slug)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer shrink-0 border ${
                active
                  ? "bg-pine-700 text-alabaster border-pine-700 shadow-2xs"
                  : "bg-card text-obsidian border-hairline hover:border-copper-500/70 hover:bg-stone/50"
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Main Sidebar + Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
        <aside
          className={`${
            mobileFiltersOpen ? "block" : "hidden"
          } lg:block bg-card border border-hairline rounded-xl p-4 sm:p-5 space-y-6 shadow-2xs`}
        >
          <div className="flex items-center justify-between border-b border-hairline pb-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-obsidian">
              <SlidersHorizontal className="w-3.5 h-3.5 text-pine-700" />
              <span>Filter Bottles</span>
            </div>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="text-[11px] font-semibold text-copper-700 hover:underline cursor-pointer"
              >
                Reset all
              </button>
            )}
          </div>

          {/* Categories */}
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-copper-700 mb-2.5">
              Category
            </div>
            <div className="space-y-1">
              {FILTER_CATEGORIES.map((cat) => {
                const active = selectedCategory === cat.slug;
                const count =
                  cat.slug === "all"
                    ? FEATURED_PRODUCTS.length
                    : FEATURED_PRODUCTS.filter(
                        (p) => p.categorySlug === cat.slug
                      ).length;
                return (
                  <button
                    key={cat.slug}
                    type="button"
                    onClick={() => setSelectedCategory(cat.slug)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                      active
                        ? "bg-pine-700 text-alabaster"
                        : "text-obsidian hover:bg-stone/60"
                    }`}
                  >
                    <span className="flex items-center gap-2 truncate">
                      <span
                        className={`w-4 h-4 rounded-xs border flex items-center justify-center shrink-0 ${
                          active
                            ? "bg-alabaster border-alabaster text-pine-700"
                            : "border-hairline bg-card"
                        }`}
                      >
                        {active && <Check className="w-3 h-3" strokeWidth={3} />}
                      </span>
                      <span className="truncate">{cat.label}</span>
                    </span>
                    <span
                      className={`font-price text-[10px] px-1.5 py-0.5 rounded-sm ${
                        active
                          ? "bg-white/15 text-alabaster"
                          : "bg-stone text-umber"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Origin */}
          <div className="border-t border-hairline pt-4">
            <label
              htmlFor="origin-filter"
              className="block text-[11px] font-bold uppercase tracking-wider text-copper-700 mb-2"
            >
              Origin
            </label>
            <select
              id="origin-filter"
              value={selectedOrigin}
              onChange={(e) => setSelectedOrigin(e.target.value)}
              className="w-full text-xs font-medium text-obsidian bg-alabaster border border-hairline rounded-lg px-3 py-2 focus:outline-none focus:border-copper-500 cursor-pointer"
            >
              {origins.map((origin) => (
                <option key={origin} value={origin}>
                  {origin === "all" ? "All Origins" : origin}
                </option>
              ))}
            </select>
          </div>

          {/* Price Range */}
          <div className="border-t border-hairline pt-4">
            <div className="text-[11px] font-bold uppercase tracking-wider text-copper-700 mb-2.5">
              Price Range (CAD)
            </div>
            <div className="space-y-1 text-xs">
              {PRICE_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setPriceRange(opt.id)}
                  className={`w-full text-left px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                    priceRange === opt.id
                      ? "bg-pine-50 text-pine-900 font-semibold border border-pine-600/30"
                      : "text-umber hover:text-obsidian hover:bg-stone/50"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* In-Stock */}
          <div className="border-t border-hairline pt-4">
            <label className="flex items-center gap-2.5 text-xs font-medium text-obsidian cursor-pointer">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="rounded-xs border-hairline accent-pine-700 w-4 h-4"
              />
              <span>In-Stock at Whitehorn Store</span>
            </label>
          </div>

          {/* Store Hours Card */}
          <div className="border-t border-hairline pt-4 space-y-2 text-xs text-umber">
            <div className="flex items-center gap-1.5 font-semibold text-obsidian">
              <Clock className="w-3.5 h-3.5 text-copper-600" />
              <span>Open {STORE_INFO.hours}</span>
            </div>
            <p className="leading-relaxed">{STORE_INFO.fullAddress}</p>
          </div>
        </aside>

        {/* Results Column */}
        <div className="lg:col-span-3 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-umber">
            <span>
              Showing{" "}
              <strong className="font-price text-obsidian">
                {filteredProducts.length}
              </strong>{" "}
              of{" "}
              <strong className="font-price text-obsidian">
                {FEATURED_PRODUCTS.length}
              </strong>{" "}
              featured bottles
            </span>
            <span className="hidden sm:inline text-[11px] text-umber">
              More selections in-store daily until 2:00 AM
            </span>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="bg-card border border-hairline rounded-xl p-8 text-center space-y-4">
              <p className="text-sm text-umber max-w-md mx-auto">
                No bottles match your current filters. Reset your filters or
                call our Calgary NE counter to check our full in-store shelves.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-4 py-2 rounded-lg bg-obsidian text-alabaster text-xs font-semibold uppercase tracking-wider cursor-pointer hover:bg-charcoal transition-colors"
                >
                  Reset Filters
                </button>
                <a
                  href={STORE_INFO.phoneHref}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-pine-700 hover:bg-pine-800 text-alabaster text-xs font-semibold uppercase tracking-wider transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-copper-300" />
                  <span>Call {STORE_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5">
              {filteredProducts.map((product, idx) => (
                <ProductCard
                  key={product.slug}
                  product={product}
                  priority={idx < 3}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
