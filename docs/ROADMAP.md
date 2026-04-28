# EchoRoots — Roadmap

## Strategy

Build one product completely. Validate with real users. Layer the next. Never build Phase 2 until Phase 1 is generating revenue.

```
Phase 1A: MVP Demo  →  Phase 1B: Hotel Launch  →  Phase 2: AI Concierge  →  Phase 3: SaaS
  (now)                 (post-sign)                (post-revenue)             (post-validation)
```

---

## Phase 1A — MVP Demo

**Goal**: Get the hotel to sign
**Timeline**: Build until demo-ready (no fixed date)
**Tracking**: PROGRESS.md → M1 through M5

What gets built:
- Full guest PWA (GPS trigger, map, audio player, offline download)
- Full admin panel (CMS, AI story generation, review queue, analytics)
- 5–8 seeded stories at Meghalaya GPS coordinates
- Zero paid infrastructure

What Phase 1A is NOT:
- Production-ready (no payment, no monitoring alerts, demo-grade reliability)
- Multi-hotel (single hotel_id hardcoded in demo)
- Feature-complete (see MVP.md for deferred list)

---

## Phase 1B — Hotel Launch

**Trigger**: Hotel signs contract
**Timeline**: 4–6 weeks post-signature

What gets added:
- Razorpay payment integration (₹199 access pass)
- Full offline mode tested in Meghalaya field conditions (GPS drift, no signal)
- Production Supabase project (separate from dev)
- Custom domain + SSL
- Staff training session on admin panel
- 15–20 stories live (mix of elder recordings and AI-generated)
- Sentry error monitoring with alerting
- PostHog dashboard for hotel manager to track plays + revenue
- QR codes printed and placed in hotel

Revenue target: ₹199 × 50 guests/month = ₹9,950/month to cover operating costs

---

## Phase 2 — AI Concierge

**Trigger**: Phase 1 generating consistent revenue + hotel feedback validates demand
**Estimated timeline**: 3–4 months of build after trigger
**Investment**: +₹15L–22L (per original plan)

### What Phase 1 gives Phase 2 for free
- 50+ verified story scripts → seed the knowledge base
- 20–30 GPS-tagged verified locations
- Real guest behaviour data (what they ask at each location)
- Tested PWA on guests' devices
- Supabase with pgvector ready to enable (just needs the extension)

### What gets built

**Knowledge Base (KB)**
- All approved story scripts embedded into pgvector
- Hotel-curated FAQ (customs, taboos, food, transport, emergency)
- Location-specific context (story the guest just heard + their GPS)

**Concierge Chat UI**
- Action-first design: "Find food", "Cultural tips", "Book taxi", "Plan my day" chips
- Chat opens knowing: guest GPS position + last story heard + language
- Answers grounded in KB only — never generic internet
- Multi-language (same as selected at onboarding)
- Hotel service requests → WhatsApp integration to hotel staff

**Itinerary Builder**
- Guest states interests + days remaining → Claude Sonnet builds daily schedule
- Only uses GPS-pinned verified locations
- Each stop links to its audio story if one exists
- Editable via chat: "Swap the afternoon stop"

**Tech additions for Phase 2**
- Enable `pgvector` extension in Supabase (zero extra cost)
- Add embedding generation to story approval workflow (Claude Haiku)
- LangChain retrieval chain for concierge answers
- Upgrade AI model: Claude Sonnet for concierge (smarter than Haiku for dialogue)
- WhatsApp Business API for hotel service routing

**Revenue model**
- ₹299/month per hotel subscription (AI Concierge add-on)
- Affiliate: commission on taxi, tour bookings made through the app
- Business directory: local restaurants/shops pay for featured placement

---

## Phase 3 — SaaS Platform

**Trigger**: 2–3 hotels live, pattern is proven, replication cost is low
**Estimated timeline**: 6 months of build after trigger

### What makes this SaaS-ready from day one
- `hotel_id` on every table (already done in schema)
- Supabase RLS isolates each hotel's data
- Admin panel already hotel-scoped
- No hardcoded hotel logic

### What gets built

**Multi-hotel Management**
- Super-admin dashboard (platform owner view)
- Hotel onboarding flow (self-serve or assisted)
- Per-hotel billing and usage metrics
- Hotel manager login (currently only one hardcoded hotel)

**White-label**
- Custom domain per hotel (`stories.meghalayahotel.com`)
- Hotel branding (logo, colours, font) in PWA manifest and UI
- Custom narrator personas per hotel

**Content Marketplace**
- Hotels can license stories from other properties
- Story template library for common location types
- Bulk AI generation for new hotel onboarding

**Platform Pricing (illustrative)**
- Starter: ₹999/month (Audio Tours, 1 language, 20 story pins)
- Pro: ₹2,499/month (Audio Tours + AI Concierge, 4 languages, unlimited pins)
- Enterprise: Custom (white-label, API access, multi-property)

---

## Technology Evolution

| Phase | Infra change | Trigger |
|-------|-------------|---------|
| 1A | Nothing — all free | — |
| 1B | Supabase Pro ($25/mo) if DB > 450MB | Hotel launch |
| 1B | ElevenLabs Starter ($5/mo) | >10K chars/month |
| 2 | Enable pgvector (free in Supabase) | Phase 2 build |
| 2 | Redis for concierge session caching | If response time > 3s |
| 2 | BullMQ job queue (Railway, ~$5/mo) | If AI generation timeouts >60s |
| 3 | Separate prod/staging environments | Multi-hotel |
| 3 | Cloudflare R2 for audio storage | Audio storage > 5GB |
| 3 | AWS or GCP for compute | Platform > 10 hotels |

---

## Content Roadmap

**Start before writing any code:**
- Elder recording sessions (this takes months — start NOW)
- Meghalaya Tourism Board contact for content partnerships
- GPS survey of 20–30 candidate story locations
- Translation contact for Hindi / Bengali versions

**Month 1–2 (parallel with M1 tech setup):**
- 5–10 elder recordings completed
- 10–20 locations GPS-surveyed and documented
- English scripts written for all locations

**Month 3–4 (parallel with M3–M4 tech):**
- AI stories generated + reviewed for remaining locations
- Hindi and Bengali audio versions (if resources allow)
- Cultural review by local expert for all AI content

**Launch day:**
- Minimum 15 published stories
- Mix: at least 40% elder recordings (the emotional hook)
- All stories reviewed by someone who knows Meghalaya

---

## What Could Kill This

| Risk | Probability | Kill condition |
|------|-------------|----------------|
| Hotel says no after demo | Medium | Find second hotel fast — one rejection is not failure |
| Elder content acquisition stalls | High | This is the #1 bottleneck — treat it as a parallel workstream from day one |
| GPS unreliable in Meghalaya hills | Medium | Configurable radius + manual fallback — tested in field before demo |
| AI story quality not convincing | Low | Claude Haiku + human review — iterate on prompt until it sounds right |
| Both devs context-switch off project | High | This is the real risk — protect build momentum |
