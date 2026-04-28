-- Nearby stories with distance (called by /api/stories/nearby)
create or replace function stories_within_radius(
  p_hotel_id  uuid,
  p_lat       double precision,
  p_lng       double precision,
  p_radius_m  integer
)
returns table (
  id                  uuid,
  title               text,
  category            text,
  coordinates         geography,
  trigger_radius_m    integer,
  distance_m          double precision,
  content_type        text,
  is_daily_highlight  boolean,
  duration_seconds    integer,
  narrator_id         uuid,
  language            text
)
language sql
stable
security definer
as $$
  select
    s.id,
    s.title,
    s.category,
    s.coordinates,
    s.trigger_radius_m,
    ST_Distance(s.coordinates, ST_SetSRID(ST_MakePoint(p_lng, p_lat), 4326)::geography) as distance_m,
    s.content_type,
    s.is_daily_highlight,
    s.duration_seconds,
    s.narrator_id,
    s.language
  from stories s
  where
    s.hotel_id = p_hotel_id
    and s.status = 'published'
    and ST_DWithin(
      s.coordinates,
      ST_SetSRID(ST_MakePoint(p_lng, p_lat), 4326)::geography,
      p_radius_m
    )
  order by distance_m asc;
$$;

-- Increment play counter atomically (avoids race condition from client-side count)
create or replace function increment_play_count(p_story_id uuid)
returns void
language sql
security definer
as $$
  update stories set play_count = play_count + 1 where id = p_story_id;
$$;

-- Increment completion counter atomically
create or replace function increment_completion_count(p_story_id uuid)
returns void
language sql
security definer
as $$
  update stories set completion_count = completion_count + 1 where id = p_story_id;
$$;
