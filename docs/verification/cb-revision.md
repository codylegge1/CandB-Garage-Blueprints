# C&B presentation revision — verification record

Date: 1 December 2026. Version: 1.1.

## Delivered scope

- Original vehicle-led C&B presentation, independent merchandise and a separate free-entry concept with no purchase advantage.
- Locally simulated free-entry acknowledgement; optional marketing off by default; no real personal information requested.
- Fixed-price marketplace with shared browser-local seller, administrator and public listing states; approval before public availability.
- Explicit known delivery totals, unquoted transport, responsibility, rejection reasons and revision/resubmission.
- Expanded automotive (31 pages) and marketplace (32 pages) PDFs using fresh captures.
- Research report with 29 cited registry sources and qualified evidence/access limits.

## Real validation evidence

- `pnpm --filter @workspace/cb-design-portal run typecheck`: passed.
- `PORT=20433 BASE_PATH=/ pnpm --filter @workspace/cb-design-portal run build`: passed. Vite reported advisory bundle-size and source-map warnings; no build failure.
- `pnpm --filter @workspace/scripts exec tsx --tsconfig /home/runner/workspace/artifacts/cb-design-portal/tsconfig.json /home/runner/workspace/scripts/src/check-cb-demo.ts`: 32 assertions passed for price/postal/delivery validation, total calculation and valid/blocked sample records.
- Managed web workflow restarted and served cleanly.
- Rendered giveaway screen inspected with app preview screenshot; generated mobile and desktop storefront captures inspected.
- Both PDFs generated with layout-overflow checks. Representative vehicle-showcase and marketplace-queue PDF pages rendered to images and inspected.
- Download requests returned HTTP 200 with `application/pdf` for both PDFs and `text/html` for the report.
- Report renderer verified all cited evidence paths/URLs and resolved all citation keys from the 29-source registry.

## Clearly labelled demonstration material

Vehicles and product imagery include concept renders. Catalogue data, prices, orders, analytics, people and records are illustrative, not business performance evidence.

The initial queue contains a valid pending wheel-set example and a deliberately incomplete cabinet example. The former can demonstrate approval/rejection; the latter demonstrates disabled approval and visible validation blockers. They are seeded examples, not real customer submissions or independently tested moderation cases.

Direct preview of a seller listing shows a prefilled illustrative $780 item plus $45 stated delivery. It is not a live offer. Newly created submissions use the seller's local form selections.

## Limits

No production transaction, real giveaway, entrant registration, identity verification, installed native app or live notification was exercised. The local approval flow was checked by code inspection and validation assertions, not a full browser-driven end-to-end test. Browser-local storage is not production authentication or access control.

Research did not verify the exact Facebook group's identity/rules/operation, audited competitor finances, actual winners or service performance. General Canadian guidance is not legal advice or launch authorization.
