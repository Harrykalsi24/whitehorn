import { ExternalLink, MessageSquareQuote, Star } from "lucide-react";
import { CUSTOMER_REVIEWS, STORE_INFO } from "./data";

function FiveStars({ className }: { className: string }) {
  return (
    <div className={`flex ${className}`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="w-3 h-3 fill-current" />
      ))}
    </div>
  );
}

export function ReviewsSection() {
  return (
    <section>
      <div className="bg-[#FAF7F2] border-y border-cellar-border py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-12">
            <div>
              <div className="text-[11px] sm:text-xs font-bold tracking-widest uppercase text-gold-700 mb-1 flex items-center gap-1.5">
                <MessageSquareQuote className="w-3.5 h-3.5" />
                <span>Verified Customer Feedback</span>
              </div>
              <h2 className="disp text-2xl sm:text-4xl font-bold text-cellar-charcoal">
                Trusted by Calgary Liquor Lovers
              </h2>
              <p className="text-xs sm:text-sm text-cellar-muted mt-1 max-w-xl">
                Real reviews from neighbours on 4th St NW and satisfied delivery
                customers across Calgary.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <a
                href={STORE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white border border-cellar-border hover:border-gold-500 rounded-lg p-3 shadow-xs flex items-center gap-3 transition group"
              >
                <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-base shrink-0 group-hover:scale-105 transition-transform">
                  G
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    <span className="font-bold text-sm text-cellar-charcoal">
                      4.0
                    </span>
                    <FiveStars className="text-amber-500" />
                  </div>
                  <div className="text-[10px] text-cellar-muted flex items-center gap-1">
                    <span>46+ on Google Maps</span>
                    <ExternalLink className="w-2.5 h-2.5" />
                  </div>
                </div>
              </a>

              <a
                href={STORE_INFO.uberEatsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white border border-cellar-border hover:border-wine-500 rounded-lg p-3 shadow-xs flex items-center gap-3 transition group"
              >
                <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold text-base shrink-0 group-hover:scale-105 transition-transform">
                  ★
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    <span className="font-bold text-sm text-cellar-charcoal">
                      4.7
                    </span>
                    <FiveStars className="text-emerald-600" />
                  </div>
                  <div className="text-[10px] text-cellar-muted flex items-center gap-1">
                    <span>140+ on Uber Eats</span>
                    <ExternalLink className="w-2.5 h-2.5" />
                  </div>
                </div>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {CUSTOMER_REVIEWS.map((review) => (
              <div
                key={review.author}
                className="bg-white border border-cellar-border rounded-lg p-5 sm:p-6 shadow-xs hover:shadow-md transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <FiveStars className="text-amber-400" />
                    <span className="text-[10px] font-bold uppercase tracking-wider text-cellar-muted px-2 py-0.5 bg-cellar-cream rounded-sm">
                      {review.source}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm leading-relaxed italic text-zinc-700">
                    “{review.quote}”
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-cellar-border/60 flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-xs text-cellar-charcoal">
                      {review.author}
                    </h4>
                    <span className="text-[10px] text-cellar-muted">
                      {review.role}
                    </span>
                  </div>
                  <div
                    className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center text-[10px] font-bold"
                    title="Verified Customer"
                  >
                    ✓
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <a
              href={STORE_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-bold text-wine-700 hover:text-wine-800 transition"
            >
              <span>Read all customer reviews on Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
