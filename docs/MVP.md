# EchoRoots — MVP Scope

## MVP Goal

Build a working demo to show one Meghalaya hotel. The demo must prove:
1. Guest scans QR → app opens instantly (no App Store)
2. Guest walks near a pinned location → story auto-plays
3. Hotel staff can upload a story and pin it to a location in 5 minutes
4. The content feels authentic and culturally grounded

This is a **sales tool**, not a production launch. Every feature decision below optimises for demo impact and build speed.

---

## What "Done" Looks Like

**Guest demo path:**
- Hotel staff hands guest a QR code
- Guest scans → picks English → grants GPS → sees nearby stories on a map
- Guest walks (or moves slider in demo) → green pin activates → story auto-plays
- Guest sees narrator photo, cultural note, can rate the story
- Guest browses home screen, filters by category

**Admin demo path:**
- Staff logs in to admin panel
- Uploads a local MP3, drops a pin on the map, sets 100m radius, adds metadata
- Clicks publish → refreshes guest app → story appears on map
- Generates an AI story: drops a pin, clicks generate, edits the script, approves, story goes live

---

## MVP Feature List

### Guest App — IN

| # | Feature | Notes |
|---|---------|-------|
| 1 | QR scan → PWA opens in browser | No App Store install |
| 2 | Language selection (English first, others as time allows) | Store in session |
| 3 | Location permission prompt | Friendly explanation |
| 4 | Offline tour download | One-tap, with progress bar |
| 5 | Nearby stories home feed | Sorted by distance |
| 6 | Source label on each card | "Elder recording" / "AI-researched" |
| 7 | Category filter | Sacred sites, Nature, History, Food, Folklore |
| 8 | Daily highlight (admin-curated) | Simple editorial pin at top |
| 9 | Leaflet map + OpenStreetMap tiles | Free, no API key |
| 10 | Story pins (green/amber/grey by distance) | |
| 11 | GPS auto-trigger at configurable radius | Foreground only |
| 12 | 3-second countdown banner before auto-play | Guest can cancel |
| 13 | Manual tap-to-play | Tap any pin |
| 14 | Offline map tiles (cached on download) | |
| 15 | Audio player: play / pause / rewind / scrub | Howler.js |
| 16 | Audio speed control (0.75x, 1x, 1.25x, 1.5x) | |
| 17 | Narrator profile card | Name, village, photo |
| 18 | Source + review badge on player | |
| 19 | Cultural respect note per story | |
| 20 | Story rating (1–5 stars + comment) | |
| 21 | Next story suggestion | |
| 22 | Story transcript (read-along text) | Accessibility |
| 23 | Stories heard log | |
| 24 | Discovery counter | X heard, Y remaining |
| 25 | Language switch in settings | |
| 26 | Auto-play toggle | |
| 27 | Offline status + re-download | |
| 28 | Hotel services panel in settings | |
| 29 | 2 free stories → paywall UI at ₹199 | Payment integration: UI mockup only for demo |
| 30 | Weather tile on home screen | OpenWeatherMap free tier |

### Admin Panel — IN

| # | Feature | Notes |
|---|---------|-------|
| 31 | Admin login (Supabase Auth) | |
| 32 | Upload audio (MP3) + GPS pin on map | Visual pin placement |
| 33 | Story metadata editor | Title, category, language, cultural note, narrator |
| 34 | Trigger radius configuration per story | 50–150m slider |
| 35 | Publish / unpublish toggle | |
| 36 | Story preview (hear as guest would) | |
| 37 | Duplicate story pin | Clone to new location |
| 38 | AI story generation (drop pin → generate) | |
| 39 | Script editor with source citations | Inline editing before TTS |
| 40 | TTS voice selection (ElevenLabs personas) | |
| 41 | Regenerate script option | |
| 42 | Review queue (pending AI stories) | |
| 43 | Approve / edit / reject in review queue | |
| 44 | Reviewer name + timestamp logged | |
| 45 | Rejection reason capture | |
| 46 | Narrator profiles (name, village, language, photo, bio) | |
| 47 | Consent record per narrator | |
| 48 | Analytics: plays per story | |
| 49 | Analytics: completion rate per story | |
| 50 | Analytics: star ratings summary | |
| 51 | Analytics: active guests today | |
| 52 | Multi-language audio per story pin | Upload separate file per language |

