create table guest_sessions (
  id              uuid primary key default gen_random_uuid(),
  hotel_id        uuid not null references hotels(id) on delete cascade,
  language        text not null default 'en',
  is_paid         boolean not null default false,
  free_plays_used integer not null default 0,
  check_in_date   date,
  check_out_date  date,
  device_info     jsonb,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

create index guest_sessions_hotel_idx on guest_sessions(hotel_id);
