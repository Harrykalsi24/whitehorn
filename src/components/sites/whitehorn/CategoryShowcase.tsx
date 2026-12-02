import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BROWSE_CATEGORIES } from "./data";

export function CategoryShowcase() {
  return (
    <section className="border-b border-hairline bg-stone-surface py-14 sm:py-18">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="disp text-2xl sm:text-3xl font-bold text-ink">
              Browse by Aisle
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-ink-muted">
              Jump straight to wine, champagne, spirits, cold beer, or mixers in stock.
            </p>
          </div>
          <Link
            href="/shop"
            className="shrink-0 whitespace-nowrap text-sm font-semibold text-juniper-900 hover:text-amber-700 transition-colors"
          >
            Open full catalogue →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-hairline">
          {BROWSE_CATEGORIES.map((category) => (
            <Link
              key={category.slug}
              href={`/shop?category=${category.slug}`}
              className="group flex items-center justify-between gap-4 border-r border-b border-hairline bg-white hover:bg-juniper-100/40 px-5 py-4 transition-colors"
            >
              <div className="min-w-0">
                <h3 className="disp text-base font-bold text-ink group-hover:text-amber-700 transition-colors">
                  {category.name}
                </h3>
                <p className="mt-0.5 text-sm text-ink-muted">
                  {category.count === 0
                    ? "0 in stock — call to order"
                    : `Explore ${category.name.toLowerCase()} selection`}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="font-price text-xs font-medium text-ink-muted bg-stone-ground border border-hairline rounded px-2 py-1">
                  {category.count}
                </span>
                <ArrowUpRight className="h-4 w-4 text-ink-muted group-hover:text-amber-700 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
