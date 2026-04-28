create table stories (
  id                  uuid primary key default gen_random_uuid(),
  hotel_id            uuid not null references hotels(id) on delete cascade,
  narrator_id         uuid references narrators(id) on delete set null,
  title               text not null,
  description         text,
  category            text not null check (category in ('sacred_site', 'nature', 'history', 'food_culture', 'folklore')),
  status              text not null check (status in ('draft', 'pending_review', 'published', 'archived')) default 'draft',
  content_type        text not null check (content_type in ('human_upload', 'ai_generated')),
  coordinates         geography(POINT, 4326) not null,
  trigger_radius_m    integer not null default 100 check (trigger_radius_m between 50 and 150),
  audio_url           text,
  duration_seconds    integer,
  transcript          text,
  cultural_note       text,
  source_citations    jsonb,
  language            text not null default 'en',
  is_daily_highlight  boolean not null default false,
  play_count          integer not null default 0,
  completion_count    integer not null default 0,
  reviewed_by         text,
  reviewed_at         timestamptz,
  rejection_reason    text,
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now()
);

-- Only one daily highlight per hotel at a time
create unique index stories_daily_highlight_idx
  on stories(hotel_id)
  where is_daily_highlight = true and status = 'published';

-- Spatial index for ST_DWithin proximity queries
create index stories_coordinates_idx on stories using gist(coordinates);

create index stories_hotel_status_idx on stories(hotel_id, status);
