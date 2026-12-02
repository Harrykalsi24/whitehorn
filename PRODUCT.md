# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Local Calgary Northeast residents (Whitehorn, Temple, Rundle, and surrounding 52 Street NE commuters) looking for a nearby, late-night liquor store to browse available spirits, wine, champagne, beer, and mixers before visiting in person or calling ahead.

## Product Purpose

Provide a distinctive, fast, mobile-friendly digital storefront for **Whitehorn's Liquor Store** in Calgary, AB that lets customers browse the full in-store product catalogue, filter by category/origin/price, inspect bottle details, and immediately call or get directions to the store.

## Positioning

An independent, neighbourhood bottle shop on 52 Street NE in Whitehorn, Calgary, open late (`10:00 AM–2:00 AM` daily, user-provided) with a curated selection of champagne, spirits, wine, beer, and mixers—focused on straightforward in-store browsing, phone holds, and easy directions rather than third-party delivery markups.

## Operating Context

- Location: `4525 52 Street NE, Unit 9, Calgary, AB T1Y 7M3, Canada`
- Phone: `(403) 568-1551` (`tel:+14035681551`)
- Google Maps: `https://maps.app.goo.gl/q1tyEWsur1xp2ffg7`
- Hours: `10:00 AM–2:00 AM` daily (user-provided; public directory hours unindexed—confirm by phone if needed)
- Legal compliance: Alberta Gaming, Liquor and Cannabis (AGLC) 18+ age requirement for purchase and valid government-issued photo ID.

## Capabilities and Constraints

- Preserve 100% of the existing product catalogue (`src/components/sites/whitehorn/data.ts` — 8 `FEATURED_PRODUCTS`, 9 `BROWSE_CATEGORIES`, 10 `FILTER_CATEGORIES`, and all 8 product images + 8 thumbnails in `public/sites/whitehorn/`).
- Preserve and refine search, category filtering, origin/price filtering, sorting, and `/shop/[slug]` product detail pages.
- Zero references to MH2 Liquor Store or Uber Eats anywhere in the active codebase or assets.
- Do not modify `.agents/skills/clone-website/` or `.claude/commands/clone-website.md`.
- Do not invent customer reviews, testimonials, awards, delivery services, or unverified business claims.

## Brand Commitments

- Business name: **Whitehorn's Liquor Store**
- Distinct visual identity separate from MH2 Liquor Store (must not look like a clone or reskin).

## Evidence on Hand

- Product catalogue & images: `src/components/sites/whitehorn/data.ts` and `public/sites/whitehorn/` (8 products, 8 images + 8 thumbnails).
- Verified address & phone: `4525 52 Street NE, Unit 9, Calgary, AB T1Y 7M3`, `(403) 568-1551`.
- Absences (must NOT be fabricated): no indexed public customer reviews/testimonials, no delivery integration, no awards/ratings.

## Product Principles

1. **Catalogue first**: Every product, price, variant, and detail remains intact and effortless to find on mobile and desktop.
2. **Neighbourhood clarity**: Store location, hours, click-to-call, and Google Maps directions are always one tap away without clutter.
3. **Truthful storefront**: Only verified store details and real catalogue items—no fabricated reviews, badges, or delivery claims.
4. **Distinctive craft**: Editorial bottle-shop typography, intentional colour hierarchy, and purposeful micro-interactions with zero generic AI clichés.

## Accessibility & Inclusion

- WCAG AA colour contrast, semantic HTML landmarks, keyboard-navigable menus/filters/modals, visible focus states, and legible mobile typography.
