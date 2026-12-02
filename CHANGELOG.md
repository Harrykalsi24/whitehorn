# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Fixed

- Catalogue counts now match the real 8-product catalogue (Wine, Whiskey,
  Tequila, Gin, and Rum show 0 instead of invented totals; "All Bottles"
  is 8, not 48).
- Gin and Rum filter slugs fixed (`gins`/`rums` → `gin`/`rum`) so they match
  the product slug convention.
- Removed the unverified 4.90 rating on every product; the rating field was
  never displayed and the values were not real store data.
- Rebranded the repository from the website-cloner template it was built
  from: package identity, LICENSE, docs, and favicon now say Whitehorn's
  Liquor Store. The favicon is the store's own header emblem, replacing the
  generic triangle carried over from the template.

## [0.1.0] - 2026-12-01

### Added

- Initial Whitehorn's Liquor Store storefront: Next.js 16 static export
  deployed to GitHub Pages.
- Home, shop catalogue with search and filters, product detail pages,
  about, and contact routes for the Calgary NE shop (4525 52 Street NE,
  Unit 9 — open 10:00 AM–2:00 AM daily).
- 8 featured products with real photos, prices, and tasting notes.
