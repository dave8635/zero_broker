# Zero Broker

A broker-free, verification-first residential rental marketplace for
Addis Ababa connecting renters directly with verified property owners and
authorized representatives.

No broker. No commission. Owners are verified (identity + ownership or
authorisation documents) before their listings go live, and renters talk
to them directly.

Built by [Dawit Kumsa](https://github.com/dave8635).

## Features

- **Home** — hero search (area, max rent in ETB, bedrooms, property type),
  featured verified listings, how-it-works, trust & safety, popular areas
  (Bole, Kazanchis, CMC, Ayat, Summit, Lebu, Piassa, Megenagna, …).
- **Listings** — full-text/area/price/bedroom/type/furnished filters and
  sorting (newest, price, bedrooms).
- **Listing detail** — photo gallery, amenities, verified-owner card,
  call the owner, save to favorites, request a viewing, or message the
  owner directly.
- **List your property** — three-step flow (property → details →
  verification) explaining the document checks before publishing.
- **Auth** — email/password accounts via Supabase Auth; owners complete
  verification before listings are published.
- **Backend API** (Next.js route handlers):
  - `GET /api/listings` — search with `q, area, minPrice, maxPrice,
    bedrooms, type, furnished, sort`
  - `POST /api/listings` — create a listing (starts as
    `pending_verification`)
  - `GET|PATCH|DELETE /api/listings/:id`
  - `POST /api/viewing-requests`
  - `POST /api/inquiries` — direct message to the owner
  - `GET|POST /api/favorites`
- **Database** — Postgres schema for Supabase with row-level security
  (see `supabase/schema.sql`).

## Tech stack

- Next.js 15 (App Router) + React 19 + TypeScript
- Tailwind CSS 3
- Supabase (Postgres, Auth, RLS) via `@supabase/supabase-js`

## Run locally (demo mode, zero setup)

The app runs immediately with 12 built-in seed listings from across
Addis Ababa. No database or env vars needed:

```bash
npm install
npm run dev
# open http://localhost:3000
```

In demo mode, viewing requests, inquiries, favorites, and new listings
are kept in server memory and reset when the server restarts.

## Connect Supabase (real database + accounts)

1. Create a free project at [supabase.com](https://supabase.com)
   (name it e.g. `zero-broker`). Recommended project settings:
   Data API **on**, automatically grant API access to new tables **off**,
   automatically enable RLS on new tables **on**.
2. In the dashboard SQL editor, run [`supabase/schema.sql`](supabase/schema.sql).
   It creates `profiles`, `properties`, `property_images`, `favorites`,
   `viewing_requests`, `messages`, and `verifications`, enables RLS with
   policies, adds indexes, a signup trigger that creates a profile, and
   the grants the Data API needs.
3. Optionally run [`supabase/seed.sql`](supabase/seed.sql) after signing up
   once in the app (instructions are in the file).
4. Copy `.env.example` to `.env.local` and fill in your project values
   (dashboard → Project Settings → API):

   ```bash
   NEXT_PUBLIC_SUPABASE_URL=https://<your-project-ref>.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=<your anon/publishable key>
   ```

5. Restart `npm run dev`. The data layer (`lib/data.ts`) automatically
   switches from seed data to Supabase, and sign-in/sign-up go live.

To verify an owner after reviewing their documents:

```sql
update public.profiles
set role = 'owner', is_verified = true
where id = '<user-uuid>';

update public.properties
set status = 'published'
where id = '<property-uuid>';
```

## Project structure

```
app/                  Pages and API route handlers
  page.tsx            Home (hero search, featured, trust, areas)
  listings/           Browse + listing detail
  list-property/      Owner listing flow with verification steps
  login/ signup/      Supabase Auth pages
  favorites/          Saved homes
  api/                listings, viewing-requests, inquiries, favorites
components/           Header, Footer, SearchBar, ListingCard, ContactOwner, AuthForm
lib/
  types.ts            Domain types
  seed.ts             12 demo listings + area list
  supabase.ts         Supabase client (null in demo mode)
  data.ts             Data layer: Supabase when configured, seed fallback
supabase/
  schema.sql          Tables, indexes, RLS policies, grants, signup trigger
  seed.sql            Optional seed inserts
```

## Deployment (later)

The app deploys anywhere Next.js runs. On Vercel's free Hobby plan:
import the repo (or deploy the folder), add the two `NEXT_PUBLIC_…`
environment variables, and deploy. No paid services are required —
Supabase's free tier covers the database and auth for getting started
(note: free Supabase projects pause after about a week of inactivity).

## Scripts

| Command         | What it does            |
| --------------- | ----------------------- |
| `npm run dev`   | Start the dev server    |
| `npm run build` | Production build        |
| `npm run start` | Serve the production build |
