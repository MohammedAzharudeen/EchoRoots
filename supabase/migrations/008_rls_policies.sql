-- Enable RLS on all tables
alter table hotels enable row level security;
alter table narrators enable row level security;
alter table stories enable row level security;
alter table guest_sessions enable row level security;
alter table story_plays enable row level security;
alter table payments enable row level security;
alter table story_ratings enable row level security;

-- Helper: check if authenticated user is admin
create or replace function is_admin()
returns boolean
language sql
security definer
stable
as $$
  select coalesce(
    (auth.jwt() -> 'user_metadata' ->> 'role') = 'admin',
    false
  );
$$;

-- hotels: public read, admin write
create policy "hotels_public_read" on hotels for select using (true);
create policy "hotels_admin_write" on hotels for all using (is_admin());

-- narrators: public read, admin write
create policy "narrators_public_read" on narrators for select using (true);
create policy "narrators_admin_write" on narrators for all using (is_admin());

-- stories: guests read published only; admin reads all
create policy "stories_guest_read" on stories
  for select
  using (status = 'published' or is_admin());

create policy "stories_admin_write" on stories
  for all
  using (is_admin());

-- guest_sessions: session owner + admin
create policy "sessions_own_read" on guest_sessions
  for select
  using (id = (current_setting('request.session_id', true))::uuid or is_admin());

create policy "sessions_insert_anon" on guest_sessions
  for insert
  with check (true);

create policy "sessions_own_update" on guest_sessions
  for update
  using (id = (current_setting('request.session_id', true))::uuid or is_admin());

-- story_plays: session owner + admin
create policy "plays_own_read" on story_plays
  for select
  using (
    session_id = (current_setting('request.session_id', true))::uuid
    or is_admin()
  );

create policy "plays_insert" on story_plays
  for insert
  with check (
    session_id = (current_setting('request.session_id', true))::uuid
  );

create policy "plays_own_update" on story_plays
  for update
  using (
    session_id = (current_setting('request.session_id', true))::uuid
    or is_admin()
  );

-- payments: session owner + admin
create policy "payments_own_read" on payments
  for select
  using (
    session_id = (current_setting('request.session_id', true))::uuid
    or is_admin()
  );

create policy "payments_insert" on payments
  for insert
  with check (
    session_id = (current_setting('request.session_id', true))::uuid
  );

create policy "payments_admin_update" on payments
  for update
  using (is_admin());

-- story_ratings: session owner + admin
create policy "ratings_own_read" on story_ratings
  for select
  using (
    session_id = (current_setting('request.session_id', true))::uuid
    or is_admin()
  );

create policy "ratings_insert" on story_ratings
  for insert
  with check (
    session_id = (current_setting('request.session_id', true))::uuid
  );
