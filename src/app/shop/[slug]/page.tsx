import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, Phone, Star, Truck } from "lucide-react";
import { Header } from "@/components/sites/mh2/Header";
import { Footer } from "@/components/sites/mh2/Footer";
import { FEATURED_PRODUCTS, STORE_INFO } from "@/components/sites/mh2/data";

export function generateStaticParams() {
  return FEATURED_PRODUCTS.map((p) => ({ slug: p.slug }));
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = FEATURED_PRODUCTS.find((p) => p.slug === slug);
  if (!product) notFound();

  const relatedProducts = FEATURED_PRODUCTS.filter(
    (p) => p.slug !== product.slug
  ).slice(0, 4);

  return (
    <>
      <Header />
      <main className="flex-1 py-8 sm:py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Top Navigation & Breadcrumb */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/shop"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-wine-700 hover:text-wine-800"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Catalog</span>
            </Link>

            <nav
              aria-label="Breadcrumb"
              className="text-xs text-cellar-muted flex items-center gap-1.5"
            >
              <Link href="/" className="hover:text-cellar-charcoal">
                Home
              </Link>
              <span>/</span>
              <Link href="/shop" className="hover:text-cellar-charcoal">
                Shop
              </Link>
              <span>/</span>
              <span className="capitalize font-semibold text-cellar-charcoal">
                {product.category}
              </span>
            </nav>
          </div>

          {/* Product Card */}
          <div className="bg-white border border-cellar-border rounded-sm overflow-hidden grid grid-cols-1 md:grid-cols-2 shadow-2xs">
            <div
              className="flex items-center justify-center p-8 sm:p-12 min-h-[340px]"
              style={{ backgroundColor: product.cardBg }}
            >
              <Image
                src={product.image}
                alt={product.name}
                width={260}
                height={340}
                className="max-h-80 w-auto object-contain drop-shadow-lg rounded-md"
              />
            </div>

            <div className="p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-widest text-gold-700 mb-1.5">
                  {product.category} • {product.volume}
                </div>
                <h1 className="disp text-2xl sm:text-3xl lg:text-4xl font-bold text-cellar-charcoal">
                  {product.name}
                </h1>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-cellar-cream border border-cellar-border text-xs font-bold text-cellar-charcoal">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span>{product.rating}</span>
                    {product.ratingCount && (
                      <span className="font-normal text-cellar-muted">
                        ({product.ratingCount} ratings)
                      </span>
                    )}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-800">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>In Stock at Calgary Store</span>
                  </span>
                </div>

                <div className="mt-5 flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-wine-800">
                    ${product.price.toFixed(2)}
                  </span>
                  <span className="text-xs text-cellar-muted">
                    CAD (local Alberta taxes &amp; deposit apply)
                  </span>
                </div>

                {product.tastingNotes && (
                  <div className="mt-5 p-4 bg-cellar-cream/60 border border-cellar-border rounded-sm">
                    <div className="text-[10px] font-bold uppercase tracking-widest text-cellar-muted mb-1">
                      Tasting Notes &amp; Profile
                    </div>
                    <p className="text-xs sm:text-sm text-cellar-dark leading-relaxed">
                      {product.tastingNotes}
                    </p>
                  </div>
                )}

                {/* Specs Table */}
                <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5 border-t border-cellar-border pt-4 text-xs">
                  <div>
                    <dt className="text-cellar-muted uppercase tracking-wider text-[10px] font-semibold">
                      Volume
                    </dt>
                    <dd className="font-semibold text-cellar-charcoal">
                      {product.volume}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-cellar-muted uppercase tracking-wider text-[10px] font-semibold">
                      ABV
                    </dt>
                    <dd className="font-mono font-semibold text-cellar-charcoal">
                      {product.abv}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-cellar-muted uppercase tracking-wider text-[10px] font-semibold">
                      Origin
                    </dt>
                    <dd className="font-semibold text-cellar-charcoal">
                      {product.origin}
                    </dd>
                  </div>
                  {product.region && (
                    <div>
                      <dt className="text-cellar-muted uppercase tracking-wider text-[10px] font-semibold">
                        Region
                      </dt>
                      <dd className="font-semibold text-cellar-charcoal">
                        {product.region}
                      </dd>
                    </div>
                  )}
                </dl>
              </div>

              <div className="space-y-3 pt-4 border-t border-cellar-border">
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={STORE_INFO.uberEatsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-h-[44px] px-5 py-2.5 bg-wine-700 hover:bg-wine-800 text-white font-bold text-xs uppercase tracking-wider rounded-sm transition flex items-center justify-center gap-2"
                  >
                    <Truck className="w-4 h-4 text-gold-400" />
                    <span>Order Delivery on Uber Eats</span>
                  </a>
                  <a
                    href={STORE_INFO.phoneHref}
                    className="min-h-[44px] px-5 py-2.5 border border-cellar-border hover:border-gold-600 text-cellar-charcoal font-bold text-xs uppercase tracking-wider rounded-sm transition flex items-center justify-center gap-2"
                  >
                    <Phone className="w-4 h-4 text-wine-700" />
                    <span>Call to Reserve: {STORE_INFO.phoneDisplay}</span>
                  </a>
                </div>
                <p className="text-[11px] text-cellar-muted">
                  Ready for 15-minute curbside pickup at{" "}
                  {STORE_INFO.addressLine1}. Valid 18+ Alberta government photo
                  ID required at pickup or delivery.
                </p>
              </div>
            </div>
          </div>

          {/* You May Also Like */}
          <section className="space-y-4">
            <h2 className="disp text-2xl font-bold text-cellar-charcoal">
              You May Also Like
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-5">
              {relatedProducts.map((item) => (
                <Link
                  key={item.slug}
                  href={`/shop/${item.slug}`}
                  className="group bg-white border border-cellar-border hover:border-gold-600 rounded-sm overflow-hidden flex flex-col transition shadow-2xs hover:shadow-md"
                >
                  <div
                    className="h-36 flex items-center justify-center p-3"
                    style={{ backgroundColor: item.cardBg }}
                  >
                    <Image
                      src={item.image}
                      alt={item.name}
                      width={120}
                      height={150}
                      className="max-h-full w-auto object-contain group-hover:scale-105 transition-transform rounded-md"
                    />
                  </div>
                  <div className="p-3 flex-1 flex flex-col justify-between">
                    <div className="disp text-sm font-bold text-cellar-charcoal group-hover:text-wine-700 line-clamp-2">
                      {item.name}
                    </div>
                    <div className="mt-2 font-bold text-sm text-wine-800">
                      ${item.price.toFixed(2)}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
