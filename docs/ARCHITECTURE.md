# EchoRoots — Architecture

## Guiding Principle

Free to deploy, simple to operate, easy to hand off. No paid infrastructure until the hotel signs. Every choice optimises for: zero monthly cost during MVP, two-person team, offline-first mobile experience.

---

## Tech Stack

### Frontend

| Layer | Choice | Why |
|-------|--------|-----|
| Framework | React 18 + Vite | Fast builds, great PWA support |
| Styling | Tailwind CSS + shadcn/ui | Fast, consistent, accessible components |
| State | Zustand | Lightweight, no boilerplate, easy to learn |
| Routing | React Router v6 | Standard, stable |
| Maps | Leaflet.js + OpenStreetMap | 100% free, no API key, offline tile caching |
| Audio | Howler.js | Handles GPS-sync, background audio, multiple formats |
| Offline / PWA | vite-plugin-pwa + Workbox | Service worker, offline caching, install prompt |
| HTTP client | Supabase JS client + native fetch | Supabase client for DB/auth, fetch for Vercel API routes |
| Charts (admin) | Recharts | Lightweight, React-native, sufficient for analytics dashboard |

### Backend

| Layer | Choice | Why |
|-------|--------|-----|
| API layer | Vercel serverless functions (Node.js) | No separate server, free tier, auto-deploys from GitHub |
| Runtime | Node.js 20 | LTS, matches Vercel runtime |
| Validation | Zod | TypeScript-first schema validation |
| Database | Supabase (PostgreSQL 15 + PostGIS) | Free tier, geospatial built-in |
| Auth | Supabase Auth | JWT, RLS, zero config |
| File storage | Supabase Storage | Free 1GB, signed URLs, CDN via Supabase edge |
| Job queue | None in MVP | AI generation is synchronous for demo; BullMQ added at scale |

### External Services

| Service | Use | Cost | Free Tier |
|---------|-----|------|-----------|
| Supabase | DB + Auth + Storage | $0 | 500MB DB, 1GB storage, 50K MAU |
| Vercel | Hosting + serverless | $0 | Unlimited personal projects |
| Claude API (Haiku) | Story script generation | Pay per use | ~₹0.08 per story |
| ElevenLabs | TTS voice synthesis | Pay per use | 10K chars/month |
| OpenWeatherMap | Weather tile | $0 | 1M calls/month |
| PostHog | Analytics | $0 | 1M events/month |
| Sentry | Error monitoring | $0 | 5K errors/month |
| Nominatim | Reverse geocoding | $0 | Unlimited (OSM hosted) |
| Razorpay | Payments | Per transaction | No monthly fee |

**Total monthly cost at MVP: ₹0 base + AI/TTS only when generating content (~₹50–200 for seeding)**

---

## System Diagram

```
┌─────────────────────────────────────────────────────────┐
│                     Vercel (free)                        │
│                                                          │
│  ┌──────────────┐  ┌──────────────┐  ┌───────────────┐  │
│  │  Guest PWA   │  │  Admin Panel │  │  API Routes   │  │
│  │  (React)     │  │  (React)     │  │  (Node.js)    │  │
│  │  /apps/guest │  │  /apps/admin │  │  /api/*       │  │
│  └──────┬───────┘  └──────┬───────┘  └──────┬────────┘  │
│         │                 │                  │           │
└─────────┼─────────────────┼──────────────────┼───────────┘
          │                 │                  │
          ▼                 ▼                  ▼
┌─────────────────────────────────────────────────────────┐
│                   Supabase (free tier)                   │
│                                                          │
│  ┌────────────┐  ┌───────────┐  ┌──────────────────┐   │
│  │ PostgreSQL  │  │   Auth    │  │     Storage      │   │
│  │ + PostGIS   │  │  (JWT)    │  │  (audio files)   │   │
│  └────────────┘  └───────────┘  └──────────────────┘   │
└─────────────────────────────────────────────────────────┘
          │                                    │
          ▼                                    ▼
┌──────────────────┐              ┌────────────────────────┐
│  External APIs   │              │  Client device         │
│  - Claude Haiku  │              │  - Howler.js audio     │
│  - ElevenLabs    │              │  - Leaflet map tiles   │
│  - OpenWeather   │              │  - Workbox cache       │
│  - Nominatim     │              │  - Zustand state       │
│  - Razorpay      │              │  - GPS Geolocation API │
└──────────────────┘              └────────────────────────┘
```

