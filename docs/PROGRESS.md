# EchoRoots — Progress Tracker

**Goal**: Working demo for Meghalaya hotel to sign contract
**Status**: M1 complete (pending 5 manual Supabase/Vercel setup steps)
**Last updated**: 2026-04-28

---

## Session Handoff — Read This First

> Update this block at the end of every session so the next one starts oriented.

### Where we are (2026-04-28)

**M1 Foundation is fully scaffolded.** `pnpm typecheck` passes clean. Both dev servers start (`pnpm dev`).

| Area | What was built |
|------|----------------|
| Monorepo | pnpm workspaces, root tsconfig/eslint/prettier, .gitignore, vercel.json |
| Guest PWA | `apps/guest/` — React + Vite + Tailwind + shadcn + vite-plugin-pwa scaffold |
| Admin Panel | `apps/admin/` — React + Vite + Tailwind + shadcn scaffold (port 5174) |
| API routes | `api/sessions/`, `api/stories/nearby`, `api/stories/[id]/audio`, `api/plays/` (POST + PATCH) |
| DB migrations | `supabase/migrations/001–009` — 7 tables, RLS, RPC functions |
| Seed data | `supabase/seed/` — demo hotel + 4 Meghalaya GPS-pinned stories |
| Shared package | `packages/shared/` — database.types.ts (placeholder), domain types, constants, utils |

### Before M2 can connect to a real database — 5 manual steps

- [ ] Create Supabase project at supabase.com (free tier)
- [ ] Install Supabase CLI: `brew install supabase/tap/supabase`
- [ ] Push migrations: `supabase link --project-ref <ref>` → `supabase db push`
- [ ] Regenerate types: `supabase gen types typescript --linked > packages/shared/src/database.types.ts`
- [ ] Create admin user: Supabase dashboard → Authentication → Users → Invite → edit → add `{"role":"admin"}` to `user_metadata`

Once done: copy `.env.example` → `.env.local` in each package, fill in keys, run `pnpm dev`.

### What's next

**M2 — Admin Panel CMS** (`apps/admin/` + new `api/admin/` routes)
Start with: Auth page → protected route wrapper → sidebar layout → story list table → story create form (Leaflet pin + audio upload).

### Gotchas that aren't obvious from the code

1. **`database.types.ts` is a placeholder** — regenerate with `supabase gen types` after DB is live. Format matters — must match Supabase CLI output exactly or the client types silently break.
2. **`exactOptionalPropertyTypes` is intentionally absent** from `tsconfig.json` — Supabase JS v2 is incompatible with it. Do not add it back.
3. **shadcn components are not installed yet** — only `components.json` config exists. Add as needed: `pnpm dlx shadcn-ui@latest add <component>` from inside the app directory.
4. **API routes not yet scaffolded:** `api/ai/`, `api/admin/`, `api/ratings/`, `api/weather/`, `api/payments/` — these are M2–M6 work.
5. **pnpm is npm-managed on this machine** — corepack was disabled, pnpm installed via `npm install -g pnpm`. If pnpm breaks, re-run `corepack disable pnpm`.

---

## Milestone Overview

| Milestone | Description | Status |
|-----------|-------------|--------|
| M1: Foundation | Monorepo, DB, auth, shared types | ✅ Code done · ⏳ 5 manual steps remaining |
| M2: Admin CMS | Upload stories, GPS pins, publish | Not started |
| M3: Guest PWA Core | Map, GPS trigger, audio player | Not started |
| M4: AI Pipeline | Story generation, TTS, review queue | Not started |
| M5: Demo Polish | Seed content, UI polish, bug fixes | Not started |
| **DEMO DAY** | Hotel walkthrough | TBD |
| M6: Payment + Launch | Razorpay, offline mode, production | Post-demo |

---

## M1 — Foundation

Everything needed before either app can render a useful screen.

