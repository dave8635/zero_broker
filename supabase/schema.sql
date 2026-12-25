-- Zero Broker — Supabase schema
-- Apply in the Supabase dashboard SQL editor (or `supabase db push`)
-- on a fresh project. Safe to re-run: uses IF NOT EXISTS / OR REPLACE
-- where practical.

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------- profiles
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null,
  phone text,
  role text not null default 'renter'
    check (role in ('renter', 'owner', 'authorized_representative', 'admin')),
  is_verified boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- -------------------------------------------------------------- properties
create table if not exists public.properties (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles (id) on delete cascade,
  title text not null,
  description text not null default '',
  area text not null,
  subcity text not null default '',
  price_etb integer not null check (price_etb >= 0),
  bedrooms integer not null default 1 check (bedrooms >= 0),
  bathrooms integer not null default 1 check (bathrooms >= 1),
  size_sqm integer check (size_sqm is null or size_sqm > 0),
  type text not null default 'apartment'
    check (type in ('apartment', 'house', 'condominium', 'studio', 'villa')),
  furnished boolean not null default false,
  amenities text[] not null default '{}',
  available_from date,
  featured boolean not null default false,
  status text not null default 'pending_verification'
    check (status in ('draft', 'pending_verification', 'published', 'rented', 'rejected')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists properties_status_idx on public.properties (status);
create index if not exists properties_area_idx on public.properties (area);
create index if not exists properties_price_idx on public.properties (price_etb);
create index if not exists properties_owner_idx on public.properties (owner_id);
create index if not exists properties_created_idx on public.properties (created_at desc);

-- ---------------------------------------------------------- property images
create table if not exists public.property_images (
  id uuid primary key default gen_random_uuid(),
  property_id uuid not null references public.properties (id) on delete cascade,
  url text not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists property_images_property_idx
  on public.property_images (property_id, sort_order);

-- --------------------------------------------------------------- favorites
create table if not exists public.favorites (
  user_id uuid not null references public.profiles (id) on delete cascade,
  property_id uuid not null references public.properties (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, property_id)
);

-- --------------------------------------------------------- viewing requests
create table if not exists public.viewing_requests (
  id uuid primary key default gen_random_uuid(),
  property_id uuid not null references public.properties (id) on delete cascade,
  renter_id uuid references public.profiles (id) on delete set null,
  name text not null,
  phone text not null,
  preferred_date date not null,
  message text,
  status text not null default 'pending'
    check (status in ('pending', 'confirmed', 'declined')),
  created_at timestamptz not null default now()
);

create index if not exists viewing_requests_property_idx
  on public.viewing_requests (property_id, created_at desc);

-- ---------------------------------------------------------------- messages
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  property_id uuid not null references public.properties (id) on delete cascade,
  sender_id uuid references public.profiles (id) on delete set null,
  name text not null,
  phone text not null,
  body text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists messages_property_idx
  on public.messages (property_id, created_at desc);

-- ------------------------------------------------------------ verifications
create table if not exists public.verifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  document_type text not null
    check (document_type in ('government_id', 'ownership', 'authorization_letter')),
  document_url text,
  status text not null default 'pending'
    check (status in ('pending', 'approved', 'rejected')),
  reviewer_note text,
  created_at timestamptz not null default now(),
  reviewed_at timestamptz
);

create index if not exists verifications_user_idx on public.verifications (user_id);
create index if not exists verifications_status_idx on public.verifications (status);

-- ------------------------------------------------------- profile on signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'full_name', split_part(new.email, '@', 1)))
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- --------------------------------------------------------------------- RLS
alter table public.profiles enable row level security;
alter table public.properties enable row level security;
alter table public.property_images enable row level security;
alter table public.favorites enable row level security;
alter table public.viewing_requests enable row level security;
alter table public.messages enable row level security;
alter table public.verifications enable row level security;

