# IEEE Information Theory Society — SRM IST Student Branch Chapter

Official public web platform for the **IEEE Information Theory Society — SRM IST Student Branch Chapter** (School of Computing • Department of Computing Technologies (CTECH), SRM Institute of Science and Technology, Kattankulathur — under **IEEE Madras Section**).

## Design System & Color Palette

Built without blue, cyan, or purple brand accents:
- **Obsidian** (`#171A17`) — Primary background canvas
- **Deep Olive** (`#343B32`) — Secondary architectural surface
- **Burnt Copper** (`#C4774A`) — Primary accent, CTAs, active navigation indicators
- **Muted Sage** (`#A7B39A`) — Supporting badges, engineering reticle lines, metadata
- **Warm Ivory** (`#F3EFE5`) — High-contrast headings and editorial panels

Typography: **Space Grotesk** (display), **Inter** (body), **JetBrains Mono** (technical formulas & labels).

## Tech Stack

- **Framework:** Next.js 16 (App Router), TypeScript, Tailwind CSS v4
- **Animations & 3D:** Framer Motion (`<MotionConfig reducedMotion="user">`) + lazy-loaded React Three Fiber / Three.js Shannon Lattice
- **Backend:** Supabase PostgreSQL, Row Level Security (RLS), atomic registration RPC
- **Forms & Validation:** React Hook Form + Zod
- **Transactional Emails:** Resend (server-side only)

## Local Development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Note for Windows environments with Application Control restrictions on `.node` addons: `package.json` configures `next dev --webpack` and `next build --webpack` with `@next/swc-wasm-nodejs` for portable builds.

## Supabase Setup

1. Create a Supabase project and copy your URL, Anon Key, and Service Role Key into `.env.local` (see `.env.example`).
2. Run [`supabase/migrations/202612020001_initial_schema.sql`](supabase/migrations/202612020001_initial_schema.sql) in the Supabase SQL Editor (and [`supabase/migrations/202612030001_remove_admin_console.sql`](supabase/migrations/202612030001_remove_admin_console.sql) if upgrading an earlier schema).
3. Run [`supabase/seed.sql`](supabase/seed.sql) to populate the verified chapter events, faculty mentors, student team, initiatives, rankings, and gallery.

## Verification Scripts

```bash
npm run typecheck
npm run lint
npm run build
```