### Repo Setup
- [x] Init pnpm monorepo with workspace config
- [x] Create `apps/guest`, `apps/admin`, `api/`, `packages/shared`, `supabase/` directories
- [x] Configure root `package.json` with dev/build/typecheck/lint scripts
- [x] Set up TypeScript strict config shared across all packages
- [x] Set up Tailwind CSS + shadcn/ui in both apps
- [x] Set up ESLint + Prettier
- [x] Create `.env.example` files for all packages
- [x] Add `.gitignore` (node_modules, .env.local, .vercel, dist)
- [ ] Configure Vercel project (connect GitHub repo, set env vars) ⚠️ **MANUAL** — do in Vercel dashboard

### Supabase Setup
- [ ] Create Supabase project (free tier) ⚠️ **MANUAL** — do at supabase.com
- [ ] Install Supabase CLI locally ⚠️ **MANUAL** — `brew install supabase/tap/supabase`
- [x] Write migration: `001_hotels.sql`
- [x] Write migration: `002_narrators.sql`
- [x] Write migration: `003_stories.sql` (with PostGIS index)
- [x] Write migration: `004_guest_sessions.sql`
- [x] Write migration: `005_story_plays.sql`
- [x] Write migration: `006_payments.sql`
- [x] Write migration: `007_story_ratings.sql`
- [x] Write migration: `008_rls_policies.sql` (Row Level Security)
- [x] Write migration: `009_rpc_functions.sql` (nearby stories, play counters)
- [ ] Run migrations on Supabase cloud ⚠️ **MANUAL** — `supabase db push` after project created
- [ ] Generate TypeScript types: `supabase gen types typescript` ⚠️ **MANUAL** — run after migrations pushed
- [x] Create seed file with one hotel record (Meghalaya hotel)
- [x] Create seed file with 3–4 test story records

### Auth Setup
- [ ] Configure Supabase Auth (email + password for admin) ⚠️ **MANUAL** — already default in Supabase dashboard
- [ ] Create admin user in Supabase Auth dashboard ⚠️ **MANUAL** — Authentication > Users > Invite user
- [ ] Add `role: admin` to admin user's `user_metadata` ⚠️ **MANUAL** — Edit user in dashboard, add `{"role":"admin"}`
- [ ] Test admin login via Supabase dashboard ⚠️ **MANUAL**

### Shared Package
- [x] Export generated `database.types.ts` (placeholder — regenerate after `supabase gen types`)
- [x] Write domain types (`Story`, `Narrator`, `GuestSession`, `Payment`)
- [x] Write constants (`CATEGORIES`, `LANGUAGES`, `STORY_STATUS`, `CONTENT_TYPE`)
- [x] Write utils: Haversine distance, duration formatter, coordinate validator

---

## M2 — Admin Panel (CMS)

Build the admin panel first — it produces the content the guest app needs.

### Auth
- [ ] Admin login page (email + password via Supabase Auth)
- [ ] Auth context + protected route wrapper
- [ ] Logout

### Layout
- [ ] Sidebar navigation (Stories, Narrators, Analytics, Settings)
- [ ] Top bar with hotel name + user info
- [ ] Responsive layout

### Story CMS
- [ ] Story list page (table: title, category, status, plays, created)
- [ ] Story create page:
  - [ ] Leaflet map with click-to-drop-pin
  - [ ] Trigger radius circle preview on map (adjustable slider)
  - [ ] MP3 file upload to Supabase Storage
  - [ ] Metadata form (title, description, category, language, cultural note)
  - [ ] Narrator selector (dropdown from narrators table)
  - [ ] Save as draft / publish button
- [ ] Story edit page (same form, pre-filled)
- [ ] Story preview: play audio as a guest would
- [ ] Publish / unpublish toggle
- [ ] Duplicate story pin (clone form pre-filled, new coordinates)
- [ ] Delete story (soft delete → archived)
- [ ] Daily highlight toggle (only one per hotel)
- [ ] Content lifecycle status display (Draft → Pending Review → Published → Archived)

### Narrator Management
- [ ] Narrator list page
- [ ] Narrator create/edit form (name, village, language, dialect, photo upload, bio)
- [ ] Consent record fields (date, type, signed by)
- [ ] Royalty type selector

### Multi-language per Story
- [ ] Language tab switcher on story edit page
- [ ] Upload separate audio per language version
- [ ] Show available languages badge

