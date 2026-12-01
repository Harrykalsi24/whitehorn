import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { Header } from "@/components/sites/whitehorn/Header";
import { Footer } from "@/components/sites/whitehorn/Footer";
import { ProductCard } from "@/components/sites/whitehorn/ProductCard";
import {
  FEATURED_PRODUCTS,
  STORE_INFO,
  getProductBySlug,
  getRelatedProducts,
} from "@/components/sites/whitehorn/data";

export function generateStaticParams() {
  return FEATURED_PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return {
      title: `Bottle Not Found | ${STORE_INFO.name}`,
    };
  }
  return {
    title: `${product.name} (${product.volume}) | ${STORE_INFO.name}`,
    description:
      product.tastingNotes ??
      `${product.name} — ${product.volume}, ${product.abv} ABV from ${product.origin}. Available at ${STORE_INFO.name} in Calgary NE. Call ${STORE_INFO.phoneDisplay} to hold in-store.`,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const relatedProducts = getRelatedProducts(product.slug, 4);
  const inStock = product.inStock !== false;

  return (
    <>
      <Header />
      <main className="flex-1 py-8 sm:py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Top Navigation & Breadcrumb */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/shop"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-pine-700 hover:text-pine-800 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Catalog</span>
            </Link>

            <nav
              aria-label="Breadcrumb"
              className="text-xs text-umber flex items-center gap-1.5"
            >
              <Link href="/" className="hover:text-obsidian transition-colors">
                Home
              </Link>
              <span>/</span>
              <Link
                href="/shop"
                className="hover:text-obsidian transition-colors"
              >
                Shop
              </Link>
              <span>/</span>
              <Link
                href={`/shop?category=${product.categorySlug}`}
                className="capitalize hover:text-obsidian transition-colors"
              >
                {product.category}
              </Link>
              <span>/</span>
              <span className="font-medium text-obsidian truncate max-w-[180px] sm:max-w-xs">
                {product.name}
              </span>
            </nav>
          </div>

          {/* Product Detail Card */}
          <div className="bg-card border border-hairline rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2 shadow-xs">
            {/* Bottle Stage */}
            <div
              className="relative flex items-center justify-center p-8 sm:p-12 min-h-[340px] sm:min-h-[420px]"
              style={{ backgroundColor: product.cardBg }}
            >
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-alabaster/90 backdrop-blur-xs border border-hairline text-[11px] font-semibold uppercase tracking-wider text-obsidian">
                {product.category}
              </span>
              <Image
                src={product.image}
                alt={product.name}
                width={280}
                height={360}
                priority
                className="max-h-72 sm:max-h-88 w-auto object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.16)]"
              />
            </div>

            {/* Product Info */}
            <div className="p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-widest text-copper-700">
                  <span>{product.category}</span>
                  <span aria-hidden="true">•</span>
                  <span className="font-price">{product.volume}</span>
                </div>

                <h1 className="disp text-2xl sm:text-3xl lg:text-4xl font-semibold text-obsidian leading-tight">
                  {product.name}
                </h1>

                <div className="flex flex-wrap items-center gap-2">
                  {inStock && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pine-50 border border-pine-600/25 text-xs font-semibold text-pine-800">
                      <CheckCircle2 className="w-3.5 h-3.5 text-pine-700" />
                      <span>Available In-Store (Calgary NE)</span>
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-stone border border-hairline text-xs font-medium text-charcoal">
                    <Clock className="w-3.5 h-3.5 text-copper-600" />
                    <span>Open {STORE_INFO.hours}</span>
                  </span>
                </div>

                <div className="pt-1 flex items-baseline gap-2.5">
                  <span className="font-price text-3xl sm:text-4xl font-bold text-pine-800">
                    ${product.price.toFixed(2)}
                  </span>
                  <span className="text-xs text-umber">
                    CAD (Alberta tax &amp; bottle deposit apply in-store)
                  </span>
                </div>

                {product.tastingNotes && (
                  <div className="p-4 bg-alabaster border border-hairline rounded-xl space-y-1">
                    <div className="text-[10px] font-bold uppercase tracking-widest text-copper-700">
                      Tasting Notes &amp; Profile
                    </div>
                    <p className="text-xs sm:text-sm text-charcoal leading-relaxed">
                      {product.tastingNotes}
                    </p>
                  </div>
                )}

                {/* Specs Grid */}
                <dl className="grid grid-cols-2 gap-x-4 gap-y-3 border-t border-hairline pt-4 text-xs">
                  <div>
                    <dt className="text-umber uppercase tracking-wider text-[10px] font-semibold">
                      Format / Size
                    </dt>
                    <dd className="font-price font-semibold text-obsidian mt-0.5">
                      {product.volume}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-umber uppercase tracking-wider text-[10px] font-semibold">
                      ABV
                    </dt>
                    <dd className="font-price font-semibold text-obsidian mt-0.5">
                      {product.abv}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-umber uppercase tracking-wider text-[10px] font-semibold">
                      Origin
                    </dt>
                    <dd className="font-semibold text-obsidian mt-0.5">
                      {product.origin}
                    </dd>
                  </div>
                  {product.region && (
                    <div>
                      <dt className="text-umber uppercase tracking-wider text-[10px] font-semibold">
                        Region
                      </dt>
                      <dd className="font-semibold text-obsidian mt-0.5">
                        {product.region}
                      </dd>
                    </div>
                  )}
                </dl>
              </div>

              {/* In-Store Hold & Directions CTAs */}
              <div className="space-y-3 pt-4 border-t border-hairline">
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={STORE_INFO.phoneHref}
                    className="flex-1 min-h-[46px] px-5 py-2.5 bg-pine-700 hover:bg-pine-800 text-alabaster font-semibold text-xs uppercase tracking-wider rounded-lg transition-colors flex items-center justify-center gap-2 shadow-xs"
                  >
                    <Phone className="w-4 h-4 text-copper-300" />
                    <span>Call for In-Store Hold: {STORE_INFO.phoneDisplay}</span>
                  </a>
                  <a
                    href={STORE_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[46px] px-5 py-2.5 border border-hairline hover:border-copper-500 bg-alabaster text-obsidian font-semibold text-xs uppercase tracking-wider rounded-lg transition-colors flex items-center justify-center gap-2"
                  >
                    <MapPin className="w-4 h-4 text-copper-600" />
                    <span>Get Directions</span>
                  </a>
                </div>
                <p className="text-[11px] text-umber flex items-start gap-1.5 leading-relaxed">
                  <ShieldCheck className="w-3.5 h-3.5 text-pine-700 shrink-0 mt-0.5" />
                  <span>
                    In-store purchase &amp; bottle holds at{" "}
                    {STORE_INFO.fullAddress}. Valid 18+ Alberta government photo
                    ID required at pickup.
                  </span>
                </p>
              </div>
            </div>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <section className="space-y-5">
              <div className="flex items-end justify-between gap-2">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-widest text-copper-700">
                    More From Our Shelves
                  </span>
                  <h2 className="disp text-2xl sm:text-3xl font-semibold text-obsidian">
                    You May Also Like
                  </h2>
                </div>
                <Link
                  href="/shop"
                  className="text-xs font-semibold text-pine-700 hover:text-pine-800 hover:underline"
                >
                  View Full Catalog
                </Link>
              </div>

              <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                {relatedProducts.map((item) => (
                  <ProductCard key={item.slug} product={item} />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
