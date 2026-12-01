# C&B Garage Custom Builds

Shop-to-enter automotive lifestyle storefront + contest platform (Next.js App Router).

## Stack

- Next.js (App Router) + TypeScript + Tailwind
- PostgreSQL + Prisma
- Auth.js (Credentials)
- Stripe Checkout + webhooks (demo checkout when keys absent)
- Unified `Entry` ledger for paid + free AMOE exports

## Setup

```bash
cp .env.example .env
# set DATABASE_URL, AUTH_SECRET, optional Stripe keys

npm install
npm run db:setup
npm run dev
```

Demo accounts (seeded):

- Admin: `admin@cbgarage.local` / `admin1234`
- Crew: `crew@cbgarage.local` / `crew1234`

## Key routes

| Route | Purpose |
|-------|---------|
| `/` | Homepage hero + multiplier + collections |
| `/collections/[slug]` | Collection browse |
| `/products/[slug]` | PDP + entries + add to cart |
| `/cart` | Cart + checkout |
| `/giveaway` | Current giveaway |
| `/amoe` | Free mail-in / form AMOE |
| `/rules` | Official Rules placeholder |
| `/winners` | Past winners gallery |
| `/members` | Bronze–Platinum memberships |
| `/account` | Orders + membership |
| `/account/entries` | My Entries dashboard |
| `/admin` | Admin + CSV export of paid+free entries |

## Secrets to bind

- `DATABASE_URL`
- `AUTH_SECRET`
- `STRIPE_SECRET_KEY`
- `STRIPE_WEBHOOK_SECRET`
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
- `NEXT_PUBLIC_APP_URL`

Without Stripe keys, checkout runs in **demo mode** and still credits entries.
