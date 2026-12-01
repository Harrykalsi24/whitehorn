"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Check,
  ChevronRight,
  Phone,
  Search,
  SlidersHorizontal,
  Star,
  Truck,
  X,
} from "lucide-react";
import { FEATURED_PRODUCTS, FILTER_CATEGORIES, STORE_INFO } from "./data";

type SortOption = "featured" | "price-asc" | "price-desc" | "name-asc";
type PriceRange = "all" | "under-30" | "30-65" | "over-65";

export function ShopCatalogClient() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") ?? "all";

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchInput, setSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [priceRange, setPriceRange] = useState<PriceRange>("all");
  const [inStockOnly, setInStockOnly] = useState(true);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = FEATURED_PRODUCTS.filter((p) => {
      const matchesCat =
        selectedCategory === "all" || p.categorySlug === selectedCategory;
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.origin.toLowerCase().includes(q) ||
        (p.region?.toLowerCase().includes(q) ?? false);
      const matchesPrice =
        priceRange === "all" ||
        (priceRange === "under-30" && p.price < 30) ||
        (priceRange === "30-65" && p.price >= 30 && p.price <= 65) ||
        (priceRange === "over-65" && p.price > 65);
      const matchesStock = !inStockOnly || p.inStock !== false;
      return matchesCat && matchesSearch && matchesPrice && matchesStock;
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
    return list;
  }, [selectedCategory, searchQuery, sortBy, priceRange, inStockOnly]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(searchInput);
  };

  const resetFilters = () => {
    setSelectedCategory("all");
    setSearchInput("");
    setSearchQuery("");
    setSortBy("featured");
    setPriceRange("all");
    setInStockOnly(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
      {/* Breadcrumb & Page Title */}
      <div>
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-[11px] font-bold tracking-widest uppercase text-gold-700 mb-2"
        >
          <Link href="/" className="hover:text-wine-700 transition">
            Home
          </Link>
          <ChevronRight className="w-3 h-3 text-cellar-muted" />
          <span className="text-cellar-charcoal">Shop Catalog</span>
        </nav>
        <h1 className="disp text-3xl sm:text-4xl lg:text-5xl font-bold text-cellar-charcoal">
          All Bottles &amp; Spirits
        </h1>
        <p className="text-xs sm:text-sm text-cellar-muted mt-1.5 max-w-2xl leading-relaxed">
          Explore fine wines, vintage champagnes, rare single malts, and cold
          craft beers for 15-minute curbside pickup and Uber Eats delivery.
        </p>
      </div>

      {/* Search & Sort Bar */}
      <form
        onSubmit={handleSearchSubmit}
        className="bg-white border border-cellar-border rounded-lg p-3 sm:p-4 shadow-2xs flex flex-col md:flex-row items-stretch md:items-center gap-3"
      >
        <div className="relative flex-1 flex items-center">
          <Search className="w-4 h-4 text-cellar-muted absolute left-3.5 pointer-events-none" />
          <input
            type="text"
            value={searchInput}
            onChange={(e) => {
              setSearchInput(e.target.value);
              setSearchQuery(e.target.value);
            }}
            placeholder="Search wine, whiskey, tequila, beer, region..."
            className="w-full pl-10 pr-24 py-2.5 text-sm bg-cellar-cream/40 border border-cellar-border rounded-md focus:outline-none focus:border-gold-600 text-cellar-charcoal"
          />
          {searchInput && (
            <button
              type="button"
              onClick={() => {
                setSearchInput("");
                setSearchQuery("");
              }}
              aria-label="Clear search"
              className="absolute right-20 text-cellar-muted hover:text-cellar-charcoal p-1 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            type="submit"
            className="absolute right-1.5 px-4 py-1.5 bg-wine-700 hover:bg-wine-800 text-white text-xs font-bold uppercase tracking-wider rounded-sm transition cursor-pointer"
          >
            Find
          </button>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <label
            htmlFor="catalog-sort"
            className="text-xs font-semibold text-cellar-muted whitespace-nowrap"
          >
            Sort:
          </label>
          <select
            id="catalog-sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="text-xs font-semibold text-cellar-charcoal bg-white border border-cellar-border rounded-md px-3 py-2.5 focus:outline-none focus:border-gold-600 cursor-pointer"
          >
            <option value="featured">Featured Selection</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="name-asc">Name: A–Z</option>
          </select>
        </div>
      </form>

      {/* Main Sidebar + Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
        {/* Sidebar Filters */}
        <aside className="bg-white border border-cellar-border rounded-lg p-4 sm:p-5 space-y-6 shadow-2xs">
          <div className="flex items-center justify-between border-b border-cellar-border pb-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cellar-charcoal">
              <SlidersHorizontal className="w-3.5 h-3.5 text-wine-700" />
              <span>Filter Bottles</span>
            </div>
            {(selectedCategory !== "all" ||
              searchQuery ||
              priceRange !== "all") && (
              <button
                type="button"
                onClick={resetFilters}
                className="text-[11px] font-bold text-wine-700 hover:underline cursor-pointer"
              >
                Reset
              </button>
            )}
          </div>

          {/* Categories */}
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-gold-700 mb-3">
              Shop by Category
            </div>
            <div className="space-y-1.5">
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
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-xs font-semibold transition cursor-pointer ${
                      active
                        ? "bg-wine-700 text-white shadow-xs"
                        : "text-cellar-charcoal hover:bg-cellar-cream"
                    }`}
                  >
                    <span className="flex items-center gap-2 truncate">
                      <span
                        className={`w-4 h-4 rounded-xs border flex items-center justify-center shrink-0 ${
                          active
                            ? "bg-white border-white text-wine-700"
                            : "border-cellar-border bg-white"
                        }`}
                      >
                        {active && <Check className="w-3 h-3" strokeWidth={3} />}
                      </span>
                      <span className="truncate">{cat.label}</span>
                    </span>
                    <span
                      className={`text-[10px] font-bold px-1.5 py-0.5 rounded-sm ${
                        active
                          ? "bg-white/20 text-white"
                          : "bg-cellar-cream text-cellar-muted"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Price Range */}
          <div className="border-t border-cellar-border pt-4">
            <div className="text-[11px] font-bold uppercase tracking-wider text-gold-700 mb-2.5">
              Price Range (CAD)
            </div>
            <div className="space-y-1.5 text-xs">
              {(
                [
                  { id: "all", label: "All Prices" },
                  { id: "under-30", label: "Under $30" },
                  { id: "30-65", label: "$30 – $65" },
                  { id: "over-65", label: "$65+" },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setPriceRange(opt.id)}
                  className={`w-full text-left px-3 py-1.5 rounded-sm transition cursor-pointer ${
                    priceRange === opt.id
                      ? "bg-wine-50 text-wine-800 font-bold border border-wine-200"
                      : "text-cellar-muted hover:text-cellar-charcoal hover:bg-cellar-cream/60"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* In-Stock Only */}
          <div className="border-t border-cellar-border pt-4">
            <label className="flex items-center gap-2.5 text-xs font-semibold text-cellar-charcoal cursor-pointer">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="rounded-xs border-cellar-border accent-wine-700 w-4 h-4"
              />
              <span>In-Stock at Calgary Store</span>
            </label>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="lg:col-span-3 space-y-4">
          <div className="flex items-center justify-between text-xs text-cellar-muted">
            <span>
              Showing{" "}
              <strong className="text-cellar-charcoal">
                {filteredProducts.length}
              </strong>{" "}
              of{" "}
              <strong className="text-cellar-charcoal">
                {FEATURED_PRODUCTS.length}
              </strong>{" "}
              featured cellar bottles
            </span>
            <a
              href={STORE_INFO.uberEatsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1 text-wine-700 font-bold hover:underline"
            >
              <span>Full 50+ Inventory on Uber Eats</span>
              <Truck className="w-3.5 h-3.5" />
            </a>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="bg-white border border-cellar-border rounded-lg p-8 text-center space-y-4">
              <p className="text-sm text-cellar-muted">
                No featured bottles match your current filter. Our full in-store
                and delivery selection is available via Uber Eats or by calling
                us directly.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-4 py-2 bg-cellar-charcoal text-white text-xs font-bold uppercase tracking-wider rounded-sm cursor-pointer"
                >
                  Reset Filters
                </button>
                <a
                  href={STORE_INFO.uberEatsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-wine-700 text-white text-xs font-bold uppercase tracking-wider rounded-sm"
                >
                  <Truck className="w-3.5 h-3.5 text-gold-400" />
                  <span>Browse on Uber Eats</span>
                </a>
                <a
                  href={STORE_INFO.phoneHref}
                  className="inline-flex items-center gap-1.5 px-4 py-2 border border-cellar-border text-cellar-charcoal text-xs font-bold uppercase tracking-wider rounded-sm"
                >
                  <Phone className="w-3.5 h-3.5 text-wine-700" />
                  <span>{STORE_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-5">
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

                      <div className="relative w-full h-full flex items-center justify-center p-2 z-10">
                        <Image
                          alt={product.name}
                          src={product.image}
                          width={180}
                          height={220}
                          className="max-h-full max-w-full w-auto h-auto object-contain group-hover:scale-105 transition-transform duration-300 drop-shadow-md rounded-md"
                        />
                      </div>
                    </Link>

                    <div className="p-3 sm:p-4 flex flex-col flex-1 justify-between">
                      <div>
                        <div className="flex items-center justify-between text-[10px] sm:text-[11px] font-bold tracking-wider uppercase text-gold-700 mb-1">
                          <span className="truncate">{product.category}</span>
                          <span className="text-cellar-muted font-medium">
                            {product.volume}
                          </span>
                        </div>
                        <Link
                          className="disp text-sm sm:text-base font-bold text-cellar-charcoal group-hover:text-wine-700 transition leading-snug line-clamp-2 min-h-[2.25rem]"
                          href={`/shop/${product.slug}`}
                        >
                          {product.name}
                        </Link>
                        <div className="mt-1 flex items-center gap-1.5 text-[11px] text-cellar-muted truncate">
                          <span>{product.origin}</span>
                          <span>•</span>
                          <span className="font-mono text-[10px]">
                            {product.abv}
                          </span>
                        </div>
                      </div>

                      <div className="mt-3 pt-2.5 sm:pt-3 border-t border-cellar-border/50 flex items-center justify-between gap-2">
                        <div className="flex flex-col">
                          <span className="text-[9px] sm:text-[10px] text-cellar-muted uppercase tracking-wider font-semibold">
                            Price
                          </span>
                          <span className="font-bold text-sm sm:text-base text-wine-800">
                            ${product.price.toFixed(2)}
                          </span>
                        </div>
                        <Link
                          className="min-h-[34px] sm:min-h-[36px] px-3 sm:px-3.5 py-1.5 bg-cellar-cream hover:bg-wine-700 text-cellar-charcoal hover:text-white border border-cellar-border hover:border-wine-700 font-bold text-[10px] sm:text-xs uppercase tracking-wider rounded-sm transition flex items-center justify-center active:scale-95"
                          href={`/shop/${product.slug}`}
                        >
                          View
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
