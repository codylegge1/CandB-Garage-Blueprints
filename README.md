# CandB-Garage-Blueprints

Monorepo for **C&B Garage Custom Builds**.

| Path | Role |
|------|------|
| `artifacts/cb-design-portal/` | Design-discovery presentation (Vite) — brand, flows, research, PDF blueprints |
| `artifacts/cb-garage-storefront/` | **Functional** Next.js shop-to-enter MVP (App Router, Prisma, Auth.js, Stripe/demo checkout, AMOE) |
| `artifacts/api-server/` | Workspace API server scaffold |
| `research/` | Cerberus reference research + Canadian contest/privacy source captures |
| `docs/` | Verification & design-research records |

## Shop-to-enter storefront

Implements the intended automotive model: merchandise / Quick Entry / memberships credit a unified **Entry** ledger; **NO PURCHASE NECESSARY** free AMOE (form + mail-in) with equal dignity; admin CSV export of paid+free entries for third-party draw.

```bash
cd artifacts/cb-garage-storefront
cp .env.example .env   # DATABASE_URL, AUTH_SECRET; Stripe optional
npm install
npm run db:setup
npm run dev            # http://localhost:3000
```

Or from repo root: `npm run storefront:dev` (after `npm install` inside the storefront folder once).

Demo accounts (seeded): `admin@cbgarage.local` / `admin1234` · `crew@cbgarage.local` / `crew1234`

## Design portal (pnpm workspace)

```bash
pnpm install
pnpm --filter ./artifacts/cb-design-portal run dev
```

The storefront is **excluded** from the pnpm workspace (`pnpm-workspace.yaml`) so it keeps its own npm lockfile.

## Scope notes

- Design portal remains the client presentation surface; its discovery docs treated regulated draw mechanics as out of portal scope.
- Storefront MVP adds the functional entry engine with counsel-review placeholders (Competition Bureau disclosure themes + skill-testing).
- Marketplace numbered paid-spot product remains documented in research/PDFs only — not implemented in the storefront.
