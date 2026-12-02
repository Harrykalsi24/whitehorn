# Contributing

Thanks for your interest in improving **Whitehorn's Liquor Store** — the
official storefront for Whitehorn's Liquor Store in Northeast Calgary,
Alberta. This guide covers how to contribute to the storefront itself.

## Ways to contribute

- **Fix bugs** in the Next.js storefront
- **Improve catalogue accuracy** — only with verified store information
  (real products, prices, hours, and contact details; never invented
  reviews, ratings, awards, or delivery claims)
- **Improve documentation** — the README or `AGENTS.md`
- **Improve accessibility** — keyboard navigation, contrast, focus states

Browse the [open issues](https://github.com/Harrykalsi24/whitehorn/issues)
for something to pick up. For substantial or potentially breaking changes,
consider opening an issue first so we can align on the approach before
significant work begins.

## Development setup

**Prerequisites:** [Node.js](https://nodejs.org/) 24+.

```bash
git clone https://github.com/Harrykalsi24/whitehorn.git
cd whitehorn
npm ci
```

Before opening a PR, make sure the project is green:

```bash
npm run check   # lint + typecheck + build
```

## Source-of-truth files

Project instructions live in `AGENTS.md`. The product catalogue lives in
`src/components/sites/whitehorn/data.ts` — keep its counts, slugs, prices,
and store details truthful to the real shop.

## Submitting a pull request

1. **Fork** the repo and create a branch off `main` (e.g. `fix/shop-filter`
   or `docs/clarify-hours`).
2. Make your focused change in the appropriate file.
3. Run `npm run check` and make sure it passes.
4. Write a clear commit message that describes the change. Prefixes such as
   `fix:`, `feat:`, or `docs:` are welcome but not required.
5. Open a PR against `main`, fill out the PR template, and link a relevant
   issue when one exists (for example, `Closes #123`).
6. Keep PRs focused — one logical change per PR is much easier to review
   and merge.
