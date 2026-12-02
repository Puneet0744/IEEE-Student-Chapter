# IEEE Information Theory Society — SRM IST Student Branch Chapter

Official web platform for the **IEEE Information Theory Society — SRM Institute of Science and Technology (Kattankulathur) Student Branch Chapter**, chartered under the **School of Computing • Department of Computing Technologies (CTECH)** within the **IEEE Madras Section**.

---

## A. Project Overview

### What This Application Does
This is a **public-facing informational and event-engagement web application** built with Next.js App Router, TypeScript, Tailwind CSS v4, Framer Motion, React Three Fiber, Supabase, and Resend.

### Primary Purpose & Main Features
- Presents the chapter's identity, Claude Shannon's 1948 Information Theory heritage, CTECH research initiatives, algorithmic code sprint tracks, faculty advisors, 19-member student executive/domain team, institutional SRM IST rankings, and media gallery.
- Provides a **visual-first, minimal-text 8-section homepage** paired with dedicated deep-dive subpages (`/about`, `/activities`, `/events`, `/events/[slug]`, `/team`, `/projects`, `/achievements`, `/gallery`, `/contact`).
- Supports **accountless student event registration** with database-level atomic seat capacity enforcement, duplicate protection, `.ICS` / Google Calendar exports, and automated Resend email confirmations.
- Provides a **public inquiry form** (`/contact`) backed by Supabase PostgreSQL and Resend notifications.
- Works **out-of-the-box locally even without a live Supabase connection** via canonical seed data in [`src/data/ieee-srm-seed.ts`](src/data/ieee-srm-seed.ts).

### Intended Users & Current Scope
- **Intended Users:** SRM IST students, CTECH faculty mentors, IEEE Madras Section guests, and prospective event participants.
- **Public-Only Website (No Admin Console):** The `/admin` dashboard, admin login/authentication routes, middleware, and analytics charts were intentionally removed from this repository. There is currently **no admin UI or login flow** in the codebase.

---

## B. Technology Stack

| Layer | Technology / Library | Version (`package.json`) | Purpose in This Project |
| :--- | :--- | :--- | :--- |
| **Framework** | Next.js (App Router) | `16.5.0` | Server Components, routing, ISR, API Route Handlers, `next/image`, `next/font/google`, SEO (`sitemap.ts`, `robots.ts`) |
| **UI Runtime** | React / React DOM | `19.3.1` | Component rendering across client & server boundaries |
| **Language** | TypeScript | `^5` | Strict static typing (`strict: true`) |
| **Styling** | Tailwind CSS + PostCSS | `4.3.3` / `^4.3.5` | Utility-first styling with CSS variable design tokens (`@theme inline`) |
| **Animations** | Framer Motion | `^14.14.0` | Scroll-triggered reveals, layout-animated tabs, lightboxes, counters, reduced-motion support |
| **3D Graphics** | Three.js + React Three Fiber + Drei | `^0.187.0` / `^9.8.2` / `^10.7.9` | Lazy-loaded interactive 3D Shannon Channel Lattice in the hero (`ssr: false`) |
| **Database & Storage** | Supabase (`@supabase/supabase-js`) | `^2.120.0` | PostgreSQL public queries, atomic RPC calls, service-role writes, Storage buckets |
| **Forms & Validation** | React Hook Form + Zod + Resolvers | `^7.92.0` / `^4.6.7` / `^7.0.10` | Client and server schema validation for registration and inquiry forms |
| **Icons & Class Utils** | Lucide React, `clsx`, `tailwind-merge`, `class-variance-authority` | `^1.86.0` / `^2.1.1` / `^3.7.3` / `^0.7.1` | Crisp technical iconography and safe class composition |
| **Transactional Email** | Resend | `^6.41.0` | Server-side confirmation and chapter notification emails |
| **Linting & Build** | ESLint + `eslint-config-next` + `@next/swc-wasm-nodejs` | `^10` / `16.5.0` / `^16.5.0` | Static code quality and portable SWC WASM compilation with `--webpack` |

> **Note:** No charting library (such as Recharts) or cookie-auth SSR package (`@supabase/ssr`) is installed, as there is no admin dashboard or user authentication in this application.

---

## C. Complete Project Architecture

For a deeper architectural breakdown (sequence diagrams, caching strategy, and WebGL error handling), see [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).

### Architectural Overview
1. **Frontend Architecture (`src/app/`, `src/components/`):**
   - `RootLayout` (`src/app/layout.tsx`) loads `Space Grotesk`, `Inter`, and `JetBrains Mono`, wraps children in `<MotionConfig reducedMotion="user">` (`MotionProvider.tsx`), renders the fixed background `AmbientLabCanvas`, sticky `Navbar` (with floating Command Pill Rail and full-screen Directory overlay), `PageTransition`, and `Footer`.
   - Public pages render as **Server Components** that fetch data through `src/lib/content-service.ts` and hydrate interactive client sections (`EventsShowcaseSection`, `TeamShowcaseSection`, `GallerySection`, `HeroSection` with lazy-loaded `ShannonLattice3D`).