---

## Database Schema

### Migration order
1. `001_hotels.sql`
2. `002_narrators.sql`
3. `003_stories.sql`
4. `004_guest_sessions.sql`
5. `005_story_plays.sql`
6. `006_payments.sql`
7. `007_story_ratings.sql`
8. `008_rls_policies.sql`

### Core Tables

```sql
-- hotels
create table hotels (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  slug        text not null unique,
  location    text,
  coordinates geography(POINT, 4326),
  timezone    text default 'Asia/Kolkata',
  settings    jsonb default '{}',
  created_at  timestamptz default now()
);

-- narrators
create table narrators (
  id             uuid primary key default gen_random_uuid(),
  hotel_id       uuid references hotels(id) on delete cascade,
  name           text not null,
  village        text,
  language       text,
  dialect        text,
  photo_url      text,
  bio            text,
  consent_status text check (consent_status in ('pending', 'granted', 'revoked')),
  consent_date   date,
  consent_type   text,
  royalty_type   text check (royalty_type in ('per_play', 'credit', 'none')),
  created_at     timestamptz default now()
);

-- stories
create table stories (
  id               uuid primary key default gen_random_uuid(),
  hotel_id         uuid references hotels(id) on delete cascade,
  title            text not null,
  description      text,
  category         text check (category in ('sacred_site','nature','history','food_culture','folklore')),
  status           text check (status in ('draft','pending_review','published','archived')) default 'draft',
  content_type     text check (content_type in ('human_upload','ai_generated')) not null,
  coordinates      geography(POINT, 4326) not null,
  trigger_radius_m integer default 100 check (trigger_radius_m between 50 and 150),
  language         text default 'en',
  audio_url        text,
  transcript       text,
  narrator_id      uuid references narrators(id) on delete set null,
  cultural_note    text,
  source_citations jsonb default '[]',
  is_daily_highlight boolean default false,
  reviewed_by      uuid references auth.users(id) on delete set null,
  reviewed_at      timestamptz,
  published_at     timestamptz,
  created_at       timestamptz default now(),
  updated_at       timestamptz default now()
);

-- spatial index for radius queries
create index stories_coordinates_idx on stories using gist(coordinates);

-- guest_sessions
create table guest_sessions (
  id                  uuid primary key default gen_random_uuid(),
  hotel_id            uuid references hotels(id) on delete cascade,
  language            text default 'en',
  access_type         text check (access_type in ('free','paid','expired')) default 'free',
  access_token        text unique default encode(gen_random_bytes(32), 'hex'),
  stories_played_free integer default 0,
  created_at          timestamptz default now(),
  expires_at          timestamptz default (now() + interval '72 hours')
);

-- story_plays
create table story_plays (
  id               uuid primary key default gen_random_uuid(),
  session_id       uuid references guest_sessions(id) on delete cascade,
  story_id         uuid references stories(id) on delete cascade,
  trigger_type     text check (trigger_type in ('gps','manual')),
  started_at       timestamptz default now(),
  completed_at     timestamptz,
  duration_played_s integer,
  completion_pct   numeric(5,2)
);

-- payments
create table payments (
  id                   uuid primary key default gen_random_uuid(),
  session_id           uuid references guest_sessions(id) on delete cascade,
  amount_paisa         integer not null,
  currency             text default 'INR',
  gateway              text default 'razorpay',
  gateway_order_id     text unique,
  gateway_payment_id   text,
  status               text check (status in ('pending','paid','failed','refunded')) default 'pending',
  created_at           timestamptz default now()
);

-- story_ratings
create table story_ratings (
  id         uuid primary key default gen_random_uuid(),
  session_id uuid references guest_sessions(id) on delete cascade,
  story_id   uuid references stories(id) on delete cascade,
  rating     integer check (rating between 1 and 5),
  comment    text,
  created_at timestamptz default now(),
  unique(session_id, story_id)
);
```

### Key PostGIS Query — Stories Near Guest

```sql
-- Returns published stories within radius, ordered by distance
select
  s.id, s.title, s.category, s.language,
  s.trigger_radius_m, s.content_type, s.is_daily_highlight,
  n.name as narrator_name,
  ST_Distance(s.coordinates, ST_Point($1, $2)::geography) as distance_m
from stories s
left join narrators n on s.narrator_id = n.id
where
  s.hotel_id = $3
  and s.status = 'published'
  and s.language = $4
  and ST_DWithin(s.coordinates, ST_Point($1, $2)::geography, 5000) -- 5km search radius
order by distance_m asc;
```

