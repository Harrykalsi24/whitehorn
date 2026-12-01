"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

interface HeroSlide {
  badge: string;
  headlineStart: string;
  headlineGold: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  emoji: string;
  gradient: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    badge: "Open Daily 10 AM – 2 AM",
    headlineStart: "Late Night Wine &",
    headlineGold: "Cold Craft Beer.",
    description:
      "Curated bottles, chilled craft packs & everyday essentials in NW Calgary.",
    ctaLabel: "Shop All Bottles",
    ctaHref: "/shop",
    emoji: "🍷",
    gradient:
      "radial-gradient(ellipse at 85% 35%, #5E2638 0%, #2B181F 55%, #151012 100%)",
  },
  {
    badge: "Prestige Cellar Allocations",
    headlineStart: "Rare Whiskeys &",
    headlineGold: "Vintage Champagnes.",
    description:
      "Grand Cru cuvées, rare bourbon, and collectible sipping spirits.",
    ctaLabel: "Explore Champagne & Bourbon",
    ctaHref: "/shop?category=champagne",
    emoji: "🍾",
    gradient:
      "radial-gradient(ellipse at 85% 35%, #4A3319 0%, #231914 55%, #151012 100%)",
  },
  {
    badge: "Fast Delivery & Pickup",
    headlineStart: "Doorstep Delivery or",
    headlineGold: "15-Minute Pickup.",
    description:
      "Order right to your door on Uber Eats or call ahead for curbside pickup.",
    ctaLabel: "Order on Uber Eats",
    ctaHref:
      "https://www.ubereats.com/ca/store/mh2-liquor-store/FurwEWDqXG2txmJ3L1Kcig",
    emoji: "🚗",
    gradient:
      "radial-gradient(ellipse at 85% 35%, #16382E 0%, #10241D 55%, #0B1511 100%)",
  },
];

export function HeroCarousel() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const slide = HERO_SLIDES[activeSlide];

  const handlePrev = () => {
    setActiveSlide(
      (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
    );
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-3 sm:pt-6">
      <div className="relative rounded-lg sm:rounded-xl overflow-hidden shadow-xl border border-white/10">
        <div
          className="relative min-h-[210px] sm:min-h-[270px] lg:min-h-[310px] flex items-center p-5 sm:p-8 lg:p-12 transition-all duration-500 select-none"
          style={{ background: slide.gradient }}
        >
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#C9AE72_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />

          <div className="relative z-10 max-w-xl">
            <div className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border mb-2 sm:mb-3 backdrop-blur-md bg-emerald-500/20 text-emerald-300 border-emerald-500/30">
              <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
              <span>{slide.badge}</span>
            </div>

            <h2 className="disp text-2xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight sm:leading-[1.15]">
              {slide.headlineStart}{" "}
              <span className="text-gold-400 block sm:inline">
                {slide.headlineGold}
              </span>
            </h2>

            <p className="text-xs sm:text-sm lg:text-base text-[#D4CCC0] mt-1.5 sm:mt-2.5 max-w-md leading-relaxed line-clamp-2 sm:line-clamp-none">
              {slide.description}
            </p>

            <div className="mt-3.5 sm:mt-5">
              {slide.ctaHref.startsWith("http") ? (
                <a
                  className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 bg-gold-500 hover:bg-gold-400 active:scale-95 text-cellar-charcoal font-bold text-xs uppercase tracking-wider rounded-sm transition-all shadow-md"
                  href={slide.ctaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>{slide.ctaLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              ) : (
                <Link
                  className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 bg-gold-500 hover:bg-gold-400 active:scale-95 text-cellar-charcoal font-bold text-xs uppercase tracking-wider rounded-sm transition-all shadow-md"
                  href={slide.ctaHref}
                >
                  <span>{slide.ctaLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              )}
            </div>
          </div>

          <div className="absolute right-4 sm:right-8 lg:right-16 top-1/2 -translate-y-1/2 pointer-events-none opacity-20 sm:opacity-30 lg:opacity-40">
            <span className="text-7xl sm:text-9xl filter drop-shadow-2xl select-none">
              {slide.emoji}
            </span>
          </div>
        </div>

        {/* Dot Indicators */}
        <div className="absolute bottom-2.5 sm:bottom-4 left-0 right-0 flex justify-center items-center gap-1.5 z-20">
          {HERO_SLIDES.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveSlide(idx)}
              className={`h-1.5 sm:h-2 transition-all rounded-full cursor-pointer ${
                idx === activeSlide
                  ? "w-6 sm:w-8 bg-gold-400"
                  : "w-1.5 sm:w-2 bg-white/35 hover:bg-white/60"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        {/* Prev / Next Controls */}
        <button
          type="button"
          onClick={handlePrev}
          className="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/30 hover:bg-black/60 text-white border border-white/20 items-center justify-center transition cursor-pointer"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={handleNext}
          className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/30 hover:bg-black/60 text-white border border-white/20 items-center justify-center transition cursor-pointer"
          aria-label="Next slide"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
}