2. **Backend / Server-Side Architecture (`src/app/api/`, `src/lib/`):**
   - Next.js App Router Route Handlers (`POST /api/registrations`, `POST /api/contact`, `POST /api/applications`) enforce per-IP sliding-window rate limits (`src/lib/rate-limit.ts`), validate payloads with Zod (`src/lib/validation.ts`), execute writes using the server-only `createSupabaseServiceClient()`, and send emails via Resend (`src/lib/email.ts`).
3. **Database & Storage (`supabase/`):**
   - Public content tables allow read-only anonymous access (`SELECT` where `published = true`) via PostgreSQL Row Level Security (RLS).
   - Private submission tables (`event_registrations`, `applications`, `contact_inquiries`) have **no public read policies** and are accessed strictly via the server-side `SUPABASE_SERVICE_ROLE_KEY`.
   - Event seat capacity is enforced atomically inside PostgreSQL via `register_for_event_atomic(...)` (`SELECT ... FOR UPDATE`).
4. **Authentication & Authorization:**
   - Public visitors do not register or log in. No admin or user auth middleware (`proxy.ts`/`middleware.ts`) exists in the project.
5. **Graceful Seed Fallback:**
   - If `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` are unset (or tables are empty), `src/lib/content-service.ts` automatically returns verified data from `src/data/ieee-srm-seed.ts` so the public UI renders cleanly out-of-the-box.

```mermaid
flowchart LR
  User["Visitor Browser"] -->|"GET /events/[slug], /, etc."| NextPages["Next.js Server Components"]
  NextPages -->|"Read public data"| ContentSvc["content-service.ts"]
  ContentSvc -->|"When configured"| SupaAnon["Supabase Public Client (Anon Key)"]
  ContentSvc -->|"Offline / Unseeded fallback"| Seed["ieee-srm-seed.ts"]

  User -->|"POST /api/registrations or /api/contact"| RouteHandlers["API Route Handlers"]
  RouteHandlers -->|"IP Rate Limit + Zod"| ServiceClient["Supabase Service Client (Service Key)"]
  ServiceClient -->|"Atomic RPC / Insert"| Postgres["Supabase PostgreSQL (RLS)"]
  RouteHandlers -->|"Transactional Emails"| Resend["Resend API"]
```

---

## D. Complete Folder and File Structure

