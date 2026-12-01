# MH2 Liquor Store — Clone Brief

- **Source:** `https://www.mh2liquorstore.ca/`
- **Local Routes:**
  - `/` (`src/app/page.tsx`) — Homepage
  - `/shop` (`src/app/shop/page.tsx`) — Bottle catalog & categories
  - `/shop/[slug]` (`src/app/shop/[slug]/page.tsx`) — Featured bottle detail pages (8 static slugs)
  - `/delivery` (`src/app/delivery/page.tsx`) — Pickup & Uber Eats delivery
  - `/about` (`src/app/about/page.tsx`) — Neighbourhood store & customer reviews
  - `/contact` (`src/app/contact/page.tsx`) — Address, hours, phone, Google Maps link
- **Assets (`public/sites/mh2/`):**
  - `logo.png`, `absolut-vodka.jpg`, `bereche-champagne.jpg`, `besserat-champagne.jpg`, `billecart-champagne.jpg`, `canada-dry-club-soda.jpg`, `coca-cola-zero.jpg`, `corona-extra.png`, `grey-goose-vodka.jpg`
- **Fonts & Tokens (`src/app/layout.tsx`, `src/app/globals.css`):**
  - `Cormorant Garamond` (`.disp`), `Mulish` (body)
  - `cellar-cream: #F8F5EF`, `cellar-charcoal: #211C1C`, `cellar-border: #E4DDD0`, `wine-700: #6D2434`, `gold-500: #C9AE72`
- **Run:** `npm.cmd run dev` (or `npm.cmd run check`)
- **Gap:** Live browser screenshot comparison (`1440px` / `390px`) was skipped because Chrome DevTools remote debugging (`chrome://inspect/#remote-debugging`) was not active; DOM, CSS tokens, copy, and assets were extracted directly from the SSR HTML and stylesheet.
