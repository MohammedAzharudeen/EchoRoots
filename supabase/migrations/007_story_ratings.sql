create table story_ratings (
  id          uuid primary key default gen_random_uuid(),
  story_id    uuid not null references stories(id) on delete cascade,
  session_id  uuid not null references guest_sessions(id) on delete cascade,
  rating      integer not null check (rating between 1 and 5),
  comment     text,
  created_at  timestamptz not null default now()
);

create index story_ratings_story_idx on story_ratings(story_id);
create unique index story_ratings_session_story_idx on story_ratings(session_id, story_id);