```text
ieee-srm-ist/
├── .env.example                           # Safe environment variable template
├── .gitignore                             # Ignores node_modules, .next, .env*, build artifacts
├── AGENTS.md                              # Next.js 16 version-matched agent guidance block
├── README.md                              # Primary project documentation
├── docs/
│   └── ARCHITECTURE.md                    # Deep-dive system & data-flow architecture
├── eslint.config.mjs                      # ESLint flat config (next/core-web-vitals + typescript)
├── next.config.ts                         # Next.js remote image patterns (Supabase & legacy assets)
├── package.json                           # Project metadata, scripts, and dependencies
├── package-lock.json                      # Locked npm dependency tree
├── postcss.config.mjs                     # Tailwind CSS v4 PostCSS plugin configuration
├── tsconfig.json                          # TypeScript strict configuration & @/* path alias
├── public/
│   ├── favicon.svg                        # Chapter favicon
│   └── assets/
│       ├── ieee-theory-logo.jpg           # Official IEEE Information Theory Society emblem
│       ├── inaugural-poster.png           # Official Oct 2026 Inaugural Ceremony poster
│       ├── srm-logo.jpg                   # Official SRM IST seal
│       ├── team/                          # Verified portraits for 4 faculty mentors + 19 students
│       └── visuals/
│           └── information-bottleneck.jpg # Editorial artwork for Machine Learning project track
├── supabase/
│   ├── seed.sql                           # Canonical SQL seed data matching the live chapter
│   └── migrations/
│       ├── 202612020001_initial_schema.sql        # Public tables, indexes, atomic RPC, RLS, storage
│       └── 202612030001_remove_admin_console.sql  # Cleanup script dropping earlier admin tables/policies
└── src/
    ├── app/
    │   ├── favicon.ico                    # Application icon
    │   ├── globals.css                    # CSS variables, color tokens, @theme inline, lab grid utils
    │   ├── layout.tsx                     # Root HTML layout, Google Fonts, MotionProvider, Chrome
    │   ├── page.tsx                       # Visual-first 8-section Homepage
    │   ├── robots.ts                      # Dynamic robots.txt generator
    │   ├── sitemap.ts                     # Dynamic XML sitemap including event detail slugs
    │   ├── about/page.tsx                 # Charter, Shannon 1948 essay, Scientific Scope, Rankings
    │   ├── achievements/page.tsx          # SRM IST rankings & accreditation ledger
    │   ├── activities/page.tsx            # Four Core Student Initiatives & Scientific Scope
    │   ├── contact/page.tsx               # Campus location, social channels & Inquiry Form
    │   ├── events/
    │   │   ├── page.tsx                   # Full events directory with status tabs & dignitaries
    │   │   └── [slug]/page.tsx            # Individual event monograph & student registration form
    │   ├── gallery/page.tsx               # Filterable media archive with Lightbox modal
    │   ├── projects/page.tsx              # Algorithmic Code Labs & simulations showcase
    │   ├── team/page.tsx                  # Full 23-member Faculty & Student directory w/ domain filter
    │   └── api/
    │       ├── registrations/route.ts     # POST event registration -> atomic RPC -> Resend email
    │       ├── contact/route.ts           # POST public inquiry -> PostgreSQL -> Resend email
    │       └── applications/route.ts      # POST recruitment API (backend retained; /join UI removed)
    ├── components/
    │   ├── forms/
    │   │   ├── ContactInquiryForm.tsx     # Validated contact inquiry form
    │   │   └── EventRegistrationForm.tsx  # Accountless event seat registration form
    │   ├── layout/
    │   │   ├── Footer.tsx                 # Minimal Obsidian footer with contact & social links
    │   │   └── Navbar.tsx                 # Floating Command Pill Rail + Directory overlay
    │   ├── motion/
    │   │   ├── AmbientLabCanvas.tsx       # Fixed particle constellation + scroll-parallax orbs
    │   │   ├── AnimatedButton.tsx         # Tactile copper/sage/ivory CTA with arrow motion
    │   │   ├── AnimatedCard.tsx           # Hover-elevated card with copper corner ticks
    │   │   ├── AnimatedCounter.tsx        # Viewport-triggered single-run numeric counter
    │   │   ├── AnimationWrapper.tsx       # Declarative motion variant wrapper
    │   │   ├── ImageReveal.tsx            # Mask-reveal image & full-screen LightboxModal
    │   │   ├── MotionProvider.tsx         # <MotionConfig reducedMotion="user"> root provider
    │   │   ├── PageTransition.tsx         # Smooth AnimatePresence route transition wrapper
    │   │   ├── RevealSection.tsx          # Section-level whileInView fade-up reveal
    │   │   ├── ShannonLattice3D.tsx       # React Three Fiber 3D lattice + WebGL ErrorBoundary
    │   │   └── StaggerContainer.tsx       # Staggered parent/child entrance primitives
    │   ├── sections/
    │   │   ├── AboutVisualSection.tsx     # Homepage Warm Ivory intro + Signal Optics visual
    │   │   ├── ActivitiesSection.tsx      # Interactive 01–04 split stepper dossier
    │   │   ├── ContactSection.tsx         # CTECH address, channels & ContactInquiryForm wrapper
    │   │   ├── EventDetailClient.tsx      # Poster Lightbox + Google Calendar & .ICS triggers
    │   │   ├── EventsShowcaseSection.tsx  # Homepage compact card & full /events exhibition view
    │   │   ├── GallerySection.tsx         # Asymmetric mosaic gallery + Lightbox modal
    │   │   ├── HeroSection.tsx            # Full-viewport hero + 3D Shannon Lattice
    │   │   ├── HighlightsSection.tsx      # Deep Olive verified metrics + 4 visual pillar tiles
    │   │   ├── MissionAndScopeSection.tsx # Detailed 1948 essay + interactive Scope Console
    │   │   ├── ProjectsSection.tsx        # Asymmetric Bento & full Algorithmic Labs grid
    │   │   ├── RankingsSection.tsx        # Deep Olive SRM IST national survey ledger
    │   │   └── TeamShowcaseSection.tsx    # Homepage photography grid & full /team directory
    │   ├── ui/
    │   │   ├── Badge.tsx                  # Copper/Sage/Olive/Ivory mono pill badge
    │   │   ├── PageBanner.tsx             # Subpage breadcrumb + title header
    │   │   └── SectionHeader.tsx          # Standardized section heading block
    │   └── visuals/
    │       └── LabVisualPlates.tsx        # Animated vector instruments (Wave, Polar, Compression, ML)
    ├── data/
    │   └── ieee-srm-seed.ts               # Canonical seed dataset mirrored from chapter records
    ├── lib/
    │   ├── content-service.ts             # Supabase public reader with automatic seed fallback
    │   ├── email.ts                       # Server-side Resend HTML email templates & senders
    │   ├── rate-limit.ts                  # In-memory per-IP rate limiter
    │   ├── utils.ts                       # cn(), slugify(), date formatting, .ICS/GCal builders, status
    │   ├── validation.ts                  # Zod v4 schemas for forms
    │   ├── motion/variants.ts             # Centralized Framer Motion variants & easing curves
    │   └── supabase/
    │       ├── config.ts                  # Safe env reader (returns null if unconfigured)
    │       └── server.ts                  # Public anon client & server-only service-role client
    └── types/
        └── database.ts                    # TypeScript interfaces matching PostgreSQL schema
```

---

## E. Features and Functionality

