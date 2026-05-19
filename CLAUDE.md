# Project Overview

SEO marketing site for a local service business. Static site — every page pre-rendered to HTML at build time for maximum indexability.

**Before starting:** read `SETUP.md` to understand what to customise for each new project.

---

# Voice — read before writing any content

When writing **any blog post, service page, or customer-facing copy**, read the files in `./references/`:

| File | What it is |
|------|-----------|
| `references/voice.md` | Owner's writing style, sentence rhythm, vocabulary, formatting, anti-patterns |
| `references/humour.md` | How the owner handles humour (style, frequency, anti-patterns) |
| `references/stats.md` | Canonical real numbers — pricing, response times, jobs, reviews |
| `references/stories.md` | Recurring anecdotes — use these, never invent new ones |
| `references/opinions.md` | Strong industry opinions, each backed by a number |

**Content rules (always apply):**

- Never use: "unlock", "leverage", "seamless", "world-class", "in today's fast-paced world", exclamation marks, emojis
- Start with the answer; add context after
- Use real numbers from `stats.md`, never round or invent
- One story per post max (from `stories.md`)
- One strong opinion per post max (from `opinions.md`, backed by a number)
- Tell people when NOT to hire us — biggest voice tell

Before shipping any writing, re-read `references/voice.md` → "Tells that it's AI-written" and delete anything that matches.

---

# On-page SEO — every blog post

Read `on-page-seo.md` at the root. Every item applicable to the page type must be satisfied.

Key requirements for blog posts:
- FAQ section with FAQPage schema (JSON-LD)
- Breadcrumbs + BreadcrumbList schema
- Author byline + Person schema
- Table of contents with anchor links
- 3–5 internal links, 2–3 external links to authoritative sources
- Open Graph + Twitter Card meta
- Length within 20% of SERP top-3 for the target keyword

---

# Technical SEO — site-wide

- `app/sitemap.ts` — auto-generated sitemap covering all routes
- `app/robots.ts` — allows all crawlers, points to sitemap
- Canonical URLs on every page (via `metadata.alternates.canonical`)
- Open Graph images (1200×630) in `/public/og/`
- Image width/height attributes for CLS
- Semantic HTML5 (`<header>`, `<nav>`, `<main>`, `<article>`, `<footer>`)
- Static pre-rendering — `output: 'export'`
- Mobile viewport — set in `app/layout.tsx`

---

# Design

Premium, modern, elegant. Subtle animations, proper spacing, clear visual hierarchy.
- No emoji icons
- No generic gradients
- One accent colour (default: indigo — change in `tailwind.config.ts`)
- Body font minimum 16px

---

# Development Rules

**Rule 1: Always read first** — before any action, read `CLAUDE.md` and `project_specs.md`.

**Rule 2: Define before you build** — no code before spec approval.

**Rule 3: Look before you create** — check existing files before creating new ones.

**Rule 4: Test before you respond** — run `npm run build` before saying "done".

**Core Rule** — do exactly what is asked. Nothing more, nothing less.

---

# Tech Stack

- **Language:** TypeScript
- **Framework:** Next.js 15 (App Router)
- **Rendering:** Static Site Generation via `output: 'export'`. `out/` is the deployable.
- **Styling:** Tailwind CSS
- **Content:** Flat TypeScript files in `/content/*.ts`. No database.
- **Deployment:** Vercel

**SSG constraints — do NOT break these:**
- No `cookies()`, `headers()`, or `searchParams` in server components
- No `fetch(..., { cache: 'no-store' })` or `export const dynamic = 'force-dynamic'`
- No runtime API routes
- Dynamic routes (`[slug]`) must implement `generateStaticParams`
- All data fetched at **build time**, not request time

---

# Running the Project

1. `npm install`
2. Copy `.env.example` to `.env.local` and fill in your `PEXEL_API` key
3. `npm run dev` — opens on `http://localhost:3000`
4. To ship: `npm run build` → the `out/` directory is the deployable site

---

# File Structure

```
app/
  layout.tsx             shared — fonts, header, footer, sitewide schema
  page.tsx               homepage
  globals.css
  sitemap.ts             auto-generated sitemap
  robots.ts              robots.txt
  blog/
    page.tsx             blog index
    [slug]/page.tsx      blog detail — copy from reference template (app/v5/page.tsx)
  services/
    page.tsx             services index
    [slug]/page.tsx      service/landing page — copy from reference template (app/v4/page.tsx)
  v4/page.tsx            REFERENCE — service/landing page template (do not modify)
  v5/page.tsx            REFERENCE — blog post template (do not modify)
components/
  site/                  Header, Footer, Logo
  home/                  Hero, FeatureGrid, HowItWorks, Testimonials, ServiceAreas, FinalCta
  blog/                  BlogBody, Breadcrumbs, TableOfContents, AuthorCard, BackToTop
  seo/                   LocalBusinessJsonLd, BlogJsonLd, OrganizationJsonLd
content/
  blog-[slug].ts         one file per blog post
  landing-[slug].ts      one file per service/landing page
  blog-voiced.ts         REFERENCE — blog content shape (do not modify)
  landing-baldwin-park.ts REFERENCE — landing content shape (do not modify)
lib/
  business.ts            SINGLE SOURCE OF TRUTH for business data
  seo.ts                 canonical, og, schema helpers
  markdown.ts            minimal md renderer
references/
  voice.md               owner's writing style (fill before generating content)
  humour.md              tone and humour rules
  stats.md               real numbers — pricing, reviews, response times
  stories.md             recurring anecdotes
  opinions.md            strong industry opinions
  used-keywords.md       keyword tracker (prevents cannibalisation)
scripts/
  fetch-pexels.mjs       downloads Pexels images at build time
.claude/skills/
  blog/SKILL.md          /blog skill — generates full blog post end-to-end
  service/SKILL.md       /service skill — generates local landing page end-to-end
on-page-seo.md           80+ item SEO checklist (read before every page)
SETUP.md                 how to adapt this template for a new project
```

**Organisation rules:**
- One component per file
- Don't create new top-level folders without asking
- Shared components live in `/components/`
- `app/v4/` and `app/v5/` are reference templates — copy from them, never modify them

---

# Content Generation Skills

Use these Claude Code skills to generate pages:

- `/blog` — picks an unused keyword from `keywords.csv`, researches SERP, fetches images, writes post, creates route, updates index
- `/service` — picks an unused keyword from `Service-keywords.csv`, builds local page with NAP, fetches images, creates route, updates index

---

# Testing

Before marking any task done:
- `npm run build` completes with no errors
- Every route shows `○ (Static)` in the build log
- **View-source check:** the HTML contains actual rendered content (not just JS)
- JSON-LD schema is present in the `<head>` for every page
- **Voice check:** re-read `references/voice.md` → "Tells that it's AI-written" and delete anything that matches

Never say "done" if the build is failing, there are console errors, the voice reads as AI, or schema is missing.

---

# Scope

Only build what's requested. If anything is unclear, ask before starting.