---

## M3 — Guest PWA Core

The guest experience — this is what the hotel sees.

### PWA Setup
- [ ] Configure vite-plugin-pwa (manifest, service worker, offline)
- [ ] App manifest (name, icons, theme colour, standalone mode)
- [ ] Install prompt handling

### Onboarding Flow
- [ ] QR code URL handler (`/?hotel=slug`)
- [ ] Language selection screen (English, Hindi, Bengali, Korean)
- [ ] GPS permission request screen (friendly explanation)
- [ ] Offline download screen (progress bar per file, retry on failure)
- [ ] Skip offline download option

### Home Screen
- [ ] Nearby stories feed (sorted by GPS distance)
- [ ] Distance label on each card ("200m away")
- [ ] Source badge on each card ("Elder recording" / "AI-researched")
- [ ] Category filter bar (chips)
- [ ] Daily highlight card pinned at top
- [ ] Weather tile (OpenWeatherMap via `/api/weather`)
- [ ] Day counter ("Day 2 of 3")
- [ ] Free vs paid state: show "2 of 2 free stories used" banner
- [ ] Paywall screen (₹199 — UI only for MVP demo, Razorpay in M6)

### Map Screen
- [ ] Leaflet map centred on hotel GPS
- [ ] Story pins with colour state (green/amber/grey by distance)
- [ ] Blue dot for guest location
- [ ] GPS auto-trigger logic:
  - [ ] Haversine distance check on position update
  - [ ] Trigger cooldown (30 min per story)
  - [ ] Session play memory (no re-trigger)
  - [ ] Multi-trigger prevention (one trigger per 10s)
  - [ ] Low GPS accuracy fallback → show manual play prompt
- [ ] 3-second countdown banner on trigger (cancel button)
- [ ] Manual tap-to-play (tap pin → open story card)
- [ ] Offline tile caching via Workbox (Meghalaya bounding box)

### Story Player
- [ ] Full-screen player component
- [ ] Howler.js integration (play, pause, seek, scrub)
- [ ] 15-second rewind button
- [ ] Audio speed control (0.75x, 1x, 1.25x, 1.5x)
- [ ] Narrator profile card (name, village, photo)
- [ ] Source + review badge
- [ ] Cultural respect note
- [ ] Progress bar
- [ ] Play event: POST to `/api/plays` on start
- [ ] Completion event: PATCH `/api/plays/:id` on end / skip
- [ ] Next story suggestion (nearest unheard)
- [ ] Story transcript toggle (read-along text)

### My Journey
- [ ] Stories heard list (narrator, time, duration)
- [ ] Discovery counter (X heard, Y remaining)

### Settings
- [ ] Language switch (re-renders app in new language)
- [ ] Auto-play GPS trigger toggle (on/off)
- [ ] Auto-play countdown setting
- [ ] Offline status (files downloaded, re-download button)
- [ ] Hotel services panel (taxi, reception, emergency numbers from hotel settings JSON)

---

## M4 — AI Story Pipeline

The admin creates AI-generated stories for locations without elder narrators.

### Reverse Geocoding
- [ ] `/api/ai/generate-story` route setup
- [ ] Nominatim reverse geocode call (place name from coordinates)
- [ ] Error handling (Nominatim rate limit: 1 req/sec)

### Research + Script Generation
- [ ] Wikipedia API: fetch extract for place name
- [ ] Prompt engineering: Claude Haiku system prompt
  - [ ] Forbid anything not in source material
  - [ ] Format: 90-second narrative (~220 words), first-person elder voice
  - [ ] Include source citations per paragraph
- [ ] Parse Claude response: extract script + citations
- [ ] Save story with `status: pending_review`, `content_type: ai_generated`

### TTS Voice Synthesis
- [ ] `/api/ai/synthesize` route
- [ ] ElevenLabs API call (voice ID from admin selection)
- [ ] Upload MP3 response to Supabase Storage
- [ ] Update story record with `audio_url`

