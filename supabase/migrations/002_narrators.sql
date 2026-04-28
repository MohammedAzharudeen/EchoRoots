create table narrators (
  id              uuid primary key default gen_random_uuid(),
  hotel_id        uuid not null references hotels(id) on delete cascade,
  name            text not null,
  village         text,
  language        text not null,
  dialect         text,
  bio             text,
  photo_url       text,
  royalty_type    text check (royalty_type in ('one_time', 'per_play', 'donated')) not null default 'one_time',
  consent_date    date,
  consent_type    text,
  consent_signed_by text,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

create index narrators_hotel_idx on narrators(hotel_id);
