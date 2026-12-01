# C&B Garage Custom Builds

Design blueprints (portal) plus a functional shop-to-enter storefront MVP.

## Run & Operate

- **Replit:** the Run button starts the `Storefront` workflow (`scripts/storefront-replit.sh dev`): installs deps, applies migrations, seeds an empty DB, serves on port 3000. Required secrets: `DATABASE_URL` (Replit Postgres) and `AUTH_SECRET`; Stripe keys optional (demo checkout without them). Deployment builds and starts the storefront via the same script.
- Storefront: `npm run storefront:dev` (Next.js on port 3000; install deps in `artifacts/cb-garage-storefront` first)
- Storefront DB: `npm run storefront:db` (Prisma — requires Postgres + `DATABASE_URL`)
- Design portal / API: `pnpm install` then `pnpm --filter @workspace/api-server run dev` (port 5000)
- `pnpm run typecheck` / `pnpm run build` — workspace packages (storefront excluded from pnpm workspace)

## Stack

**Storefront (`artifacts/cb-garage-storefront`)** — Next.js App Router, Prisma/Postgres, Auth.js, Stripe (demo checkout without keys), unified Entry ledger (paid + free AMOE).

**Design portal & libs** — pnpm workspaces, Vite presentation app, Express API scaffold, Drizzle/Zod packages as configured in this repo.

## Product

1. **Automotive lifestyle brand** — C&B is the sole merchant; shop-to-enter with free AMOE.
2. **Canada-wide marketplace** — documented in blueprints/research; numbered paid-spot concept not implemented in the storefront MVP.

## Gotchas

- Official Rules / ARV are counsel placeholders.
- Without Stripe keys, storefront checkout credits entries in demo mode.
- Do not force the storefront through the root `pnpm` preinstall — it uses npm.