-- profiles: public read (owner name/badge), self write
drop policy if exists "profiles are publicly readable" on public.profiles;
create policy "profiles are publicly readable" on public.profiles
  for select using (true);
drop policy if exists "users update own profile" on public.profiles;
create policy "users update own profile" on public.profiles
  for update using (auth.uid() = id) with check (auth.uid() = id);
drop policy if exists "users insert own profile" on public.profiles;
create policy "users insert own profile" on public.profiles
  for insert with check (auth.uid() = id);

-- properties: anyone reads published; owners manage their own
drop policy if exists "published properties are public" on public.properties;
create policy "published properties are public" on public.properties
  for select using (status = 'published' or auth.uid() = owner_id);
drop policy if exists "owners insert properties" on public.properties;
create policy "owners insert properties" on public.properties
  for insert with check (auth.uid() = owner_id);
drop policy if exists "owners update own properties" on public.properties;
create policy "owners update own properties" on public.properties
  for update using (auth.uid() = owner_id) with check (auth.uid() = owner_id);
drop policy if exists "owners delete own properties" on public.properties;
create policy "owners delete own properties" on public.properties
  for delete using (auth.uid() = owner_id);

-- property images follow the property
drop policy if exists "property images are public" on public.property_images;
create policy "property images are public" on public.property_images
  for select using (true);
drop policy if exists "owners manage property images" on public.property_images;
create policy "owners manage property images" on public.property_images
  for all using (
    exists (
      select 1 from public.properties p
      where p.id = property_id and p.owner_id = auth.uid()
    )
  );

-- favorites: private to the user
drop policy if exists "users manage own favorites" on public.favorites;
create policy "users manage own favorites" on public.favorites
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- viewing requests: anyone may request; owner and renter may read/update
drop policy if exists "anyone can request a viewing" on public.viewing_requests;
create policy "anyone can request a viewing" on public.viewing_requests
  for insert with check (true);
drop policy if exists "owner or renter reads viewing requests" on public.viewing_requests;
create policy "owner or renter reads viewing requests" on public.viewing_requests
  for select using (
    auth.uid() = renter_id
    or exists (
      select 1 from public.properties p
      where p.id = property_id and p.owner_id = auth.uid()
    )
  );
drop policy if exists "owner updates viewing requests" on public.viewing_requests;
create policy "owner updates viewing requests" on public.viewing_requests
  for update using (
    exists (
      select 1 from public.properties p
      where p.id = property_id and p.owner_id = auth.uid()
    )
  );

-- messages: anyone may inquire; owner and sender may read
drop policy if exists "anyone can send an inquiry" on public.messages;
create policy "anyone can send an inquiry" on public.messages
  for insert with check (true);
drop policy if exists "owner or sender reads messages" on public.messages;
create policy "owner or sender reads messages" on public.messages
  for select using (
    auth.uid() = sender_id
    or exists (
      select 1 from public.properties p
      where p.id = property_id and p.owner_id = auth.uid()
    )
  );
drop policy if exists "owner marks messages read" on public.messages;
create policy "owner marks messages read" on public.messages
  for update using (
    exists (
      select 1 from public.properties p
      where p.id = property_id and p.owner_id = auth.uid()
    )
  );

-- verifications: private to the user (admins use the service role)
drop policy if exists "users manage own verifications" on public.verifications;
create policy "users manage own verifications" on public.verifications
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ------------------------------------------------------------------ grants
-- Needed when "automatically expose new tables" is off in project settings.
grant select on public.profiles, public.properties, public.property_images to anon, authenticated;
grant insert, update, delete on public.properties, public.property_images to authenticated;
grant insert, update on public.profiles to authenticated;
grant select, insert, delete on public.favorites to authenticated;
grant select, insert, update on public.viewing_requests, public.messages to anon, authenticated;
grant select, insert, update, delete on public.verifications to authenticated;
grant all on all tables in schema public to service_role;
