# Research Notes: C&B retail and community presentation

**Status:** complete
**Depth:** Deep

## Plan

- **Question:** What can C&B learn from Cerberus's public brand, retail and promotional presentation, and how should the agreed permitted concepts be reflected in both prototypes and blueprints?
- **Scope:** Publicly observable design and stated business model; customer operations; accessible evidence about the named Facebook group; Canadian consumer/privacy considerations; independent merchandise, free-entry/no-purchase-advantage showcase concepts, approved fixed-price listings and transparent delivery costs. No implementation or optimization of paid entries, purchase advantages, numbered paid slots, sell-out draws or random paid winner selection.
- **Audience:** C&B decision-makers and client presentation reviewers.
- **Deliverable:** Cited research report with evidence limitations; revised existing React portal and both downloadable PDFs using fresh rendered screenshots.

## Focus Areas

| # | Area | Status | Sources |
|---|---|---|---|
| 1 | Cerberus public navigation, visual hierarchy and retail discovery | collected and checked | 4 fetched; supporting snippets |
| 2 | Public business model statements and evidence limits | collected and checked | 3 fetched; supporting snippets |
| 3 | Customer service, shipping, returns and mobile positioning | gap checked | 3 fetched plus English shipping/refund gap-fill |
| 4 | Western Waffle House access limits and community moderation patterns | bounded by access limits | 3 fetched; supporting official guidance snippets |
| 5 | Canadian contest disclosures, privacy, delivery and accessibility | collected and checked | 4 fetched; supporting official snippets |

## Coverage Checklist

- [x] Public retail shell, vehicle-led promotion hierarchy, categories and variants captured. [@cerberus-home] [@cerberus-catalogue] [@cerberus-product]
- [x] Merchandise, membership and promotional offerings are advertised; audited revenue/profit remains unknown. [@cerberus-subscription] [@giveaway-vendor]
- [x] Policies and vendor operations story checked; claims are not actual service-performance evidence. [@english-shipping] [@refund-policy] [@fulfillment-vendor]
- [x] Exact Facebook group identity, rules and operations unverified; explicitly moved to report limitations. [@meta-visibility]
- [x] Proposed C&B giveaway is independent of merchandise with no purchase advantage; no launch/legal approval claimed. [@contest-guidance]
- [x] Proposed fixed-price approval lifecycle includes visible known delivery totals and explicitly unquoted variable transport. [@drip-pricing] [@consumer-fees]
- [x] Federal disclosure/privacy/marketing guidance and accessibility sources documented; jurisdiction-specific review remains a dependency. [@opc-consent] [@casl] [@w3c-forms]
- [x] Report separates first-party observation, vendor assertion, user-described requirements and C&B design proposals.

## Findings Log

Registry keys reference research/sources.json. Saved full pages and search snippets are the verification record.

Version 1.2 cites 32 public registry sources plus a separate review of five client-supplied screenshots. The update corrects company-only automotive selling versus marketplace buyer/seller/admin roles. Retained free-entry and fixed-price screens are alternatives, not the requested paid-entry model. The report is available as `research/cb-reference-review.md` and the self-contained HTML report in Documents. Citation keys and evidence paths are checked mechanically.

### Initial orientation

- Public search identifies Cerberus retail, mobile-app marketing, a promotion-provider case study and a fulfillment-vendor case study. Company/vendor statements are not audited financial evidence.
- Exact group identifier and name searches did not identify trustworthy public rules. Do not substitute unrelated groups with similar names.

### Reference design and business evidence

- Vehicle-centred visual hierarchy and ordinary retail variants are observable, not conversion evidence. [@cerberus-home] [@cerberus-catalogue] [@cerberus-product]
- Vendor describes purchases/memberships/bundles/promotions; no audited financials. Same-name financial company and unrelated French association excluded. [@giveaway-vendor] [@cerberus-subscription]
- Inventory/receiving/bundles/shipping consolidation is a Logentic customer-story claim, not measured savings. [@fulfillment-vendor]

### Operations and policy conflict

- English processing: typically 3–5 business days with a stated peak-period exception; French: open-ended processing wording. Captured same day, different locale. [@english-shipping] [@french-shipping]
- Current fetched refund page states exchanges/no ordinary refunds except law, with distinct shipping-protection replacement/refund exceptions. Earlier indexed January wording is not the current October policy. [@refund-policy] [@english-shipping]
- App-store presence and marketing feature descriptions do not establish native app quality or adoption. [@apple-app] [@google-app] [@app-marketing]

### Community and Canadian design obligations

- Meta's general visibility/admin tools do not verify the specific group's rules. [@meta-visibility] [@meta-admin] [@meta-rules]
- Clear material disclosures, purpose-limited consent and understandable form outcomes support the proposed design separation. [@contest-guidance] [@opc-consent] [@w3c-forms]
- No-purchase alone does not establish legality; no paid game design or winner algorithm is specified. [@contest-guidance]

## Conflicts & Open Questions

- Public promotion quantities and dates may vary by page or search-cache date; do not use them as a model or imply audited revenue.
- The supplied Facebook group's content may require membership; no private access is assumed.
- A free-entry concept is not a legal compliance conclusion.
- Single-source company observations remain attributed. Vendor growth, cost and efficiency claims are not independently corroborated and are not used as performance facts.
- The primary-source shipping-language difference is retained rather than choosing one policy as universally controlling.

## Gaps

- Financial statements, margins, transaction counts, winner verification and private group operations are not available unless credible public evidence is found.
- **Filled:** English/French shipping difference and complete refund-policy wording checked in one targeted gap-fill round.
- **Limitations:** Exact Facebook group remained unidentified after initial exact-ID/name queries and a fresh news/exact-ID sweep; no access bypass or unrelated-group substitution.
- **Limitations:** No audited financials, actual unit economics or fulfillment throughput identified; no estimates fabricated.
- **Limitations:** Full WCAG standard fetch was rate-limited; accessible forms guidance reviewed, no conformance audit claimed.
- **Freshness sweep:** Cerberus vendor case study surfaced again; no independently verified new financial disclosure found. Unrelated restaurant Waffle House news excluded.
- **Client clarification:** Cerberus screenshots explicitly show merchandise entry awards, quick-entry packs and recurring membership benefits. Refreshed Members, Quick Entries and CCG9 rules pages were fetched. [@members-review] [@quick-entries-review] [@ccg9-rules-review]
- **Client visual evidence:** Western Waffles image shows numbered allocations and number requests. Price, full rules, payment records and winner procedure remain unverified; participant identities are not republished.
- **Current accepted scope:** neutral reference review and role corrections only. Do not claim the existing alternative transaction mockups implement the client's requested model.
