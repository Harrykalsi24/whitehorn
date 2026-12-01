import { Car, Clock, Star, Truck } from "lucide-react";

const TRUST_ITEMS = [
  {
    icon: Clock,
    title: "Open 10 AM – 2 AM",
    subtitle: "Daily late nights",
  },
  {
    icon: Truck,
    title: "Uber Eats & Pickup",
    subtitle: "15-min curbside",
  },
  {
    icon: Car,
    title: "Free Store Parking",
    subtitle: "Right in front on 4th",
  },
  {
    icon: Star,
    title: "Rated 4.6 on Uber",
    subtitle: "130+ reviews",
  },
];

export function TrustBar() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-white border border-cellar-border rounded-sm shadow-xs overflow-hidden">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-cellar-border/60">
          {TRUST_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="p-2.5 sm:p-5 flex items-center gap-2.5 sm:gap-3"
              >
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-wine-50 text-wine-700 flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-bold text-[11px] sm:text-sm text-cellar-charcoal leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-[10px] sm:text-xs text-cellar-muted leading-tight mt-0.5">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
