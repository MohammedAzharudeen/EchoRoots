# EchoRoots — Product Specification

## Executive Summary

EchoRoots is a hyperlocal audio storytelling platform for hotel guests. As guests walk near cultural sites, their phones auto-play stories narrated by local elders or AI-generated voices. Hotel staff manage all content via a web admin panel. Phase 2 adds an AI Concierge that answers questions about local customs, food, and travel.

**First deployment**: One hotel in Meghalaya, NE India — tribal/cultural tourism region with no existing digital audio content.

---

## Business Model

### Phase 1 — Audio Tours

| Stream | Model | Price |
|--------|-------|-------|
| Guest access pass | Per-stay premium | ₹199 |
| Sponsored story stops | Cultural centres, restaurants sponsor a pin | Negotiated |
| Cultural institution partnership | Revenue share | Negotiated |
| Multi-hotel licensing | From Month 8 | SaaS (TBD) |

### Phase 2 — AI Concierge

| Stream | Model | Price |
|--------|-------|-------|
| Hotel subscription | Per-property monthly | ₹299/month |
| Affiliate commissions | Taxi, tours booked via app | % per booking |
| Business directory | Featured listings in concierge | Monthly fee |

### Access Logic

1. Guest scans hotel QR code → opens PWA in browser
2. 2 stories free (no account required)
3. Paywall: ₹199 for full access during stay
4. Access token stored in session — valid 24–72 hrs
5. Backend validates token on every signed URL request

---

## User Types

| Type | Description |
|------|------------|
| Guest (free) | Can access 2 stories, no account required |
| Guest (paid) | Full access, session-based token |
| Guest (expired) | Prompted to repurchase or contact hotel |
| Admin | Hotel staff — full CMS + analytics access |

---

## Product Modules

### Guest App (PWA)

#### Onboarding
- Hotel QR code → opens in browser, no App Store install
- Language selector (English, Hindi, Bengali, Korean at launch — Khasi/Garo deferred until native speaker validation)
- Location permission prompt with plain explanation
- Offline tour download: one-tap download ~24MB before heading into areas with no signal

#### Home Screen
- Nearby stories feed — sorted by GPS distance, closest first with distance label
- Source label on every card: "Elder recording" or "AI-researched"
- Weather tile with plain-English tip (OpenWeatherMap)
- Day counter: "Day 1 of 3" — nudges guests to explore before checkout
- Category filter: Sacred sites, Nature, History, Food culture, Folklore
- Daily highlight: one story curated by admin, pinned at top of feed

#### Map + GPS
- Live GPS map (Leaflet + OpenStreetMap — fully free)
- All story pins with colour-coded state:
  - Green: guest is within trigger radius — ready to play
  - Amber: nearby (~500m) — worth walking to
  - Grey: further away — explore later
  - Blue dot: guest's current live location
- Auto-trigger: story begins automatically when guest enters 50–150m radius (configurable per location)
- 3-second countdown banner before auto-play (guest can cancel)
- Manual tap-to-play: tap any pin to play without walking there
- Offline map tiles: cached to device during onboarding download
- GPS trigger logic runs entirely on-device — no server call needed for trigger itself

#### GPS Trigger Logic (Production Detail)
- Radius: 50–150m per location (set in admin panel)
- Cooldown: prevent re-trigger within 30 minutes of last play at same location
- Trigger memory: once played, pin does not re-trigger in same session
- Multi-trigger prevention: only one trigger can fire within 10 seconds
- Fallback: if GPS unstable (low accuracy >50m), show manual play prompt instead of auto-triggering
- PWA limitation: GPS trigger works only when app is in foreground

#### Story Player
- Play / pause / 15-second rewind / scrub
- Audio speed: 0.75x, 1x, 1.25x, 1.5x
- Background playback (continues if phone screen locks)
- Auto-pause on incoming call
- Narrator profile card: name, village, photo — makes the voice feel personal
- Source and review badge: "Human recording" or "AI-researched · Reviewed [date]"
- Cultural respect note: site-specific rules (no photography, remove footwear, quiet zones)
- Story rating: 1–5 stars + optional text after playback ends
- Next story suggestion: nearest unheard story auto-suggested when current ends
- Story transcript: read-along text while listening (accessibility + non-native speakers)

#### My Journey
- Stories heard log: every story with narrator name, time heard, duration
- Discovery counter: X heard, Y still undiscovered (gentle gamification)
- Total listening time: minutes in cultural immersion

#### Settings
- Language switch (anytime during stay)
- Auto-play toggle (turn GPS trigger on/off)
- Auto-play countdown setting (3s default)
- Offline mode status: how many stories downloaded, option to re-download
- Hotel services panel: taxi, reception, emergency contacts

---

### Admin Panel (Web App)

#### Content CMS
- Upload audio (MP3) + set GPS pin on map + set trigger radius — fully visual, non-technical
- Story metadata: title, category, language, cultural note, narrator link, publish date
- Publish / unpublish toggle — take live or pull instantly without deleting
- Per-location trigger radius configuration (50–150m)
- Multi-language audio: attach separate audio files per language to the same GPS pin
- Story preview: admin hears story exactly as a guest would before publishing
- Duplicate story pin: clone story to a new GPS location in one click

#### Content Lifecycle
```
Draft → Pending Review → Published → Archived
```
- AI-generated stories start at Pending Review
- Human-uploaded stories can be drafted or directly published
- Archived stories preserved in history, removed from guest view

