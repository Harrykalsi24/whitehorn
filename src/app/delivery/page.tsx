import { Clock, MapPin, Phone, Truck } from "lucide-react";
import { Header } from "@/components/sites/mh2/Header";
import { Footer } from "@/components/sites/mh2/Footer";
import { STORE_INFO } from "@/components/sites/mh2/data";

export default function DeliveryPage() {
  return (
    <>
      <Header />
      <main className="flex-1 py-10 sm:py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div>
            <div className="text-xs font-bold tracking-widest uppercase text-gold-700 mb-1">
              Fast &amp; Chilled
            </div>
            <h1 className="disp text-3xl sm:text-5xl font-bold text-cellar-charcoal">
              Pickup &amp; Delivery
            </h1>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white border border-cellar-border rounded-sm p-6 space-y-3">
              <div className="w-10 h-10 rounded-full bg-wine-50 text-wine-700 flex items-center justify-center">
                <Truck className="w-5 h-5" />
              </div>
              <h2 className="disp text-2xl font-bold text-cellar-charcoal">
                Uber Eats Delivery
              </h2>
              <p className="text-sm text-cellar-muted leading-relaxed">
                Rated 4.7 on Uber Eats with 140+ reviews. Cold beers and
                chilled wines packed securely and delivered across Calgary.
              </p>
              <a
                href={STORE_INFO.uberEatsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-wine-700 hover:bg-wine-800 text-white font-bold text-xs uppercase tracking-wider rounded-sm transition"
              >
                Order on Uber Eats
              </a>
            </div>

            <div className="bg-white border border-cellar-border rounded-sm p-6 space-y-3">
              <div className="w-10 h-10 rounded-full bg-wine-50 text-wine-700 flex items-center justify-center">
                <Clock className="w-5 h-5" />
              </div>
              <h2 className="disp text-2xl font-bold text-cellar-charcoal">
                15-Min Curbside Pickup
              </h2>
              <p className="text-sm text-cellar-muted leading-relaxed">
                Call ahead and pull right up to our free parking in front of
                the store at {STORE_INFO.addressLine1}. Open daily{" "}
                {STORE_INFO.hours}.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={STORE_INFO.phoneHref}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-cellar-charcoal hover:bg-wine-700 text-white font-bold text-xs uppercase tracking-wider rounded-sm transition"
                >
                  <Phone className="w-3.5 h-3.5" />
                  {STORE_INFO.phoneDisplay}
                </a>
                <a
                  href={STORE_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 border border-cellar-border hover:border-gold-600 text-cellar-charcoal font-bold text-xs uppercase tracking-wider rounded-sm transition"
                >
                  <MapPin className="w-3.5 h-3.5 text-wine-700" />
                  Directions
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
