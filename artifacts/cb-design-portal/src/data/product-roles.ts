export type Product = 'store' | 'market';

export const PRODUCT_ROLES = {
  store: [
    { role: 'Visitor / customer', responsibility: 'Browse the company catalogue, manage their own sample cart, orders and support requests.', boundary: 'Cannot create products, become a merchant or access staff tools.' },
    { role: 'C&B company staff', responsibility: 'Maintain C&B products, inventory, orders, fulfilment, editorial content and customer support.', boundary: 'Internal staff only. C&B Garage Custom Builds is the sole merchant; no independent seller onboarding.' },
    { role: 'C&B administrator', responsibility: 'Manage company settings and staff permissions; oversee catalogue, service and audit requirements.', boundary: 'Administrative views are local mockups, not authenticated backend access.' },
  ],
  market: [
    { role: 'Buyer', responsibility: 'Browse available sample listings, save items and contact sellers about their own enquiries.', boundary: 'Cannot edit another seller’s listing, approve posts or access administrative records.' },
    { role: 'Independent seller', responsibility: 'Create and revise their own listings, provide delivery information, submit for review and respond to buyer enquiries.', boundary: 'Cannot approve their own posts or manage another seller’s records. Available only in the marketplace.' },
    { role: 'Marketplace administrator', responsibility: 'Review seller submissions, approve or reject listings with reasons, handle reports and manage platform policy and staff permissions.', boundary: 'Must remain separate from seller ownership. Local demo controls do not provide production authorization.' },
  ],
} as const;

export const REFERENCE_REVIEW = [
  { title: 'Merchandise linked to advertised entries', evidence: 'The supplied Cerberus product screenshot places entry-award labels and a promotional multiplier beside merchandise prices. Public storefront and rules text also describe qualifying purchases receiving entries.', status: 'Observed advertising, not a tested allocation system.', url: 'https://www.cerberuscollective.com/' },
  { title: 'One-time quick-entry offers', evidence: 'The supplied screenshot and public Quick Entries collection show separately priced packs marketed around entries.', status: 'Reference description only. No pack purchase or allocation flow is implemented here.', url: 'https://www.cerberuscollective.com/collections/quickentries' },
  { title: 'Recurring membership offers', evidence: 'The membership screenshot and public Members page advertise recurring entry benefits and merchandise discounts.', status: 'No account, billing, cancellation or benefit delivery was tested; no subscription system is implemented here.', url: 'https://www.cerberuscollective.com/pages/members' },
  { title: 'Rules and marketing must be distinguished', evidence: 'The public CCG9 rules include no-purchase/no-improved-chances wording while describing qualifying purchases as one entry route. That wording must be reported alongside the promotional claims.', status: 'Neither the screenshot nor the rules page establishes actual compliance, equal treatment or legal authorization.', url: 'https://www.cerberuscollective.com/pages/contest-rules-ccg9' },
  { title: 'Numbered community allocations', evidence: 'The client-supplied Western Waffles image shows numbered participant allocations, requests for numbers and a visible “FULL” comment. The client describes these as paid spots on seller listings.', status: 'The image does not establish the price, complete rules, payment records, delivery arrangements or winner-selection method. Private participant identities are not republished.', url: null },
] as const;
