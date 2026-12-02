import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  ExternalLink,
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
  withBasePath,
} from "@/components/sites/whitehorn/data";

export function generateStaticParams() {
  return FEATURED_PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: "Product Not Found" };
  }
  return {
    title: `${product.name} (${product.volume})`,
    description: `${product.name} — ${product.volume}, $${product.price.toFixed(2)} CAD at ${STORE_INFO.name}, ${STORE_INFO.fullAddress}.`,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const related = getRelatedProducts(product.slug, 4);

  return (
    <div className="min-h-screen flex flex-col bg-stone-ground text-ink">
      <Header />
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-sm text-ink-muted">
            <Link
              href="/shop"
              className="inline-flex items-center gap-1.5 font-medium text-juniper-900 hover:text-amber-700 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Catalogue</span>
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              href={`/shop?category=${product.categorySlug}`}
              className="capitalize hover:text-ink transition-colors"
            >
              {product.categorySlug}
            </Link>
          </nav>

          {/* Product Detail Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Image Stage */}
            <div className="lg:col-span-5 rounded-md border border-hairline bg-white p-8 sm:p-10 flex items-center justify-center aspect-square relative">
              <Image
                src={withBasePath(product.image)}
                alt={`${product.name} ${product.volume}`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-contain p-8 sm:p-12"
              />
            </div>

            {/* Product Specs & Actions */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                  <span className="rounded bg-juniper-100 text-juniper-900 px-2.5 py-1 capitalize">
                    {product.categorySlug.replace("-", " ")}
                  </span>
                  <span className="rounded bg-white border border-hairline text-ink px-2.5 py-1">
                    {product.volume}
                  </span>
                  {product.inStock && (
                    <span className="inline-flex items-center gap-1 rounded bg-white border border-hairline text-juniper-900 px-2.5 py-1">
                      <CheckCircle2 className="h-3.5 w-3.5 text-amber-700" />
                      <span>Available In Store</span>
                    </span>
                  )}
                </div>

                <h1 className="disp text-3xl sm:text-4xl font-extrabold text-ink">
                  {product.name}
                </h1>

                <div className="flex items-baseline gap-2 pt-1">
                  <span className="font-price text-3xl font-semibold text-ink">
                    ${product.price.toFixed(2)}
                  </span>
                  <span className="text-sm font-medium text-ink-muted">CAD</span>
                </div>
              </div>

              {product.tastingNotes && (
                <div className="rounded-md border border-hairline bg-white p-5 space-y-1.5">
                  <h2 className="disp text-base font-bold text-ink">Tasting &amp; Profile</h2>
                  <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                    {product.tastingNotes}
                  </p>
                </div>
              )}

              {/* Specs Grid */}
              <dl className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="rounded-md border border-hairline bg-white p-3.5">
                  <dt className="text-xs font-medium text-ink-muted">Volume</dt>
                  <dd className="mt-1 text-sm font-semibold text-ink">{product.volume}</dd>
                </div>
                <div className="rounded-md border border-hairline bg-white p-3.5">
                  <dt className="text-xs font-medium text-ink-muted">ABV</dt>
                  <dd className="mt-1 font-price text-sm font-semibold text-ink">
                    {product.abv ?? "0.0%"}
                  </dd>
                </div>
                <div className="rounded-md border border-hairline bg-white p-3.5">
                  <dt className="text-xs font-medium text-ink-muted">Origin</dt>
                  <dd className="mt-1 text-sm font-semibold text-ink">{product.origin}</dd>
                </div>
                <div className="rounded-md border border-hairline bg-white p-3.5">
                  <dt className="text-xs font-medium text-ink-muted">Region</dt>
                  <dd className="mt-1 text-sm font-semibold text-ink">
                    {product.region ?? product.origin}
                  </dd>
                </div>
              </dl>

              {/* In-Store Hold & Directions */}
              <div className="rounded-md border border-juniper-800 bg-juniper-950 text-white p-5 sm:p-6 space-y-4">
                <div>
                  <h2 className="disp text-lg font-bold text-white">
                    Pick Up at Whitehorn&apos;s Liquor Store
                  </h2>
                  <p className="mt-1 text-sm text-juniper-200">
                    {STORE_INFO.fullAddress} · Open {STORE_INFO.hours}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={STORE_INFO.phoneHref}
                    className="inline-flex items-center gap-2 rounded-md bg-amber-700 hover:bg-amber-600 text-white px-5 py-3 text-sm font-semibold transition-colors"
                  >
                    <Phone className="h-4 w-4" />
                    <span>Call {STORE_INFO.phoneDisplay} to Hold</span>
                  </a>
                  <a
                    href={STORE_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md border border-white/20 bg-juniper-900 hover:bg-juniper-800 text-white px-5 py-3 text-sm font-semibold transition-colors"
                  >
                    <MapPin className="h-4 w-4 text-amber-400" />
                    <span>Google Maps Directions</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>

                <div className="pt-3 border-t border-white/10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-juniper-200">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-amber-400" />
                    <span>{STORE_INFO.hours}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 text-amber-400" />
                    <span>AGLC 18+ photo ID required in store</span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Related Products */}
          {related.length > 0 && (
            <section className="mt-16 pt-12 border-t border-hairline">
              <div className="flex items-center justify-between mb-6">
                <h2 className="disp text-2xl font-bold text-ink">More Bottles in Store</h2>
                <Link
                  href="/shop"
                  className="shrink-0 whitespace-nowrap text-sm font-semibold text-juniper-900 hover:text-amber-700 transition-colors"
                >
                  View all →
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {related.map((item) => (
                  <ProductCard key={item.slug} product={item} />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
