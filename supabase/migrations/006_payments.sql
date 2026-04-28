create table payments (
  id                  uuid primary key default gen_random_uuid(),
  session_id          uuid not null references guest_sessions(id) on delete cascade,
  hotel_id            uuid not null references hotels(id) on delete cascade,
  amount_paise        integer not null,
  currency            text not null default 'INR',
  status              text not null check (status in ('created', 'paid', 'failed', 'refunded')) default 'created',
  razorpay_order_id   text,
  razorpay_payment_id text,
  razorpay_signature  text,
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now()
);

create index payments_session_idx on payments(session_id);
create index payments_hotel_idx on payments(hotel_id);
