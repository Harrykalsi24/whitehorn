import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ProductItem } from "./data";

export interface ProductCardProps {
  product: ProductItem;
  priority?: boolean;
  className?: string;
}

export function ProductCard({
  product,
  priority = false,
  className,
}: ProductCardProps) {
  const inStock = product.inStock !== false;

  return (
    <article
      className={cn(
        "group relative flex flex-col bg-card border border-hairline rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-0.5 hover:border-copper-500/70 hover:shadow-[0_14px_34px_-14px_rgba(32,26,22,0.18)] h-full",
        className
      )}
    >
      <Link
        href={`/shop/${product.slug}`}
        className="relative h-48 sm:h-56 w-full flex items-center justify-center p-4 sm:p-5 overflow-hidden bg-stone/40"
        style={{ backgroundColor: product.cardBg }}
        aria-label={`View ${product.name}`}
      >
        {/* Subtle radial highlight on hover */}
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[radial-gradient(circle_at_50%_45%,rgba(255,255,255,0.55),transparent_70%)] pointer-events-none"
        />

        {/* Top-left category badge */}
        <span className="absolute top-2.5 left-2.5 z-10 inline-flex items-center px-2.5 py-0.5 rounded-full bg-alabaster/90 backdrop-blur-xs border border-hairline/80 text-[10px] font-semibold uppercase tracking-wider text-obsidian">
          {product.category}
        </span>

        {/* Top-right volume / size pill */}
        <span className="absolute top-2.5 right-2.5 z-10 inline-flex items-center px-2 py-0.5 rounded-full bg-obsidian/80 text-alabaster font-price text-[10px] font-medium tracking-tight">
          {product.volume}
        </span>

        <div className="relative w-full h-full flex items-center justify-center z-0">
          <Image
            src={product.image}
            alt={product.name}
            width={180}
            height={220}
            priority={priority}
            className="max-h-36 sm:max-h-44 w-auto object-contain drop-shadow-[0_10px_18px_rgba(0,0,0,0.14)] transition-transform duration-500 ease-out group-hover:scale-107 group-hover:-rotate-1"
          />
        </div>
      </Link>

      <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between gap-3 bg-card">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2 text-[11px] text-umber">
            <span className="inline-flex items-center gap-1 truncate">
              <MapPin className="w-3 h-3 text-copper-600 shrink-0" />
              <span className="truncate">{product.origin}</span>
            </span>
            <span className="font-price text-[10px] px-1.5 py-0.5 rounded-sm bg-stone text-charcoal shrink-0">
              {product.abv} ABV
            </span>
          </div>

          <Link href={`/shop/${product.slug}`} className="block">
            <h3 className="disp text-base sm:text-[17px] font-semibold text-obsidian leading-snug line-clamp-2 min-h-[2.6rem] group-hover:text-pine-700 transition-colors">
              {product.name}
            </h3>
          </Link>

          {product.region && (
            <p className="text-[11px] text-umber/90 truncate">
              {product.region}
            </p>
          )}
        </div>

        <div className="pt-3 border-t border-hairline/80 flex items-center justify-between gap-2">
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-price text-base sm:text-lg font-bold text-pine-800">
                ${product.price.toFixed(2)}
              </span>
              <span className="text-[10px] text-umber uppercase">CAD</span>
            </div>
            {inStock && (
              <div className="inline-flex items-center gap-1 text-[10px] font-medium text-pine-700 mt-0.5">
                <CheckCircle2 className="w-3 h-3 text-pine-600" />
                <span>In Store</span>
              </div>
            )}
          </div>

          <Link
            href={`/shop/${product.slug}`}
            className="min-h-[36px] px-3 py-1.5 rounded-lg bg-stone/80 group-hover:bg-pine-700 text-obsidian group-hover:text-alabaster border border-hairline group-hover:border-pine-700 text-[11px] font-semibold uppercase tracking-wider transition-all duration-200 inline-flex items-center gap-1 shrink-0"
          >
            <span>Details</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
