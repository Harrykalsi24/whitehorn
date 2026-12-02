<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Whitehorn's Liquor Store

## What This Is
The official storefront for **Whitehorn's Liquor Store** (4525 52 Street NE, Unit 9, Calgary, AB — open 10:00 AM–2:00 AM daily). A Next.js 16 static export, deployed to GitHub Pages. Catalogue data lives in `src/components/sites/whitehorn/data.ts` — 8 featured products; counts, slugs, prices, and store details must stay truthful to the real shop, never invented.

## Tech Stack
- **Framework:** Next.js 16 (App Router, React 19, TypeScript strict)
- **UI:** shadcn/ui (Base UI primitives, Tailwind CSS v4, `cn()` utility)
- **Icons:** Lucide React, plus the Whitehorn emblem (`WhitehornEmblem` in `Header.tsx`)
- **Styling:** Tailwind CSS v4 with oklch design tokens
- **Deployment:** GitHub Pages (static export, basePath `/whitehorn` on Actions)

## Commands
- `npm run dev` — Start dev server
- `npm run build` — Production build
- `npm run lint` — ESLint check
- `npm run typecheck` — TypeScript check
- `npm run check` — Run lint + typecheck + build

## Code Style
- TypeScript strict mode, no `any`
- Named exports, PascalCase components, camelCase utils
- Tailwind utilities or scoped CSS; avoid inline styles unless behavior needs dynamic values
- 2-space indentation
- Responsive: mobile-first

## Design Principles
- **Truthful storefront** — only verified store details and real catalogue items; no invented reviews, ratings, awards, or delivery claims
- **Real content** — use actual text and assets from the store, not placeholders
- **Beauty-first** — every pixel matters

## Project Structure
```
src/
  app/              # Next.js routes
  components/       # React components
    ui/             # shadcn/ui primitives
    sites/<site>/   # Source-specific components, including extracted SVGs
  lib/
    utils.ts        # cn() utility (shadcn)
  types/            # TypeScript interfaces
  hooks/            # Custom React hooks
public/
  sites/<site>/     # Source-specific images, fonts, video, and other assets
docs/
  research/<site>/  # Page brief, asset map, and inspection evidence
  design-references/ # Screenshots and visual references
scripts/            # Asset download scripts
.agents/
  skills/
    clone-website/  # Canonical cross-agent cloning workflow
.claude/
  commands/
    clone-website.md # Thin Claude Code invocation bridge
```

## Agent Workflow
- Catalogue changes go through `src/components/sites/whitehorn/data.ts`; keep counts, slugs, prices, and store details truthful to the real shop.
- Do not modify `.agents/skills/clone-website/` or `.claude/commands/clone-website.md` — they are the frozen cloning workflow this storefront was built from, not storefront code.
