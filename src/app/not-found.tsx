import Link from "next/link";
import { Header } from "@/components/sites/whitehorn/Header";
import { Footer } from "@/components/sites/whitehorn/Footer";
import { STORE_INFO } from "@/components/sites/whitehorn/data";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-stone-ground text-ink">
      <Header />
      <main className="flex-1">
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28 text-center">
          <p className="disp text-sm font-bold tracking-wide text-amber-700">
            404 — NOT FOUND
          </p>
          <h1 className="disp mt-3 text-3xl sm:text-4xl font-extrabold text-ink">
            That bottle isn&apos;t on our shelf.
          </h1>
          <p className="mt-3 text-base text-ink-muted max-w-xl mx-auto">
            The page you asked for doesn&apos;t exist. Browse the full
            catalogue, or call {STORE_INFO.phoneDisplay} and we&apos;ll check
            the shelf for you.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/shop"
              className="inline-flex items-center justify-center rounded-md bg-juniper-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-juniper-800"
            >
              Browse the Catalogue
            </Link>
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-md border border-hairline bg-white px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-juniper-800"
            >
              Back to Home
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
