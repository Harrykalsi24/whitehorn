import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { ProductItem, withBasePath } from "./data";
import { cn } from "@/lib/utils";

export interface ProductCardProps {
  product: ProductItem;
  priority?: boolean;
  className?: string;
}

export function ProductCard({ product, priority = false, className }: ProductCardProps) {
  return (
    <article
      className={cn(
        "group relative flex flex-col rounded-md border border-hairline bg-white overflow-hidden transition-all duration-200 hover:border-juniper-800 hover:shadow-md",
        className
      )}
    >
      <Link
        href={`/shop/${product.slug}`}
        className="flex flex-col flex-1 focus-visible:outline-none"
      >
        {/* Crisp Bottle Stage */}
        <div className="relative aspect-[4/3] w-full bg-white border-b border-hairline/70 flex items-center justify-center p-5 overflow-hidden">
          <Image
            src={withBasePath(product.image)}
            alt={`${product.name} ${product.volume}`}
            fill
            priority={priority}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-contain p-5 transition-transform duration-300 ease-out group-hover:scale-105"
          />
          <span className="absolute top-3 left-3 rounded bg-stone-ground border border-hairline px-2 py-0.5 text-xs font-medium text-ink">
            {product.volume}
          </span>
        </div>

        {/* Metadata & Price */}
        <div className="flex flex-1 flex-col justify-between p-4 sm:p-5 gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2 text-xs font-medium text-ink-muted">
              <span className="capitalize">{product.category.replace("-", " ")}</span>
              {product.abv && (
                <span className="font-price text-ink-muted">{product.abv}</span>
              )}
            </div>
            <h3 className="disp text-base font-bold text-ink leading-snug group-hover:text-amber-700 transition-colors">
              {product.name}
            </h3>
            <p className="text-sm text-ink-muted">{product.origin}</p>
          </div>

          <div className="pt-3 border-t border-hairline flex items-center justify-between gap-2">
            <div className="flex items-baseline gap-1.5">
              <span className="font-price text-lg font-semibold text-ink">
                ${product.price.toFixed(2)}
              </span>
              <span className="text-xs text-ink-muted">CAD</span>
            </div>

            <span className="inline-flex items-center gap-1 text-xs font-semibold text-juniper-900 group-hover:text-amber-700 transition-colors">
              <span>Details</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