| Feature | Status | Implementation & Notes |
| :--- | :--- | :--- |
| **Visual-First Homepage** | **Implemented** | [`src/app/page.tsx`](src/app/page.tsx) composes Hero (with 3D Lattice), Warm Ivory Visual About, Deep Olive Highlights, Featured Event, Asymmetric Projects, Photography-Led Team, and Mosaic Gallery (paired with minimal Footer in `RootLayout`). |
| **Multi-Page Chapter Website** | **Implemented** | `/about`, `/activities`, `/events`, `/events/[slug]`, `/team`, `/projects`, `/achievements`, `/gallery`, `/contact` all render with unified styling and `PageTransition`. |
| **Framer Motion & 3D System** | **Implemented** | Centralized in `src/lib/motion/variants.ts` and `src/components/motion/*`; includes `AmbientLabCanvas`, `ShannonLattice3D` (lazy-loaded), `AnimatedCounter`, `ImageReveal`, and `LightboxModal`. |
| **Dynamic Event Status & Calendars** | **Implemented** | `getEventDisplayStatus` in `src/lib/utils.ts` computes `upcoming`, `ongoing`, or `completed` dynamically from `starts_at`/`ends_at`; exports `.ICS` files and Google Calendar links. |
| **Accountless Event Registration** | **Implemented (Requires Env Vars for Live DB)** | `EventRegistrationForm.tsx` -> `POST /api/registrations` -> `register_for_event_atomic` RPC -> Resend confirmation email. Returns `HTTP 503` cleanly if Supabase service key is not configured. |
| **Public Contact Inquiry Form** | **Implemented (Requires Env Vars for Live DB)** | `ContactInquiryForm.tsx` -> `POST /api/contact` -> `contact_inquiries` table -> Resend notification email. Returns `HTTP 503` cleanly if Supabase service key is not configured. |
| **Recruitment Applications API** | **Backend Retained (No UI Route)** | `POST /api/applications` exists in `src/app/api/applications/route.ts`, while the `/join` UI page and `RecruitmentForm` were removed per user direction. |
| **Seed Fallback Content** | **Implemented** | `src/lib/content-service.ts` serves verified data from `src/data/ieee-srm-seed.ts` whenever Supabase env variables are missing or tables return 0 rows. |
| **Gallery Proceedings Archive** | **Implemented (Inaugural State)** | Displays the official Inaugural Ceremony poster plus verified leadership photography frames; new ceremony photography can be added via `gallery` table, [`supabase/seed.sql`](supabase/seed.sql), or [`src/data/ieee-srm-seed.ts`](src/data/ieee-srm-seed.ts). |
| **Admin Console (`/admin`)** | **Removed** | Intentionally removed from UI, API, middleware, and SQL schema. |

---

## F. Installation and Setup

### 1. Prerequisites
- **Node.js:** `v20.9.0` or higher (tested on `v24.21.0`)
- **npm:** `v10+` (tested on `11.19.0`)
- **Git:** Installed (`git --version`)
- **Supabase Account** *(optional for UI preview; required for live database persistence)*
- **Resend Account** *(optional; required for sending confirmation & notification emails)*

### 2. Clone and Open the Repository
```bash
git clone https://github.com/Puneet0744/IEEE-Student-Chapter.git
cd IEEE-Student-Chapter
```

### 3. Install Dependencies
```bash
npm install
```
> **Windows PowerShell Note:** If Windows Execution Policy blocks `npm.ps1` / `npx.ps1`, invoke `npm.cmd install` and `npx.cmd ...` instead (or run inside Command Prompt / Git Bash).

### 4. Create the Environment File
Copy the template file and fill in your credentials only for services you intend to connect:

```bash
cp .env.example .env.local
```
*(PowerShell: `Copy-Item .env.example .env.local`)*

> You can skip configuring Supabase and Resend initially if you only want to run and inspect the UI — the app automatically renders using canonical seed data when Supabase environment variables are absent.

