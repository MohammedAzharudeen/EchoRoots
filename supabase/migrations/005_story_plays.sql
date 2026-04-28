create table story_plays (
  id              uuid primary key default gen_random_uuid(),
  story_id        uuid not null references stories(id) on delete cascade,
  session_id      uuid not null references guest_sessions(id) on delete cascade,
  trigger_type    text not null check (trigger_type in ('gps', 'manual')),
  started_at      timestamptz not null default now(),
  completed_at    timestamptz,
  duration_played integer,
  skipped         boolean not null default false
);

create index story_plays_story_idx on story_plays(story_id);
create index story_plays_session_idx on story_plays(session_id);

-- Prevent re-trigger within a session (one play record per story per session)
create unique index story_plays_session_story_idx on story_plays(session_id, story_id);
