export type Product = 'store' | 'market';

export const PRODUCT_ROLES = {
  store: [
    { role: 'Visitor / customer', responsibility: 'Browse the company catalogue, manage their own sample cart, orders and support requests.', boundary: 'Cannot create products, become a merchant or access staff tools.' },
    { role: 'C&B company staff', responsibility: 'Maintain C&B products, inventory, orders, fulfilment, editorial content and customer support.', boundary: 'Internal staff only. C&B Garage Custom Builds is the sole merchant; no independent seller onboarding.' },
    { role: 'C&B administrator', responsibility: 'Manage company settings and staff permissions; oversee catalogue, service and audit requirements.', boundary: 'Administrative views are local mockups, not authenticated backend access.' },
  ],
  market: [
    { role: 'Buyer', responsibility: 'Browse sample listings and seller profiles, save items and send general enquiries to sellers.', boundary: 'Cannot edit another seller’s listing, approve posts or access administrative records.' },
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

export type ScopeRow = { item: string; status: 'Proposed' | 'Designed' | 'Local demo' | 'Out of scope'; note: string };

/** Client's intended business model, stated neutrally as documented requirements. */
export const INTENDED_MODEL = {
  store: {
    name: 'Business one · Automotive lifestyle brand',
    summary: 'Automotive apparel, merchandise and parts sold by C&B Garage Custom Builds, inspired by the publicly observable Cerberus Collective retail model, with proposed promotional vehicle giveaways associated with merchandise purchases.',
  },
  market: {
    name: 'Business two · Canada-wide marketplace',
    summary: 'A Canada-wide marketplace where independent sellers propose items for prize draws involving numbered paid spots. This is the client’s intended concept; the prototype designs the general-purpose surfaces around it and does not represent the draw marketplace as complete.',
  },
} as const;

export const SCOPE: Record<Product, ScopeRow[]> = {
  store: [
    { item: 'Promotional vehicle giveaways associated with merchandise purchases', status: 'Proposed', note: 'Client objective. Documented as a requirement; regulated mechanics require independent legal review before design.' },
    { item: 'Brand storefront, catalogue, product detail, build showcase', status: 'Designed', note: 'Desktop, tablet, iOS and Android layouts with sample products and concept photography.' },
    { item: 'Customer account, orders, saved items, support, FAQ, policies', status: 'Designed', note: 'General-purpose customer surfaces; sample data only.' },
    { item: 'Merchandise cart and checkout walkthrough', status: 'Local demo', note: 'Ordinary physical goods, browser-only state. No payment is collected and no chance benefit is attached.' },
    { item: 'Company admin: catalogue, orders, content, support, permissions', status: 'Local demo', note: 'Frontend design concept. Not a backend, authentication or access-control implementation.' },
    { item: 'Entry allocation, giveaway entries, draws, winner selection, contest payments', status: 'Out of scope', note: 'Not designed or implemented in this prototype.' },
  ],
  market: [
    { item: 'Prize draws on independent-seller items with numbered paid spots', status: 'Proposed', note: 'Client’s intended concept. Documented as a requirement; not represented by the current prototype.' },
    { item: 'Browsing, search, province filters, listing and seller profiles', status: 'Designed', note: 'All 13 provinces and territories. Items show an illustrative seller-stated value.' },
    { item: 'Accounts, messages, help, safety, reporting, settings', status: 'Designed', note: 'General-purpose surfaces; sample people and listings are labelled.' },
    { item: 'Seller submission and admin content review', status: 'Local demo', note: 'Approve / reject listing content in browser storage. Not approval of a real draw.' },
    { item: 'Platform admin: users, sellers, categories, reports, verification', status: 'Local demo', note: 'Frontend design concept with illustrative data; no production security.' },
    { item: 'Spot purchase or reservation, draw mechanics, winners, payment processing', status: 'Out of scope', note: 'Not designed or implemented. Conventional purchase flows are also not provided.' },
  ],
};

export const LEGAL_QUESTIONS = [
  'Whether merchandise-associated vehicle giveaways constitute a lottery or contest under the Criminal Code (s. 206) and how a no-purchase entry route would need to operate.',
  'Provincial licensing or registration requirements for prize promotions and paid-spot draws, including Quebec (Régie des alcools, des courses et des jeux) obligations.',
  'Competition Act disclosure requirements for promotional contests (number and value of prizes, odds, allocation, skill-testing question).',
  'Whether a marketplace facilitating seller-run paid-spot draws requires a licence, and how responsibility is allocated between platform and sellers.',
  'Payment-processor acceptable-use policies for prize and draw-related transactions.',
  'Privacy obligations (PIPEDA, Quebec Law 25) and CASL consent for any participant data and promotional messaging.',
];
