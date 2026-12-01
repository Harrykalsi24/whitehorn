import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BROWSE_CATEGORIES } from "@/components/sites/whitehorn/data";

export function CategoryShowcase() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-copper-600">
            Explore the Aisles
          </div>
          <h2 className="disp mt-1 text-2xl font-semibold text-obsidian sm:text-3xl lg:text-4xl">
            Browse by Department
          </h2>
        </div>
        <Link
          href="/shop"
          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-pine-800 transition hover:text-copper-600"
        >
          <span>View Full Catalogue</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 sm:gap-4">
        {BROWSE_CATEGORIES.map((category) => (
          <Link
            key={category.slug}
            href={`/shop?category=${category.slug}`}
            className="group relative flex items-center justify-between gap-4 rounded-sm border border-hairline bg-white p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-copper-500/60 hover:shadow-md sm:p-5"
          >
            <div className="flex items-center gap-4 min-w-0">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sm border border-hairline bg-stone/70 text-2xl transition-transform duration-200 group-hover:scale-105 group-hover:border-copper-400/50">
                {category.emoji}
              </div>
              <div className="min-w-0">
                <h3 className="disp truncate text-lg font-semibold text-obsidian transition group-hover:text-pine-800">
                  {category.name}
                </h3>
                <p className="mt-0.5 text-xs font-medium text-umber">
                  {category.count} {category.count === 1 ? "selection" : "selections"}
                </p>
              </div>
            </div>

            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-hairline bg-alabaster text-umber transition group-hover:border-pine-800 group-hover:bg-pine-800 group-hover:text-white">
              <ArrowRight className="h-3.5 w-3.5" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