---

## Explicitly OUT of MVP

These are intentionally excluded. Not forgotten — just deferred.

| Feature | Why Deferred |
|---------|-------------|
| Razorpay payment integration | UI-only for demo; integrate before hotel launch |
| AI Concierge chat | Phase 2 — separate build after demo success |
| Itinerary builder | Phase 2 |
| My Journey share card / social | Not demo-critical |
| Completion badge / gamification | Not demo-critical |
| Push notifications / alert opt-in | Requires HTTPS + prod setup |
| WhatsApp hotel service routing | Phase 2 |
| Voice clone management | Post-launch, needs elder consent |
| GPS heatmap in analytics | Post-launch |
| Drop-off point analytics | Post-launch |
| Auto-translate transcript | Post-launch |
| Khasi / Garo language | Deferred until native speaker validation |
| Community validator flag | Post-launch |
| Multi-hotel super-admin | Phase 3 SaaS |
| Pre-arrival QR access | Post-launch |
| Compass walking mode | Nice-to-have, deferred |
| Background location tracking | PWA limitation — foreground only |

---

## Suggested Features — Decisions

From the project plan, features marked `[Suggested]` were evaluated:

| Suggested Feature | Decision | Reason |
|------------------|----------|--------|
| Daily highlight (admin curated) | **IN** | Simple to build, good for demo — admin edits one field |
| Story transcript | **IN** | Accessibility + non-native speakers — standard audio player feature |
| Story preview in admin | **IN** | Practical need before publishing to real guests |
| Duplicate story pin | **IN** | Saves time for content team building 20–30 pins |
| Compass walking mode | **OUT** | Nice UX but not demo-critical |
| Completion badge | **OUT** | Gamification deferred |
| Notification opt-in | **OUT** | Requires prod HTTPS setup and user trust |
| Tone selector (AI) | **OUT** | Premature — validate AI generation first |
| Community validator flag | **OUT** | Workflow complexity not needed for one hotel |
| Voice clone management | **OUT** | Needs careful elder consent process, post-launch |
| GPS activity heatmap | **OUT** | Nice but not needed for demo |
| Auto-translate transcript | **OUT** | Deferred — validate English first |
| Pre-arrival access | **OUT** | Post-launch retention feature |

---

## Demo Seed Content Required

Before demo day, prepare in the admin panel:
- 5–8 pinned stories at real Meghalaya GPS coordinates
- At least 2 elder recordings (real audio — this is the demo's emotional hook)
- At least 2 AI-generated stories (shows the pipeline in action)
- Stories covering: 1 sacred site, 1 waterfall/nature, 1 food culture, 1 historical

---

## Tech Boundaries for MVP

| Decision | Choice | Reason |
|---------|--------|--------|
| Maps | Leaflet + OpenStreetMap | Free, no API key, works offline |
| Backend hosting | Vercel serverless (no separate server) | Free, zero ops |
| DB + Auth + Storage | Supabase free tier | 500MB DB, 1GB storage, auth bundled |
| AI model | Claude Haiku (claude-haiku-4-5) | ~₹0.08 per story generated |
| TTS | ElevenLabs free tier | 10K chars/month — enough for MVP seed content |
| Payments | UI mockup only | Razorpay integration in next sprint post-demo |
| Analytics | PostHog free tier | Event tracking from day one |

---

## MVP Success Criteria

The hotel demo is successful if:
- [ ] Guest can go from QR scan to hearing a story in under 60 seconds
- [ ] GPS trigger fires correctly at a pinned location during walkthrough
- [ ] Admin can add a new story and see it in the guest app within 5 minutes
- [ ] At least one AI-generated story sounds credible and culturally grounded
- [ ] Hotel manager asks "when can we launch?"
