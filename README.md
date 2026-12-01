# Whitehorn's Liquor Store

Official storefront web application for **Whitehorn's Liquor Store** in Northeast Calgary, Alberta.

- **Address:** 4525 52 Street NE, Unit 9, Calgary, AB T1Y 7M3, Canada
- **Phone:** [(403) 568-1551](tel:+14035681551)
- **Hours:** 10:00 AM–2:00 AM daily
- **Live Site:** https://harrykalsi24.github.io/whitehorn/

## Tech Stack

- **Next.js 16** (App Router, static export)
- **React 19** & **TypeScript**
- **Tailwind CSS v4**
- **Lucide React** icons

## Routes

- `/` — Storefront home, featured bottles, aisle directory, and store details
- `/shop` — Full product catalogue with search, aisle, origin, price, and sort filters
- `/shop/[slug]` — Individual bottle specifications, tasting notes, and store hold details
- `/about` — Store overview and aisle directory
- `/contact` — Address, directions, opening hours, and phone contact

## Development

```bash
npm install
npm run dev      # Start local dev server at http://localhost:3000
npm run check    # Run ESLint, TypeScript check, and production build
```

## Deployment

Configured for static export (`output: "export"`) and automated deployment to GitHub Pages via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) on push to `main`.
