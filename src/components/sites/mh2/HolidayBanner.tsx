import { STORE_INFO } from "./data";

export function HolidayBanner() {
  return (
    <section className="bg-wine-700 text-white py-8 sm:py-10 px-4 sm:px-6 lg:px-8 mt-4 sm:mt-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        <div className="space-y-1.5">
          <h2 className="disp text-2xl sm:text-4xl font-bold">
            Open Through All Major Holidays
          </h2>
          <p className="text-wine-100 text-xs sm:text-sm max-w-xl">
            10:00 AM to 2:00 AM on Christmas Eve, Christmas Day, New Year&apos;s
            Eve, and New Year&apos;s Day.
          </p>
        </div>
        <a
          href={STORE_INFO.uberEatsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[44px] px-7 py-3 bg-gold-500 hover:bg-gold-400 text-cellar-charcoal font-bold text-xs uppercase tracking-widest rounded-sm transition shadow-md shrink-0 flex items-center justify-center"
        >
          Order Delivery
        </a>
      </div>
    </section>
  );
}