### Admin Review Queue
- [ ] Review queue page (pending_review stories only)
- [ ] Inline script editor with source citations panel
- [ ] Approve button → status: published
- [ ] Edit + re-approve flow
- [ ] Reject button → capture rejection reason → status: draft
- [ ] Reviewer name + timestamp written on approve

### Voice Personas
- [ ] List of ElevenLabs voice IDs mapped to persona names in constants
- [ ] Voice selector in admin story create form
- [ ] Regenerate script button (re-calls Claude with same inputs)

---

## M5 — Demo Polish

Seed real content, fix rough edges, rehearse the demo.

### Content Seeding (requires real data)
- [ ] Record or obtain 2+ elder audio recordings (MP3)
- [ ] Pin 5–8 locations at real Meghalaya GPS coordinates
- [ ] Upload 2+ elder stories via admin panel
- [ ] Generate 2+ AI stories via admin pipeline
- [ ] Review and approve all AI stories
- [ ] Set one story as daily highlight

### UI Polish
- [ ] Loading skeletons on all async data
- [ ] Error states (network down, GPS unavailable, audio load fail)
- [ ] Empty states (no stories near you, no stories downloaded)
- [ ] Offline indicator banner when device loses connectivity
- [ ] Mobile viewport tested (iOS Safari, Chrome Android)
- [ ] PWA install prompt (shows after 2nd visit)
- [ ] Smooth transitions between screens

### Analytics Wiring (PostHog)
- [ ] PostHog SDK installed in guest app
- [ ] Events: `story_triggered`, `story_played`, `story_completed`, `story_rated`, `paywall_shown`, `download_started`, `download_completed`
- [ ] Admin analytics page: plays chart, completion rate table, active guests count

### Pre-demo Checklist
- [ ] Tested on a real phone walking near the GPS-pinned locations (or with mock GPS)
- [ ] Offline mode tested: airplane mode → stories still play
- [ ] Admin panel demo script rehearsed (upload a story in <5 min)
- [ ] All error cases produce friendly messages (no raw errors shown)
- [ ] Sentry connected and catching errors

---

## M6 — Payment + Launch (Post-Demo)

Only after hotel signs.

- [ ] Razorpay account setup
- [ ] `/api/payments/order` route (create order)
- [ ] `/api/payments/verify` route (verify signature, upgrade session)
- [ ] Payment UI in guest app (₹199 access pass)
- [ ] Session upgrade flow (free → paid)
- [ ] Full offline mode testing in Meghalaya field conditions
- [ ] Production environment setup (separate Supabase project for prod)
- [ ] Domain + SSL
- [ ] Hotel QR codes printed
- [ ] Staff training on admin panel
- [ ] Monitoring alerts (Sentry error rate, Supabase DB usage)

---

## Discovered Issues

_Add bugs and blockers here as they're found._

| # | Description | Status | Owner |
|---|-------------|--------|-------|
| — | — | — | — |

---

## Decision Log

_Decisions made during build that future-you needs to know._

| Date | Decision | Reason |
|------|----------|--------|
| 2026-04-27 | Leaflet over Mapbox | Mapbox free tier requires credit card, Leaflet+OSM fully free |
| 2026-04-27 | Vercel API routes over Railway | No separate server to manage, free tier, same deploy as frontend |
| 2026-04-27 | Supabase for DB+Auth+Storage | Bundles all three in free tier, avoids separate Postgres + S3 setup |
| 2026-04-27 | Claude Haiku for story generation | ~₹0.08/story vs ₹0.60+ for Sonnet, sufficient quality |
| 2026-04-27 | Payments UI-only for demo | Not worth the Razorpay integration complexity before hotel signs |
| 2026-04-27 | Synchronous AI generation for MVP | Async job queue (BullMQ) adds complexity — Vercel 60s timeout is enough for demo |
| 2026-04-28 | Dropped `exactOptionalPropertyTypes: true` from tsconfig | Supabase JS v2 type system is incompatible with this flag — Schema resolves to `never` |
| 2026-04-28 | Placeholder `database.types.ts` matches Supabase CLI output format | Will be replaced by `supabase gen types typescript` after project created — format must match exactly for client types to work |
