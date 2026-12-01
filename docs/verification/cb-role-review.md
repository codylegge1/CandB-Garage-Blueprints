# C&B reference and role corrections — version 1.2

Date: 1 December 2026.

## Accepted scope

Neutral reference review and role corrections. No paid-chance transaction, entry-allocation calculation, paid-spot checkout or winner-selection system is designed or implemented.

## Evidence reviewed

Existing public-evidence registry was supplemented by freshly fetched official Members, Quick Entries and CCG9 rules pages. The report now cites 32 public sources. Company statements remain advertised claims, not independent operating/compliance verification.

Five client-provided images were reviewed separately:

- `attached_assets/image_1796142833973.png`: vehicle-led homepage with promotional navigation and entry messaging.
- `attached_assets/image_1796142848940.png`: merchandise cards with advertised entry awards.
- `attached_assets/image_1796142859804.png`: one-time entry-pack advertising.
- `attached_assets/image_1796142873221.png`: recurring membership advertising.
- `attached_assets/image_1796142926997.png`: numbered participant allocations and number requests. The image does not establish price, full terms, payment records, shipping obligation or winner procedure.

Participant identities from the last image were not copied into the portal/PDFs.

## Corrections

- Automotive has customers, internal C&B staff and company administrators. C&B is the sole merchant; no independent seller onboarding.
- Marketplace has buyers, independent sellers and platform administrators. Seller ownership is separate from approval.
- Both dashboards identify their product-specific responsibility and their local front-end/demo status.
- Research, role matrices, preview notices and PDF opening pages distinguish reference/client intent from retained free-entry/fixed-price alternatives.
- The reference model is described, not replaced in prose with a claim that the existing alternatives implement it.

## Actual checks

- TypeScript check passed.
- Production frontend build passed, with existing advisory source-map/bundle-size warnings.
- 15 role/reference presentation-contract assertions passed.
- The research renderer resolved 32 citation keys and verified saved source URLs/evidence paths.
- Managed workflow restarted and served the viewer cleanly.
- The current `/viewer` screen was inspected using the app preview screenshot.
- Both PDFs regenerated with layout-overflow checks: automotive 33 pages, marketplace 34 pages.
- The automotive role-architecture page, marketplace reference-clarification page and mobile capture were visually inspected.
- Both PDF download URLs and the HTML report returned HTTP 200 with the expected content types.

## Explicit limits

No production backend, real identity provider, role enforcement, payment, actual entry allocation, native app binary or real winner was tested. Local dashboards and sample figures are not operational proof. There was no full browser-driven end-to-end or accessibility audit in this update.