---

## API Routes (Vercel Serverless)

```
/api/
├── sessions/
│   ├── POST   /api/sessions          → create guest session
│   └── GET    /api/sessions/:token   → validate + get session
├── stories/
│   ├── GET    /api/stories           → list published stories near coords
│   ├── GET    /api/stories/:id       → single story (no audio URL)
│   └── POST   /api/stories/:id/audio → validate session → return signed audio URL
├── plays/
│   ├── POST   /api/plays             → log story play start
│   └── PATCH  /api/plays/:id        → log completion / progress
├── ratings/
│   └── POST   /api/ratings           → submit star rating + comment
├── payments/
│   ├── POST   /api/payments/order    → create Razorpay order
│   └── POST   /api/payments/verify   → verify webhook + upgrade session
├── ai/
│   ├── POST   /api/ai/generate-story → Claude Haiku story generation
│   └── POST   /api/ai/synthesize     → ElevenLabs TTS → Supabase Storage
├── weather/
│   └── GET    /api/weather           → proxy OpenWeatherMap (hide API key)
└── admin/                            → all require admin auth header
    ├── GET    /api/admin/stories
    ├── POST   /api/admin/stories
    ├── PATCH  /api/admin/stories/:id
    ├── DELETE /api/admin/stories/:id
    ├── GET    /api/admin/analytics
    └── GET    /api/admin/review-queue
```

---

## Offline Architecture

### What is cached (Workbox)
- App shell (HTML, JS, CSS) — cache-first
- OpenStreetMap map tiles — cache-first (precached for Meghalaya bounding box)
- Story metadata JSON — stale-while-revalidate
- Audio MP3 files — manual cache on download

### Download flow
1. Guest taps "Download tour" on onboarding screen
2. App fetches all published story metadata for the hotel
3. Fetches signed audio URLs for each story from `/api/stories/:id/audio`
4. Downloads each MP3 via fetch + Cache API
5. Caches map tiles for `[Meghalaya bounding box]` at zoom 12–16
6. Progress bar shows download status per file

### GPS trigger offline
GPS trigger runs entirely on-device:
1. Haversine distance check: `distance(userPos, storyPin) < triggerRadius`
2. No server call for the trigger itself
3. Audio plays from cache
4. Play event logged locally → synced when connectivity returns

---

## Deployment

### Initial Setup

```bash
# 1. Create Supabase project at supabase.com (free tier)
# 2. Run migrations
supabase db push

# 3. Deploy to Vercel (connect GitHub repo)
# Vercel auto-deploys on push to main

# 4. Set environment variables in Vercel dashboard
# (SUPABASE_URL, SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY, etc.)

# 5. Set environment variables in apps/guest/.env.local and apps/admin/.env.local
```

### Zero-cost deployment checklist
- [ ] Supabase free tier: 1 project, 500MB DB, 1GB storage, 50K MAU
- [ ] Vercel free tier: connect GitHub → auto-deploy
- [ ] ElevenLabs: 10K chars/month free (enough for seeding 30–40 stories)
- [ ] PostHog: 1M events/month free
- [ ] Sentry: 5K errors/month free
- [ ] OpenWeatherMap: 1M calls/month free

### Scaling triggers (when to upgrade)
- Supabase Pro ($25/mo) when: DB > 450MB OR storage > 900MB OR >50K MAU
- Vercel Pro ($20/mo) when: serverless function timeouts become an issue (AI generation)
- ElevenLabs Starter ($5/mo) when: generating more than 10K chars/month
- Consider Cloudflare R2 for audio storage at scale (no egress fees, $0.015/GB)

---

## Monorepo Setup

### pnpm-workspace.yaml
```yaml
packages:
  - 'apps/*'
  - 'packages/*'
```

### Root package.json scripts
```json
{
  "scripts": {
    "dev": "pnpm --parallel -r dev",
    "build": "pnpm -r build",
    "typecheck": "pnpm -r typecheck",
    "lint": "pnpm -r lint"
  }
}
```

### Shared package (`packages/shared`)
- `database.types.ts` — generated by Supabase CLI (`supabase gen types`)
- `types.ts` — domain types (Story, Session, Narrator, etc.)
- `constants.ts` — categories, languages, status values
- `utils.ts` — Haversine distance, coordinate formatting, duration formatting
