create extension if not exists "uuid-ossp";
create extension if not exists postgis;

create table hotels (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  slug        text not null unique,
  location    text,
  settings    jsonb not null default '{}',
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

comment on column hotels.settings is 'Hotel-specific config: taxi_number, reception_number, emergency_number, etc.';

create index hotels_slug_idx on hotels(slug);