### 5. Configure Supabase (Required for Live Database & Forms)
1. Create a new project in the [Supabase Dashboard](https://supabase.com/dashboard).
2. Open **Project Settings → API** and copy your **Project URL**, **anon public key**, and **service_role secret key** into `.env.local`.
3. Open the **SQL Editor** in Supabase and run [`supabase/migrations/202612020001_initial_schema.sql`](supabase/migrations/202612020001_initial_schema.sql) to create all tables, indexes, `register_for_event_atomic`, RLS policies, and Storage buckets (`chapter-media`, `application-resumes`).
   - *If upgrading an older instance that previously had Admin Console tables (`profiles`, `admin_roles`, `audit_logs`, `event_attendance`), also run [`supabase/migrations/202612030001_remove_admin_console.sql`](supabase/migrations/202612030001_remove_admin_console.sql).*
4. Run [`supabase/seed.sql`](supabase/seed.sql) in the SQL Editor to populate the chapter settings, events, faculty mentors, 19 student leaders, initiatives, projects, institutional rankings, and gallery items.

### 6. Configure Transactional Email (Resend)
1. Create an API key in [Resend](https://resend.com/).
2. Set `RESEND_API_KEY`, `RESEND_FROM_EMAIL` (use `onboarding@resend.dev` for sandbox testing or your verified domain), and `CHAPTER_NOTIFICATION_EMAIL` in `.env.local`.

### 7. Start the Development Server
```bash
npm run dev
```
Open `http://localhost:3000` in your browser.

---

## G. Environment Variables

| Variable | Purpose | Required? | Where to Obtain / Notes | Exposure |
| :--- | :--- | :--- | :--- | :--- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project REST endpoint | Optional (Required for live DB) | Supabase Dashboard → Project Settings → API | Public (Client & Server) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Public anonymous key restricted by RLS | Optional (Required for live DB) | Supabase Dashboard → Project Settings → API | Public (Client & Server) |
| `SUPABASE_SERVICE_ROLE_KEY` | Elevated server key bypassing RLS for form writes & seat counts | Optional (Required for `/api/registrations` & `/api/contact`) | Supabase Dashboard → Project Settings → API | **Server-Side ONLY** |
| `RESEND_API_KEY` | API key for sending transactional emails | Optional (Emails skipped if unset) | Resend Dashboard → API Keys | **Server-Side ONLY** |
| `RESEND_FROM_EMAIL` | Sender address header in Resend emails | Optional (Defaults to `IEEE ITS SRM IST <onboarding@resend.dev>`) | Verified domain in Resend | **Server-Side ONLY** |
| `CHAPTER_NOTIFICATION_EMAIL` | Recipient address for registration/inquiry alerts | Optional (Defaults to `ieee.its.srm@gmail.com`) | Official chapter inbox | **Server-Side ONLY** |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin for OG tags, `sitemap.xml`, `robots.txt` | Optional (Defaults to `https://ieee-its-srmist.vercel.app`) | `http://localhost:3000` locally or production URL | Public (Client & Server) |

### Security Rules
- **NEVER** prefix `SUPABASE_SERVICE_ROLE_KEY` or `RESEND_API_KEY` with `NEXT_PUBLIC_`.
- **NEVER** commit `.env.local` or any real key/token into Git (`.env*` is ignored in `.gitignore`).

### `.env.example` Template
```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key

# Resend Transactional Email (Server-side only)
RESEND_API_KEY=re_your_resend_api_key
RESEND_FROM_EMAIL=IEEE ITS SRM IST <onboarding@resend.dev>
CHAPTER_NOTIFICATION_EMAIL=ieee.its.srm@gmail.com

# Site Origin
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

---

## H. Running the Project

| Task | Command | Notes / URL |
| :--- | :--- | :--- |
| **Start Development Server** | `npm run dev` | Runs `next dev --webpack` on `http://localhost:3000` |
| **Production Build** | `npm run build` | Runs `next build --webpack` and compiles static + dynamic routes |
| **Start Production Server** | `npm run start` | Runs `next start` on `http://localhost:3000` (pass `-p 3100` for custom port) |
| **TypeScript Check** | `npm run typecheck` | Runs `tsc --noEmit` |
| **ESLint Check** | `npm run lint` | Runs `eslint` (`eslint-config-next`) |
| **Automated Tests** | *Not configured* | No unit or E2E test runner (`jest`, `vitest`, `playwright`) is installed in `package.json` |

> **Why `--webpack`?** `package.json` explicitly passes `--webpack` to `next dev` and `next build` together with `@next/swc-wasm-nodejs` so builds succeed reliably on Windows environments where Application Control policies block native `.node` SWC binaries (Turbopack requires native bindings).

---

## I. Routes and Pages

| Route | Source File | Purpose | Access |
| :--- | :--- | :--- | :--- |
| `/` | `src/app/page.tsx` | Visual-first 8-section chapter overview | Public |
| `/about` | `src/app/about/page.tsx` | Charter, CTECH affiliation, Shannon 1948 essay, Scientific Scope Console, Rankings | Public |
| `/activities` | `src/app/activities/page.tsx` | Four Core Student Initiatives stepper & Scientific Scope | Public |
| `/events` | `src/app/events/page.tsx` | Filterable Events directory (`All`, `Upcoming`, `Ongoing`, `Completed`), posters, dignitaries | Public |
| `/events/[slug]` | `src/app/events/[slug]/page.tsx` | Dynamic event detail monograph, calendar exports, and student registration form | Public |
| `/team` | `src/app/team/page.tsx` | Complete 23-person Faculty & Student roster with domain filters | Public |
| `/projects` | `src/app/projects/page.tsx` | Algorithmic Code Labs & simulations (`Polar`, `LDPC`, `Compression`, `ML`) | Public |
| `/achievements` | `src/app/achievements/page.tsx` | SRM IST verified national rankings (`NIRF`, `IIRF`, `The Week`, `Times`, `NAAC A++`, `UGC Cat 1`) | Public |
| `/gallery` | `src/app/gallery/page.tsx` | Filterable visual archive with interactive Lightbox | Public |
| `/contact` | `src/app/contact/page.tsx` | CTECH campus address, email, social links & inquiry form | Public |
| `/sitemap.xml` | `src/app/sitemap.ts` | Dynamic XML sitemap covering static routes & event slugs | Public |
| `/robots.txt` | `src/app/robots.ts` | Search crawler configuration | Public |
| `POST /api/registrations` | `src/app/api/registrations/route.ts` | Event registration submission endpoint (rate-limited, Zod, atomic RPC, Resend) | Public API |
| `POST /api/contact` | `src/app/api/contact/route.ts` | Public contact inquiry submission endpoint (rate-limited, Zod, Resend) | Public API |
| `POST /api/applications` | `src/app/api/applications/route.ts` | Recruitment submission endpoint (retained API; no active `/join` UI route) | Public API |

> **Admin Routes:** None. All `/admin/*` and `/api/admin/*` routes were removed and return `404`.

---

## J. Database Documentation

Defined in [`supabase/migrations/202612020001_initial_schema.sql`](supabase/migrations/202612020001_initial_schema.sql) and seeded via [`supabase/seed.sql`](supabase/seed.sql).

### Tables Overview

| Table | Purpose | Key Columns | Relationships | RLS Access |
| :--- | :--- | :--- | :--- | :--- |
| `chapters` | Chapter metadata & IEEE section | `id`, `slug` (unique), `name`, `parent_section`, `department`, `published` | Standalone | Public `SELECT` (`published = true`) |
| `events` | Chapter ceremonies, workshops, keynotes | `id`, `slug` (unique), `title`, `category`, `starts_at`, `ends_at`, `venue`, `dignitaries` (jsonb), `capacity`, `registration_open`, `published`, `archived` | Referenced by `event_registrations`, `gallery` | Public `SELECT` (`published = true AND archived = false`) |
| `event_registrations` | Student event sign-ups | `id`, `event_id` (FK), `full_name`, `email`, `register_number`, `department`, `year_of_study`, `status`, `checked_in` | Belongs to `events(id)` (`ON DELETE CASCADE`) | **Private** (No public `SELECT`; written via `register_for_event_atomic`) |
| `recruitment_campaigns` | Recruitment cycle definitions *(retained schema)* | `id`, `title`, `cycle_label`, `domains` (`text[]`), `is_open`, `published` | Referenced by `applications` | Public `SELECT` (`published = true`) |
| `applications` | Recruitment submissions *(retained schema)* | `id`, `campaign_id` (FK), `full_name`, `email`, `register_number`, `preferred_domain`, `resume_path`, `status` | Optional FK to `recruitment_campaigns(id)` | **Private** (No public `SELECT`; written via `/api/applications`) |
| `team_members` | Faculty mentors & student leadership | `id`, `full_name`, `role`, `domain`, `category` (`faculty`/`student`), `image_url`, `display_order`, `published` | Standalone | Public `SELECT` (`published = true`) |
| `activities` | Chapter initiatives / pillars | `id`, `pillar_number`, `domain_tag`, `title`, `bullets` (`text[]`), `display_order`, `published` | Standalone | Public `SELECT` (`published = true`) |
| `projects` | Algorithmic lab tracks | `id`, `slug` (unique), `title`, `domain`, `status`, `technologies` (`text[]`), `repo_url`, `published` | Standalone | Public `SELECT` (`published = true AND status <> 'archived'`) |
| `achievements` | Verified institutional rankings & milestones | `id`, `source_badge`, `survey_name`, `year`, `highlight_rank`, `breakdown` (jsonb), `published` | Standalone | Public `SELECT` (`published = true`) |
| `gallery` | Ceremony posters & visual media items | `id`, `title`, `caption`, `category`, `image_url`, `event_id` (FK), `published` | Optional FK to `events(id)` | Public `SELECT` (`published = true`) |
| `announcements` | Chapter notices | `id`, `title`, `message`, `badge`, `is_active`, `priority` | Standalone | Public `SELECT` (`is_active = true`) |
| `site_settings` | Chapter identity, contact & social links | `id` (`'default'`), `chapter_name`, `theme_motto`, `contact_email`, `linkedin_url`, `instagram_url` | Standalone | Public `SELECT` (`true`) |
| `contact_inquiries` | Public contact messages | `id`, `full_name`, `email`, `register_number_or_dept`, `message`, `status` | Standalone | **Private** (No public `SELECT`; written via `/api/contact`) |

### Entity-Relationship Diagram

```mermaid
erDiagram
  events ||--o{ event_registrations : "receives"
  events ||--o{ gallery : "featured_in"
  recruitment_campaigns ||--o{ applications : "collects"

  events {
    uuid id PK
    text slug UK
    text title
    timestamptz starts_at
    int capacity
    boolean registration_open
    boolean published
    boolean archived
  }

  event_registrations {
    uuid id PK
    uuid event_id FK
    text full_name
    text email
    text register_number
    text status
  }

  gallery {
    uuid id PK
    uuid event_id FK
    text title
    text image_url
    boolean published
  }

  recruitment_campaigns {
    uuid id PK
    text title
    boolean is_open
    boolean published
  }

  applications {
    uuid id PK
    uuid campaign_id FK
    text email
    text preferred_domain
    text resume_path
    text status
  }
```

### Key Database Mechanics
- **Atomic Seat Capacity & Duplicate Prevention (`register_for_event_atomic`):** Locks the `events` row (`FOR UPDATE`), verifies publication/open status and remaining seats (`COUNT(*) < capacity`), and inserts into `event_registrations`. Two partial unique indexes (`idx_event_reg_unique_email` and `idx_event_reg_unique_regno` where `status = 'confirmed'`) prevent duplicate active bookings.
- **Storage Buckets:**
  - `chapter-media` (`public = true`) — public read policy for chapter media.
  - `application-resumes` (`public = false`) — private bucket written server-side only by `/api/applications`.
- **Backup & Recovery:** Managed through standard Supabase PostgreSQL automated backups/PITR on hosted plans; schema & canonical content can always be recreated from `supabase/migrations/` and `supabase/seed.sql`.

---

## K. Content Administration & Dashboard Status

**There is currently no `/admin` dashboard, admin authentication flow, or role-based UI in this repository.** All admin interfaces, login pages, role tables (`profiles`, `admin_roles`, `audit_logs`, `event_attendance`), and admin API endpoints were removed per project requirements.

To update website content today:
1. **Local / Seed Fallback Mode (No Supabase connected):** Edit [`src/data/ieee-srm-seed.ts`](src/data/ieee-srm-seed.ts) directly (for events, team members, projects, achievements, activities, gallery items, or site settings) and commit the changes.
2. **Connected Supabase Mode:** Insert or update records directly inside your **Supabase Dashboard Table Editor** or via SQL scripts in `supabase/` (`events`, `team_members`, `gallery`, `projects`, `activities`, `achievements`, `site_settings`). Keep `src/data/ieee-srm-seed.ts` synchronized if you want fallback mode to match production.

---

## L. Dependencies Explained

### Runtime Dependencies
| Package | Purpose | Used In |
| :--- | :--- | :--- |
| `next`, `react`, `react-dom` | Core App Router framework & React 19 UI runtime | Entire `src/app/` and `src/components/` |
| `framer-motion` | Animations, layout transitions, counters, Lightbox modals | `src/components/motion/*`, `Navbar`, sections |
| `three`, `@react-three/fiber`, `@react-three/drei` | Lazy-loaded 3D Shannon Channel Lattice | `src/components/motion/ShannonLattice3D.tsx` |
| `@supabase/supabase-js` | Database queries, atomic RPC calls, and Storage uploads | `src/lib/supabase/server.ts`, `content-service.ts`, API routes |
| `react-hook-form`, `@hookform/resolvers`, `zod` | Client form state and shared schema validation | `ContactInquiryForm.tsx`, `EventRegistrationForm.tsx`, `src/lib/validation.ts`, API routes |
| `resend` | Transactional emails for registrations and inquiries | `src/lib/email.ts` |
| `lucide-react` | Technical UI icons | Components across `src/components/` |
| `clsx`, `tailwind-merge`, `class-variance-authority` | Conditional Tailwind class merging (`cn()` helper) | `src/lib/utils.ts`, UI components |

### Development Dependencies
| Package | Purpose |
| :--- | :--- |
| `typescript`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/three` | Static type checking and type declarations |
| `tailwindcss`, `@tailwindcss/postcss`, `@tailwindcss/turbopack` | Tailwind CSS v4 styling engine |
| `@next/swc-wasm-nodejs` | Portable WebAssembly SWC fallback compiler for restricted Windows environments |
| `eslint`, `eslint-config-next` | Next.js Core Web Vitals & TypeScript ESLint checks |

### Managing Dependencies Safely
```bash
# Install a runtime package
npm install <package-name>

# Install a dev-only package
npm install -D <package-name>

# Remove an unused package
npm uninstall <package-name>

# Always verify after dependency changes:
npm run typecheck && npm run lint && npm run build
```

---

## M. Common Development Workflows

- **Add a new public page:** Create `src/app/<route>/page.tsx`, reuse `<PageBanner />` from `src/components/ui/PageBanner.tsx`, add the route to `PRIMARY_RAIL` / `FULL_DIRECTORY` in `src/components/layout/Navbar.tsx`, `Footer.tsx`, and `staticRoutes` in `src/app/sitemap.ts`.
- **Add or modify a UI/motion component:** Place reusable UI primitives in `src/components/ui/`, motion wrappers in `src/components/motion/` (using centralized variants in `src/lib/motion/variants.ts`), and page sections in `src/components/sections/`.
- **Add a new API route:** Create `src/app/api/<endpoint>/route.ts`, validate request bodies using a Zod schema in `src/lib/validation.ts`, apply `checkRateLimit()` from `src/lib/rate-limit.ts`, and use `createSupabaseServiceClient()` strictly on the server.
- **Modify the database schema:** Add a new timestamped SQL file under `supabase/migrations/` (never overwrite existing applied migrations), update `src/types/database.ts`, and update `supabase/seed.sql` + `src/data/ieee-srm-seed.ts`.
- **Update chapter content or add an event:** Update `SEED_EVENTS` (plus `SEED_TEAM_MEMBERS`, `SEED_GALLERY`, etc.) in `src/data/ieee-srm-seed.ts` and mirror the insert in `supabase/seed.sql` (or Supabase Table Editor when live). Ensure any local images placed in `public/assets/` use lowercase filenames with hyphens.
- **Change global colors or fonts:** Edit the CSS custom properties and `@theme inline` block in `src/app/globals.css`, and font imports in `src/app/layout.tsx`. Maintain strict contrast and avoid blue/cyan/purple brand accents to stay aligned with the Obsidian/Copper/Sage/Ivory palette.

---

## N. Troubleshooting

| Issue | Likely Cause | Solution |
| :--- | :--- | :--- |
| **`npm.ps1 cannot be loaded` in PowerShell** | Windows PowerShell script execution policy | Run `npm.cmd` and `npx.cmd` instead of `npm` / `npx` (e.g., `npm.cmd run dev`), or use Command Prompt / Git Bash. |
| **Next.js SWC native `.node` blocked by Application Control** | Windows Smart App Control blocks unsigned `.node` binaries | Already handled in `package.json`: keep `--webpack` on `dev`/`build` and `@next/swc-wasm-nodejs` installed. |
| **Forms return `HTTP 503` ("database is not connected")** | `SUPABASE_SERVICE_ROLE_KEY` or Supabase URL/anon key is missing in `.env.local` | Copy `.env.example` to `.env.local`, populate your Supabase keys, and restart `npm run dev`. |
| **Stale TypeScript error referencing deleted route in `.next/types`** | Cached route types from an earlier build | Delete `.next` (`rm -rf .next` or `Remove-Item -Recurse -Force .next`) and run `npm run build` then `npm run typecheck`. |
| **Port `3000` already in use** | Another dev server is running on port `3000` | Start on another port: `npx next dev --webpack -p 3100` (or `npm run start -- -p 3100`). |
| **Emails not delivered during form testing** | `RESEND_API_KEY` missing or sandbox `onboarding@resend.dev` limits | Add a valid `RESEND_API_KEY`; in sandbox mode Resend only delivers to your verified Resend account email until a custom domain is verified. |
| **3D Lattice renders flat geometric SVG instead of 3D** | WebGL disabled or hardware acceleration unavailable | Expected graceful fallback via `WebGLErrorBoundary` inside `ShannonLattice3D.tsx`; enable WebGL / GPU acceleration in browser settings. |

---

## O. Deployment Guide (Vercel + Supabase)

> **Deployment Status:** This repository is configured for Next.js + Vercel deployment, though live production deployment has not been executed from this workspace yet.

1. **Provision Supabase Production:**
   - Apply [`supabase/migrations/202612020001_initial_schema.sql`](supabase/migrations/202612020001_initial_schema.sql) and [`supabase/seed.sql`](supabase/seed.sql) on your production Supabase project.
   - Verify RLS is enabled on all tables (`event_registrations`, `applications`, and `contact_inquiries` must have zero public `SELECT` policies).
2. **Verify Domain in Resend:** Add and verify your sending domain in Resend and set `RESEND_FROM_EMAIL` accordingly.
3. **Configure Vercel Project:**
   - Import `Puneet0744/IEEE-Student-Chapter` in Vercel.
   - Framework Preset: **Next.js**; Build Command: `npm run build` (`next build --webpack`).
   - Add all 7 environment variables from `.env.example` in **Vercel → Settings → Environment Variables** (setting `NEXT_PUBLIC_SITE_URL` to your production domain).
4. **Post-Deploy Verification:**
   - Verify `/sitemap.xml`, `/robots.txt`, and Open Graph tags render with your production domain.
   - Test one live event registration and one contact inquiry end-to-end and inspect Supabase row insertion + Resend email logs.

---

## P. Collaboration Guidelines

- **Branch Naming:** Use descriptive prefixes: `feat/<topic>`, `fix/<topic>`, `docs/<topic>`, `chore/<topic>` (e.g., `feat/workshop-event-page`).
- **Feature Branch Workflow:** Branch off `main`, keep commits scoped, run `npm run typecheck && npm run lint && npm run build` locally before opening a Pull Request.
- **Commit Messages:** Use clear imperative or Conventional Commit messages (e.g., `feat: add Shannon workshop event seed`, `fix: resolve mobile grid clipping`).
- **Database Migration Coordination:** Always create new chronological migration files (`YYYYMMDDNNNN_<description>.sql`) rather than editing migrations already applied to shared/production Supabase instances; announce schema changes to teammates before merging.
- **Environment Variable Coordination:** Whenever a new `process.env.*` key is added in code, immediately add a safe placeholder entry to `.env.example` and update Section G of `README.md`.
- **Never Commit Secrets:** Verify `git status` never stages `.env.local`, `.env`, API keys, or private credentials.

---

## Q. Project Status and Future Improvements

### Currently Implemented
- Complete public multi-page Next.js 16 + TypeScript + Tailwind v4 web application (`/` + 9 public subpages + dynamic `/events/[slug]`).
- Full Framer Motion animation system, `AmbientLabCanvas`, lightboxes, and lazy-loaded React Three Fiber 3D Shannon Lattice.
- Mirrored verified chapter media (`public/assets/`) and generated editorial artwork (`public/assets/visuals/information-bottleneck.jpg`).
- Complete Supabase SQL schema, RLS policies, atomic registration RPC (`register_for_event_atomic`), and Resend email templates.
- Zero TypeScript errors, zero ESLint errors/warnings, clean production build, and responsive browser verification across desktop (`1440×900`), tablet (`768×1024`), and mobile (`390×844`).

### Known Limitations & Incomplete Configuration
- **No Live Credentials Configured Locally:** `.env.local` is not present in the repo by design; live database submissions and Resend emails return `HTTP 503` until Supabase and Resend environment variables are supplied.
- **In-Memory Rate Limiter:** `src/lib/rate-limit.ts` uses a process-local `Map`, which resets on serverless cold starts and is not shared across distributed Vercel edge/serverless instances.
- **Orphaned Backend Recruitment Route:** `POST /api/applications` and the `applications` / `recruitment_campaigns` schema remain in the repository even though `/join` and `RecruitmentForm.tsx` were removed.
- **No Automated Test Suite:** No unit, integration, or Playwright E2E test suite is configured in `package.json`.

### Potential Future Improvements
- Replace `src/lib/rate-limit.ts` with a distributed store (e.g., Upstash Redis) for multi-instance production rate limiting.
- Either remove `src/app/api/applications/route.ts` and recruitment tables if permanent public-only scope is desired, or reconnect a dedicated recruitment flow if needed later.
- Add Playwright / Vitest tests for API validation, `.ICS` generation, and responsive visual regressions.
- Add real ceremony and event photography under `public/assets/` and in the `gallery` table following upcoming IEEE ITS SRM IST events.