#### AI Story Generation Pipeline
1. Admin drops a pin → names location → selects category → clicks "Generate AI Story"
2. System reverse-geocodes coordinates (Nominatim — free)
3. Multi-source research — whitelisted sources only:
   - Tier 1: hotel's own KB and elder transcripts
   - Tier 2: Wikipedia API, Archaeological Survey of India, Meghalaya Tourism Dept, State archives
   - Tier 3: academic papers, local news archives
   - NEVER: TripAdvisor, blogs, Reddit, Google Maps reviews, social media
4. Claude Haiku writes 90-second narrative script — prompt explicitly forbids adding anything not in source material
5. Every sentence tagged with its source — reviewer sees exact citations
6. Admin edits script inline → selects TTS narrator persona
7. ElevenLabs synthesises audio → MP3 stored in Supabase Storage
8. Story set to Pending Review — nothing goes live without human approval
9. Admin approves in review queue → story published

#### Review + Approval Workflow
- Review queue: all pending stories in one view
- Approve / edit inline / reject — one-click actions
- Reviewer name + timestamp logged on every published story
- Rejection reason captured — feeds back to improve future AI output
- One bad AI recommendation (wrong cultural advice) can permanently damage trust — this gate is non-negotiable

#### Narrator / Elder Management
- Narrator profiles: name, village, language, dialect, photo, bio
- Consent record: date, type (audio use), signed by whom
- Royalty / credit tracking: paid per play or cultural credit
- Stories linked per narrator: all attributed stories in one view

#### Analytics Dashboard
- Total plays per story (most → least)
- Completion rate per story: % of guests who finish vs drop off
- Average star rating + guest text comments per story
- Language breakdown: which languages guests use most
- Active guests today: live count using the app
- Revenue: payments by day, week

#### Multi-language
- Per-language audio upload: different audio files per language for the same pin
- Language availability badge: guest app shows which languages a story is available in
- Transcript per language: upload or generate text transcript alongside audio

---

## Data Model (Core Entities)

### hotels
```
id, name, slug, location_name, coordinates, timezone, settings_json, created_at
```

### stories
```
id, hotel_id, title, description, category, status, content_type,
coordinates, trigger_radius_m, language, audio_url, transcript,
narrator_id, cultural_note, source_citations_json,
reviewed_by, reviewed_at, published_at, created_at, updated_at
```

### narrators
```
id, hotel_id, name, village, language, dialect, photo_url, bio,
consent_status, consent_date, consent_type, royalty_type, created_at
```

### guest_sessions
```
id, hotel_id, language, access_type (free|paid|expired),
access_token, stories_played_free, created_at, expires_at
```

### story_plays
```
id, session_id, story_id, trigger_type (gps|manual),
started_at, completed_at, duration_played_s, completion_pct
```

### payments
```
id, session_id, amount_paisa, currency, gateway,
gateway_order_id, gateway_payment_id, status, created_at
```

### story_ratings
```
id, session_id, story_id, rating (1-5), comment, created_at
```

All tables include `hotel_id` — multi-hotel ready from day one.

---

## Content Strategy

### Two Content Modes (coexist in same system)

**Mode A — Human Upload (Elder / Guide Recording)**
Gold standard. Elder voices are irreplaceable — first mover locks this content permanently. Start recording elders before writing any code.

**Mode B — AI Generated**
For locations without an elder narrator. Researched from verified sources, reviewed by staff before going live. Never hallucinated.

### Languages at Launch
English, Hindi, Bengali, Korean.

Khasi / Garo: explicitly deferred until validated by native speakers. LLMs perform poorly on low-resource languages.

---

## GPS System Details

### Meghalaya-specific consideration
Hilly terrain + forest canopy causes 15–50m GPS drift. Each story pin has individually configurable radius. Open areas: 50m. Dense forest: 100–150m.

### Offline First
Phase 1 audio tours work 100% offline. GPS trigger, map, audio — all run without internet after initial download. Phase 2 AI Concierge requires internet.

---

## Security

- Audio files served via signed URLs with 15-minute TTL — no direct file access
- Guest sessions validated server-side on every audio URL request
- Admin access: Supabase Auth JWT + `role: admin` in user_metadata
- Rate limiting on all API routes
- AI generation: source whitelist enforced server-side — client cannot override

---

## Phase 2 — AI Concierge (Post-MVP)

Action-first UX (not chat-first). Quick-reply chips: "Find food", "Cultural tips", "Book taxi", "Plan my day".

Features:
- Location-aware answers — knows guest's GPS position and last story heard
- All answers grounded in hotel's verified knowledge base — never generic internet
- Cultural guidance: explains customs, taboos, dress codes before guest makes a mistake
- Food, weather, emergency info
- Hotel service requests routed to staff via WhatsApp
- Multi-language chat (same language as onboarding selection)
- Conversation memory across full stay

Itinerary Builder (Phase 2):
- Guest tells concierge interests + days remaining → AI builds full daily schedule
- Only uses GPS-pinned verified locations — no hallucinated suggestions
- Editable via chat in real time

---

## Risks + Mitigations

| Risk | Severity | Mitigation |
|------|----------|-----------|
| GPS precision in hills | HIGH | Configurable radius per location, manual override |
| Elder content acquisition | HIGH | Start recording before writing code — content is the real bottleneck |
| AI hallucination on local facts | HIGH | Whitelisted sources only, mandatory human review gate |
| PWA background location | MEDIUM | Foreground-only GPS is sufficient for use case |
| Khasi/Garo language accuracy | MEDIUM | Do not launch until validated by native speakers |
| Connectivity in the field | MEDIUM | Offline-first for Phase 1, graceful degradation for Phase 2 |
| Audio quality of elder recordings | LOW | Set minimum quality bar, transcript as fallback |
