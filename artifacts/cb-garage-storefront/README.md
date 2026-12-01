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
| `/admin` | Admin dashboard (see below) |

## Admin dashboard

Everything the storefront shows is editable at `/admin` and goes live immediately:

| Area | What you can edit |
|------|-------------------|
| Site content `/admin/content` | Site name, announcement ticker, hero (text, buttons, image), homepage section titles, membership/quick-entry banners, footer, contact and social links. Blank a field to restore its default. |
| Products `/admin/products` | Create, edit, duplicate, delete (blocked once sold), gallery images, feature bullets, collections, price, stock, entry value. Bulk show/hide, price by %, add/remove from collections. |
| Collections `/admin/collections` | Create, order, hide, banner image, product membership. They drive the shop menu. |
| Giveaways `/admin/giveaways` | Prize, value, gallery, highlights, window, multiplier, rules text. Duplicate, delete drafts. |
| Draw, Entries, AMOE | Entry ledger, manual entries, CSPRNG draw with alternates and winner confirmation. |
| Winners `/admin/winners` | Public winners gallery; publish straight from a drawn giveaway. |
| Memberships `/admin/members` | Plan name, colour, price, entries, multiplier, discount, perks. |
| FAQ and reviews `/admin/faq`, Policy pages `/admin/pages` | Homepage FAQ and testimonials; contact/privacy/refunds/shipping/terms plus custom pages. |
| Media `/admin/media` | Every uploaded image (stored in Postgres, served at `/media/<id>`, JPEG/PNG/WebP/GIF up to 4 MB). |

## Devices

Responsive from 320 px phones to 1920 px desktops: safe-area aware header and menu, 44 px touch targets,
16 px inputs (no iOS zoom), swipeable product gallery, sticky add-to-bag bar on phones, collapsible admin
navigation, installable web manifest. No horizontal overflow on any public or admin route at 320, 375, 390,
412, 768, 1024, 1440 or 1920 px.

## Secrets to bind

- `DATABASE_URL`
- `AUTH_SECRET`
- `STRIPE_SECRET_KEY`
- `STRIPE_WEBHOOK_SECRET`
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
- `NEXT_PUBLIC_APP_URL`

Without Stripe keys, checkout runs in **demo mode** and still credits entries.
