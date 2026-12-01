import { Clock, ExternalLink, MapPin, Phone } from "lucide-react";
import { Header } from "@/components/sites/mh2/Header";
import { Footer } from "@/components/sites/mh2/Footer";
import { STORE_INFO } from "@/components/sites/mh2/data";

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="flex-1 py-10 sm:py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div>
            <div className="text-xs font-bold tracking-widest uppercase text-gold-700 mb-1">
              Visit Us in Calgary NW
            </div>
            <h1 className="disp text-3xl sm:text-5xl font-bold text-cellar-charcoal">
              Contact &amp; Location
            </h1>
          </div>

          <div className="bg-white border border-cellar-border rounded-sm p-6 sm:p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-700">
                <MapPin className="w-4 h-4" />
                <span>Address</span>
              </div>
              <p className="text-sm font-semibold text-cellar-charcoal">
                {STORE_INFO.addressLine1}
              </p>
              <p className="text-xs text-cellar-muted">
                {STORE_INFO.cityProvince}
              </p>
              <p className="text-xs text-cellar-muted">
                {STORE_INFO.parkingNote}
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-700">
                <Clock className="w-4 h-4" />
                <span>Hours</span>
              </div>
              <p className="text-sm font-semibold text-cellar-charcoal">
                Daily: {STORE_INFO.hours}
              </p>
              <p className="text-xs text-cellar-muted">
                Open late 365 days a year, including all major holidays.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-700">
                <Phone className="w-4 h-4" />
                <span>Phone</span>
              </div>
              <a
                href={STORE_INFO.phoneHref}
                className="block text-sm font-bold text-wine-700 hover:text-wine-800"
              >
                {STORE_INFO.phoneIntl}
              </a>
              <a
                href={STORE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-wine-700 hover:text-wine-800 pt-2"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
