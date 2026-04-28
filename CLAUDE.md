# EchoRoots — Claude Code Context

Hyperlocal Audio Tours + AI Concierge platform. GPS-triggered cultural audio stories for hotel guests in Meghalaya, India.

## Repo Structure

Monorepo — pnpm workspaces.

```
EchoRoots/
├── apps/
│   ├── guest/          # React PWA — hotel guest app
│   └── admin/          # React app — hotel staff panel
├── api/                # Vercel serverless API routes (Node.js)
│   ├── stories/
│   ├── sessions/
│   ├── payments/
│   └── ai/
├── supabase/
│   ├── migrations/     # SQL schema migrations
│   └── seed/           # Dev seed data (Meghalaya test stories)
├── packages/
│   └── shared/         # TypeScript types, constants, utils
└── docs/
    ├── PRODUCT.md
    ├── MVP.md
    ├── ARCHITECTURE.md
    ├── PROGRESS.md
    └── ROADMAP.md
```

## Key Docs

| File | Purpose |
|------|---------|
| docs/PRODUCT.md | Full product spec — all features, data model, business model |
| docs/MVP.md | Scoped MVP for hotel demo — what's in, what's out, success criteria |
| docs/ARCHITECTURE.md | Tech stack decisions, DB schema, API contracts |
| docs/PROGRESS.md | Live milestone tracker — update this as tasks complete |
| docs/ROADMAP.md | Phase 1 → Phase 2 → SaaS timeline |

## Commands

```bash
# Install from repo root
pnpm install

# Run all apps in dev mode
pnpm dev

# Run individual apps
pnpm --filter guest dev      # Guest PWA on :5173
pnpm --filter admin dev      # Admin panel on :5174

# Build all
pnpm build

# Supabase (DB)
supabase start               # Start local Supabase
supabase db reset            # Reset + re-seed local DB
supabase db push             # Push migrations to remote
supabase gen types typescript --local > packages/shared/src/database.types.ts

# Type check
pnpm typecheck

# Lint
pnpm lint
```

## Environment Variables

Each app has `.env.local`. Never commit `.env.local` files.

```bash
# apps/guest/.env.local and apps/admin/.env.local
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=

# api/.env.local (server-side only — never expose to client)
SUPABASE_SERVICE_ROLE_KEY=
ANTHROPIC_API_KEY=
ELEVENLABS_API_KEY=
OPENWEATHER_API_KEY=
```

See `.env.example` in each directory for full list.

## Architecture in One Line

```
React PWA / Admin (Vercel) → API Routes (Vercel serverless) → Supabase (Postgres + PostGIS + Auth + Storage)
```

## Core Rules for This Codebase

- TypeScript strict mode everywhere — no `any`, no type assertions unless absolutely necessary
- All GPS radius checks happen server-side in API routes, never trust client-reported location for access control
- Audio files live in Supabase Storage — always serve via signed URLs, never public URLs
- Admin routes: require Supabase Auth session + `role = admin` in `user_metadata`
- AI-generated stories: always created with `status = 'pending_review'` — never auto-publish
- Never call Claude API or ElevenLabs from client — always go through `/api/ai/*` routes
- Claude API key: use `claude-haiku-4-5` for story generation (cost control), `claude-sonnet-4-6` only for Phase 2 concierge
- All DB queries use Supabase client with Row Level Security — no raw SQL from client
- GPS coordinates stored as PostGIS `GEOGRAPHY(POINT, 4326)` — use `ST_DWithin` for radius queries

## Data Flow: GPS Story Trigger

```
Guest enters radius
→ Client checks: distance to story pin (Haversine, client-side)
→ If within radius AND not already played → show trigger banner
→ Guest confirms (or 3s auto) → fetch signed audio URL from /api/stories/:id/audio
→ Server validates: story published, session active → returns signed URL (15 min TTL)
→ Howler.js plays audio
→ Client POSTs play event to /api/plays (started_at, trigger_type: 'gps' | 'manual')
→ Client POSTs completion event when audio ends or user skips
```

## Data Flow: AI Story Generation

```
Admin pins location → selects "Generate AI story"
→ POST /api/ai/generate-story { coordinates, location_name, category }
→ Server: reverse-geocode coordinates (Nominatim, free)
→ Server: fetch context from whitelisted sources (Wikipedia API, hotel KB)
→ Server: Claude Haiku prompt → 90-second narrative script + source citations
→ Server: save story with status='pending_review', content_type='ai_generated'
→ Admin reviews script in review queue → edits if needed
→ Admin approves → POST /api/ai/synthesize-audio { story_id }
→ Server: ElevenLabs TTS → MP3 → upload to Supabase Storage
→ Story status → 'published'
```

## Supabase RLS Summary

| Table | Guest can read | Admin can write |
|-------|---------------|-----------------|
| stories | published only | all |
| narrators | public profiles | all |
| story_plays | own session | all |
| payments | own session | all |
| story_ratings | own session | all |
| guest_sessions | own | all |

## Dev Split (2 devs)

- **Dev A**: Guest PWA — `apps/guest/` (GPS trigger, map, audio player, offline)
- **Dev B**: Admin Panel + API — `apps/admin/` + `api/` + `supabase/migrations/`

Shared types in `packages/shared/` — coordinate before changing.
