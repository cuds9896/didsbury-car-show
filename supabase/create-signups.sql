-- Creates the Signups table used by the form at /signup.
-- Run in the Supabase SQL Editor after removing the old Signups table.
-- If a Signups table still exists, this stops with an error and changes nothing.

begin;

create table public."Signups" (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  show_year integer not null,

  -- individual:  on their own
  -- club_member: in a club, but parking separately
  -- club_group:  an organiser registering the whole club, parked together
  registration_type text not null
    check (registration_type in ('individual', 'club_member', 'club_group')),

  first_name text not null,
  surname text not null,
  email text not null,
  club text,
  car_model text,
  car_count integer not null default 1,
  notes text,

  -- One signup per email address each year
  constraint signups_email_show_year_key unique (email, show_year),
  -- 2 to 50 cars for a whole club, otherwise exactly 1
  constraint signups_car_count_check check (
    case when registration_type = 'club_group'
      then car_count between 2 and 50
      else car_count = 1
    end
  ),
  constraint signups_club_check
    check (registration_type = 'individual' or club is not null),
  constraint signups_car_model_check
    check (registration_type = 'club_group' or car_model is not null)
);

-- Visitors can add a signup, but can't read, change or delete any.
-- You can still see everything in the Supabase dashboard.
alter table public."Signups" enable row level security;

revoke all on public."Signups" from anon, authenticated;
grant insert on public."Signups" to anon, authenticated;

create policy "Anyone can sign up"
  on public."Signups"
  for insert
  to anon, authenticated
  with check (true);

commit;

-- Make the website's connection notice the new table straight away.
notify pgrst, 'reload schema';

-- Handy later: total cars expected.
-- select sum(car_count) from public."Signups" where show_year = 2027;
