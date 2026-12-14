# Portfolio — Next.js 15 + React 19 + TypeScript

A production-ready developer portfolio in an **editorial monochrome** style —
huge bold display type, numbered section indices, ink/cream palette, sharp
flat geometry — with a full **admin dashboard** for managing every piece of
content without touching code: personal info, projects, blog posts,
services, skills, experience, testimonials, certifications, and more.

## 1. First-time setup

### a) Get a free Postgres database

Pick one — all have generous free tiers and give you a connection string in
under a minute:
- [Neon](https://neon.tech) (simplest to start with)
- [Vercel Postgres](https://vercel.com/docs/storage/vercel-postgres)
- [Supabase](https://supabase.com)

### b) Configure environment variables

```bash
cp .env.local.example .env.local
```

Open `.env.local` and fill in at minimum:

```env
DATABASE_URL="postgresql://...your connection string..."
AUTH_SECRET="run: npx auth secret"
ADMIN_EMAIL="you@example.com"
ADMIN_PASSWORD="choose-a-strong-password"
```

`BLOB_READ_WRITE_TOKEN`, `RESEND_API_KEY`, and `CONTACT_FROM_EMAIL` can stay
blank for now — see sections 3 and 4 below.

### c) Install, push the schema, and seed starter content

```bash
npm install
npm run db:push    # creates all tables in your database
npm run db:seed     # fills them with sample content + creates your admin login
npm run dev
```

Open http://localhost:3000 for the site, and
http://localhost:3000/admin/login to sign in with the `ADMIN_EMAIL` /
`ADMIN_PASSWORD` you set above.

## 2. Managing content — the admin dashboard

Everything on the site is editable from `/admin`, organized into:

| Section | What it controls |
|---|---|
| **Settings** | Name, bio, photo, SEO meta, theme colors — the one-off stuff |
| **Projects** | Project cards + case study pages, with image upload |
| **Blog posts** | MDX/Markdown posts, with image upload |
| **Services, Skills, Experience** | The respective homepage sections |
| **Testimonials, Certifications** | With photo/logo upload |
| **Navigation links, Social links, Stats, Fun facts, Timeline** | Small ordered lists — add, edit, reorder, or remove items freely, then save |

Changes take effect immediately — there's no separate "publish" step.
Deleting an item asks for confirmation first, and deleting a project, blog
post, testimonial, or certification also cleans up its uploaded image.

**No in-app password change yet.** To change the admin password, update
`ADMIN_PASSWORD` in `.env.local` and re-run `npm run db:seed` — but note the
seed script only *creates* an admin if none exists, so you'd need to delete
the existing row from `admin_users` first (via `npm run db:studio`, a GUI
for browsing/editing the database directly).

## 3. Image uploads

Uploads go through `/api/admin/upload`, which:
- Uses **Vercel Blob** if `BLOB_READ_WRITE_TOKEN` is set — works correctly
  in production on Vercel's read-only filesystem. Get a token by adding a
  Blob store to your Vercel project ([docs](https://vercel.com/docs/storage/vercel-blob)).
- Otherwise falls back to writing into `public/uploads/` — convenient for
  local development, but **this does not work once deployed to Vercel**
  (the production filesystem is read-only at runtime). Connect Blob before
  deploying.

## 4. Contact form email (optional)

The contact form posts to `/api/contact`, which sends email via
[Resend](https://resend.com):

1. Create a free Resend account.
2. Verify a sending domain (or use their `onboarding@resend.dev` sandbox
   address while testing).
3. Add to `.env.local`:
   ```env
   RESEND_API_KEY=re_xxxxxxxxxxxx
   CONTACT_FROM_EMAIL="Portfolio <onboarding@resend.dev>"
   ```

Without a key, the form still validates client-side but the send step
returns a friendly error instead of crashing.

## 5. Deploy to Vercel

```bash
npm i -g vercel
vercel
```

Or import the repo in the Vercel dashboard. Set every variable from
`.env.local` as a Vercel environment variable (same names/values), plus:
- Connect a **Vercel Blob** store (section 3) — required for image uploads
  to work in production.
- Update `metaUrl` in the admin Settings screen to your real production
  domain once deployed — it feeds the sitemap, RSS feed, and OpenGraph tags.

## 6. Project structure

```
content/blog/*.mdx              Legacy seed content (seed script reads these
                                 once, then blog content lives in the DB)
public/
  images/                       Placeholder art (replace via the admin)
  uploads/                      Local-dev image upload fallback (gitignored)
scripts/
  seed.ts                       Seeds the DB + creates the first admin login
  gen-placeholders.mjs          Regenerates placeholder art
src/
  app/
    page.tsx                    Homepage — fetches from DB, passes props down
    layout.tsx                  Fonts, SEO metadata (DB-sourced), providers
    admin/                      The whole admin dashboard
      layout.tsx                 Sidebar shell (session-gated)
      page.tsx                   Dashboard home — live content counts
      login/                     Login page + server action
      settings/                  Personal info / SEO / theme (singleton)
      projects/ blog/ services/
      skills/ experience/
      testimonials/ certifications/   Full CRUD: list, new, [id], actions.ts
      nav/ social/ stats/
      fun-facts/ timeline/       Simple ordered-list editors (bulk save)
    api/
      admin/upload/              Protected image upload endpoint
      auth/[...nextauth]/        NextAuth route handlers
      contact/                    Contact form → Resend
    projects/[slug]/ blog/[slug]/ Public detail pages (DB-backed)
    sitemap.ts robots.ts rss.xml/ SEO, all DB-backed
  auth.ts                       Full NextAuth config (Node runtime only)
  auth.config.ts                Edge-safe subset — used by middleware.ts
  middleware.ts                 Protects every /admin/* route
  db/
    schema.ts                   Drizzle schema — 14 tables, one per content type
    index.ts                    DB client
  components/
    ui/                         Base primitives (button, card, dialog, tabs…)
    layout/                     navbar, footer (prop-driven, no static import)
    shared/                     theme-toggle, command-palette, cursor, etc.
    sections/                   hero, about, services, skills, experience…
                                 (all accept data as props — no component
                                 ever imports content directly)
    admin/                      Admin-only UI: forms, image-upload,
                                 list-editor, sidebar, delete-button, etc.
  lib/
    portfolio-data.ts           Server-only DB queries for the public site
    admin-validations.ts        Zod schemas for every admin form
    admin-list-save.ts          Shared "replace the whole list" helper
    upload.ts                   Vercel Blob / local-disk upload abstraction
    utils.ts icon-map.tsx validations.ts
  types/portfolio.ts            Shared TypeScript contracts
drizzle.config.ts
next.config.ts
```

## 7. Notable implementation details

- **Drizzle ORM, not Prisma.** Prisma's query engine needs a binary
  download that can fail in restricted network environments (and adds
  cold-start overhead on serverless). Drizzle is pure TypeScript, talks to
  Postgres directly over the wire, and is a better fit for Vercel.
- **Auth config is deliberately split** into `auth.config.ts` (no database
  import, Edge-Runtime safe) and `auth.ts` (the full config with the
  database-backed Credentials provider, Node-runtime only). Next.js
  middleware runs on the Edge Runtime by default, which can't run the
  `postgres` driver — `middleware.ts` only ever imports the edge-safe half.
- **"primary" and "foreground" are intentionally the same color** in both
  light and dark mode (see the comment in `globals.css`) — this is a
  monochrome design where buttons/badges invert correctly between modes
  without needing a separate configurable accent for that role.
- **Self-hosted fonts** via `@fontsource-variable/*` rather than
  `next/font/google`, so builds don't depend on reaching Google's font CDN.
- **Blog content is Markdown/MDX stored in the database**, rendered with
  `next-mdx-remote/rsc` — the admin's blog editor is a plain textarea; no
  separate MDX file management.

## 8. Scripts

```bash
npm run dev        # local dev server
npm run build       # production build
npm run start        # serve the production build locally
npm run lint          # ESLint
npm run db:push        # sync src/db/schema.ts to your database
npm run db:seed         # seed sample content + create the first admin login
npm run db:studio        # visual database browser/editor (Drizzle Studio)
```
