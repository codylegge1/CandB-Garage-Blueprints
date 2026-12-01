export const img = (n: string) => `${import.meta.env.BASE_URL}img/${n}`;

export const PROVINCES = [
  { code: 'AB', name: 'Alberta', fr: 'Alberta' },
  { code: 'BC', name: 'British Columbia', fr: 'Colombie-Britannique' },
  { code: 'MB', name: 'Manitoba', fr: 'Manitoba' },
  { code: 'NB', name: 'New Brunswick', fr: 'Nouveau-Brunswick' },
  { code: 'NL', name: 'Newfoundland and Labrador', fr: 'Terre-Neuve-et-Labrador' },
  { code: 'NS', name: 'Nova Scotia', fr: 'Nouvelle-Écosse' },
  { code: 'NT', name: 'Northwest Territories', fr: 'Territoires du Nord-Ouest' },
  { code: 'NU', name: 'Nunavut', fr: 'Nunavut' },
  { code: 'ON', name: 'Ontario', fr: 'Ontario' },
  { code: 'PE', name: 'Prince Edward Island', fr: 'Île-du-Prince-Édouard' },
  { code: 'QC', name: 'Quebec', fr: 'Québec' },
  { code: 'SK', name: 'Saskatchewan', fr: 'Saskatchewan' },
  { code: 'YT', name: 'Yukon', fr: 'Yukon' },
] as const;

export type Product = {
  id: string; name: string; cat: 'apparel' | 'parts' | 'accessories'; price: number; img: string;
  tag?: string; stock: 'In stock' | 'Low stock' | 'Made to order'; sizes?: string[]; colors?: string[]; fit?: string; desc: string;
};

export const PRODUCTS: Product[] = [
  { id: 'p1', name: 'Boost Gauge Heavyweight Hoodie', cat: 'apparel', price: 89.5, img: 'hoodie.jpg', tag: 'New drop', stock: 'In stock', sizes: ['S', 'M', 'L', 'XL', 'XXL'], colors: ['Charcoal', 'Bone'], desc: '480 gsm brushed fleece, embroidered badge, cut for shop-floor layers.' },
  { id: 'p2', name: 'Billet Hitch Pin Cap — 2.5 in', cat: 'parts', price: 64.0, img: 'billet-part.jpg', tag: 'Machined in-house', stock: 'Made to order', fit: 'Fits 2.5 in receivers. Verify against your hitch rating.', desc: '6061-T6 aluminum, type III hard anodized, copper-tone fasteners.' },
  { id: 'p3', name: 'Shop Snapback + Key Tag Set', cat: 'accessories', price: 42.75, img: 'cb-merch-studio-v3.jpg', stock: 'Low stock', colors: ['Black'], desc: 'Structured 6-panel, woven patch, stamped steel key tag.' },
  { id: 'p4', name: 'Crossed Wrench Work Tee', cat: 'apparel', price: 38.0, img: 'hoodie.jpg', stock: 'In stock', sizes: ['S', 'M', 'L', 'XL'], colors: ['Charcoal', 'Olive Drab', 'Bone'], desc: 'Garment-dyed 6.5 oz cotton, chest badge, back build-sheet print.' },
  { id: 'p5', name: 'Turbo Inlet Billet Cover', cat: 'parts', price: 129.0, img: 'build-detail.jpg', tag: 'Fitment check', stock: 'Made to order', fit: 'Fitment shown for demo platforms only — confirm with build team.', desc: 'Protective inlet cover machined to your compressor housing spec.' },
  { id: 'p6', name: 'Garage Enamel Pin Pack', cat: 'accessories', price: 18.25, img: 'merch.jpg', stock: 'In stock', desc: 'Three hard-enamel pins: badge, turbo, EST. 2026.' },
  { id: 'p7', name: 'Recovery Point Shackle Mount', cat: 'parts', price: 112.4, img: 'billet-part.jpg', stock: 'Low stock', fit: 'Bolt-on for 2 in receivers. Rated load to be certified pre-launch.', desc: 'Plate steel body, powder coat, copper-tone hardware.' },
  { id: 'p8', name: 'Northern Build Crew Jacket', cat: 'apparel', price: 164.0, img: 'hero-truck.jpg', tag: 'New drop', stock: 'In stock', sizes: ['M', 'L', 'XL'], colors: ['Charcoal'], desc: 'Waxed canvas shell, quilted lining, brass snaps.' },
];

export type Listing = {
  id: string; title: string; price: number; city: string; prov: string; cat: string; img: string;
  km?: number; year?: number; vin?: string; seller: string; verified: boolean; posted: string; cond: string; pickup: string; desc: string;
};

export const LISTINGS: Listing[] = [
  { id: 'l1', title: '2014 Ram 2500 Crew Cab 4x4 — 6.7L', price: 31850, city: 'Red Deer', prov: 'AB', cat: 'Trucks & Cars', img: 'cb-editorial-truck-v3.jpg', km: 214600, year: 2014, vin: '3C6UR5DL•••••4821', seller: 'Marlene T.', verified: true, posted: '2 h ago', cond: 'Used — good', pickup: 'Local pickup', desc: 'Recent injectors, two sets of tires. Maintenance records available to view in person.' },
  { id: 'l2', title: 'Utility trailer 5x10 with sled deck', price: 2475, city: 'Prince George', prov: 'BC', cat: 'Trailers', img: 'market-rural.jpg', seller: 'Dev K.', verified: true, posted: 'Yesterday', cond: 'Used — fair', pickup: 'Local pickup', desc: 'Tilt deck, new bearings 2025, registration transfer ready.' },
  { id: 'l3', title: 'Compressor housing + billet inlet', price: 640, city: 'Laval', prov: 'QC', cat: 'Auto Parts', img: 'build-detail.jpg', seller: 'Garage Lavoie', verified: false, posted: '3 d ago', cond: 'Used — like new', pickup: 'Shipping or pickup', desc: 'Pulled at 8,000 km. Annonce disponible en français.' },
  { id: 'l4', title: 'Machined hitch accessories (lot)', price: 155, city: 'Moncton', prov: 'NB', cat: 'Auto Parts', img: 'billet-part.jpg', seller: 'Ian R.', verified: true, posted: '5 h ago', cond: 'New', pickup: 'Shipping available', desc: 'Four pieces, never installed.' },
  { id: 'l5', title: '2009 Polaris RMK 800 snowmobile', price: 4900, city: 'Whitehorse', prov: 'YT', cat: 'ATVs & Snowmobiles', img: 'market-rural.jpg', km: 8930, year: 2009, seller: 'Aurora P.', verified: true, posted: '1 d ago', cond: 'Used — good', pickup: 'Local pickup', desc: 'Stored indoors. Meet at a public, well-lit location.' },
  { id: 'l6', title: 'Shop hoodie bundle, three sizes', price: 70, city: 'Halifax', prov: 'NS', cat: 'Collectibles', img: 'hoodie.jpg', seller: 'Bea M.', verified: false, posted: '6 d ago', cond: 'Used — good', pickup: 'Shipping available', desc: 'Washed once. Smoke-free home.' },
  { id: 'l7', title: 'Forest-green rolling tool cabinet, 7 drawer', price: 1180, city: 'Saskatoon', prov: 'SK', cat: 'Tools & Equipment', img: 'cb-tool-cabinet-v3.jpg', seller: 'Tom W.', verified: true, posted: '4 h ago', cond: 'Used — good', pickup: 'Local pickup', desc: 'Moving sale. Inspect before paying.' },
  { id: 'l8', title: '2018 Tacoma TRD Off-Road', price: 38990, city: 'Sudbury', prov: 'ON', cat: 'Trucks & Cars', img: 'hero-truck.jpg', km: 127300, year: 2018, vin: '5TFCZ5AN•••••0937', seller: 'Northshore Auto', verified: true, posted: '30 min ago', cond: 'Used — very good', pickup: 'Dealer lot', desc: 'Safety certified (demo). Carfax-style report placeholder.' },
];

export const MARKET_CATS = ['Trucks & Cars', 'Auto Parts', 'Motorcycles', 'RVs', 'ATVs & Snowmobiles', 'Trailers', 'Tools & Equipment', 'Electronics', 'Collectibles', 'Household', 'Other permitted'];

export const cad = (n: number) => n.toLocaleString('en-CA', { style: 'currency', currency: 'CAD', minimumFractionDigits: n % 1 ? 2 : 0 });

export const RESEARCH = [
  {
    name: 'Cerberus Collective', url: 'https://www.cerberuscollective.com/', role: 'Primary retail reference',
    observed: ['Visible product categories and new-drop merchandising on the public homepage', 'Product photography used as the primary sales surface', 'Selectable apparel sizes and colours with stock indications', 'Account, cart and search entry points in the header', 'Policy links (shipping, returns, privacy) in the footer'],
    note: 'Repeated text blocks in fetched markup likely reflect responsive desktop/mobile markup and are not evidence of visual duplication. Rendered homepage: strong automotive photography and bold italic hierarchy; promotional elements dominate the first viewport.',
    hypotheses: ['Separating parts fitment data from apparel sizing could reduce pre-purchase questions', 'A build-story layer may differentiate a workshop brand from merch-only stores', 'A product-led first viewport (recommendation for C&B) may shorten the path to catalogue'],
  },
  {
    name: 'Cerberus — product page & cart', url: 'https://www.cerberuscollective.com/products/dog-head-hoodie', role: 'Product detail / cart reference',
    observed: ['Front and back product photos, colour and size selection, size guide, quantity', 'Out-of-stock indicator and delivery estimate', 'Description and shipping content on the product page', 'One product page viewed stated packing in 2–3 business days while the English /policies/shipping-policy page stated 3–5; wording may vary by locale/page (a French policy uses generic processing wording). Recorded as an observed copy variation, not a service failure', 'Public empty /cart shows CAD subtotal, tax/shipping disclosure and terms acknowledgement'],
    note: 'Checkout was not exercised. A guessed /pages/faq URL returned 404; their actual FAQ route was not located, so no claim is made that it is broken.',
    hypotheses: ['Single-sourcing shipping timelines from policy data would prevent conflicting copy (applied in C&B design system)'],
  },
  {
    name: 'Kijiji — Safety at Kijiji', url: 'https://help.kijiji.ca/safety/safety-at-kijiji', role: 'Canadian classifieds',
    observed: ['Advises meeting in public, well-lit locations', 'Advises inspecting items before paying'],
    note: 'Supported by the search-index snippet; direct fetch redirected to a missing/private community page.',
    hypotheses: ['Surfacing safety guidance inline at the message and meet-up step may be more effective than a separate help page'],
  },
  {
    name: 'AutoTrader.ca — Fraud protection', url: 'https://www.autotrader.ca/FraudProtectionTips/', role: 'Vehicle classifieds',
    observed: ['Recommends local, in-person inspection', 'Cautions against common scam patterns'],
    note: 'Direct fetch returned 403; summary based on indexed official page content.',
    hypotheses: ['Pairing a VIN field with an inspection checklist could raise buyer confidence for vehicle listings'],
  },
  {
    name: 'AutoTrader.ca — Sell my car', url: 'https://www.autotrader.ca/sell-my-car/marketplace', role: 'Vehicle listing flow',
    note: 'Direct fetch returned 403; indexed official summary used.',
    observed: ['Listing creation supports VIN entry or manual vehicle fields', 'Ad listing presented as a structured flow'],
    hypotheses: ['VIN-first with a manual fallback suits older and imported vehicles common in rural markets'],
  },
  {
    name: 'Meta — Marketplace safety', url: 'https://www.meta.com/safety/scam-prevention/marketplace-safety/', role: 'Social marketplace',
    observed: ['Publishes public scam-prevention and safety policies'],
    note: 'Direct fetch returned 403; indexed official summary used. No signed-in Marketplace experience was inspected.',
    hypotheses: ['Verified-seller signals tied to an account history may reduce reliance on social profile trust'],
  },
  {
    name: 'eBay.ca — Local pickup', url: 'https://pages.ebay.ca/local-pickup', role: 'Conventional marketplace',
    observed: ['Supports online purchase with local collection', 'Postal-code / location search with pickup and radius filter', 'Contact-seller entry point', 'Post-purchase QR / 6-digit collection code at pickup'],
    hypotheses: ['A clear pickup-vs-ship choice per listing addresses remote and rural communities'],
  },
];
RESEARCH.splice(1, 0, {
  name: 'Cerberus — promotion-led home (third-party observation)', url: 'https://www.cerberuscollective.com/', role: 'Promotional model observation',
  observed: ['Large full-bleed vehicle story in the first viewport', 'Prominent promotion navigation alongside product collections', 'Editorial uppercase headlines and social proof', 'Publicly advertised membership and entry-pack style offers tied to purchases'],
  note: 'Described only as a sourced third-party observation. No revenue, profit or conversion figures were verified; vendor case studies (e.g. giveaway or inventory app vendors) are unaudited marketing claims. Retail design patterns are described; promotional mechanics are documented as client requirements for legal review, not copied.',
  hypotheses: ['A vehicle-story-led home can give the community real weight without tying it to merchandise sales', 'A build-led editorial presentation can carry brand energy into merchandise discovery'],
});
RESEARCH.push(
  {
    name: 'Competition Bureau — Promotional contests', url: 'https://competition-bureau.canada.ca/en/deceptive-marketing-practices/types-deceptive-marketing-practices/promotional-contests', role: 'Canadian regulator guidance',
    observed: ['Material contest disclosures should be accessible without a purchase or providing personal information', 'Other federal, provincial and Criminal Code requirements may still apply'],
    note: 'A no-purchase structure alone is not legal approval. Proposed C&B promotions require independent legal review.',
    hypotheses: ['Publishing a plain-language rules draft before any entry step supports transparent review'],
  },
  {
    name: 'OPC — Guidelines for obtaining meaningful consent', url: 'https://www.priv.gc.ca/en/privacy-topics/privacy-for-businesses/appropriate-handling-of-personal-information/collecting-personal-information-and-consent/consent/gl_omc_201805', role: 'Privacy regulator guidance',
    observed: ['Purposes should be understandable to individuals', 'Individuals should have a meaningful choice for collection or uses not integral to the service'],
    hypotheses: ['Marketing consent kept separate, optional and off by default in newsletter sign-up'],
  },
  {
    name: 'Competition Bureau — Drip pricing guidance', url: 'https://competition-bureau.canada.ca/en/deceptive-marketing-practices/drip-pricing', role: 'Price disclosure guidance',
    observed: ['Headline prices should be attainable; known mandatory fees belong in the displayed price'],
    note: 'Applied as a design principle only, not a compliance determination.',
    hypotheses: ['Marketplace shows item + stated delivery = known total before tax, $0 for local pickup, and labels unquoted transport as not a fixed delivered total'],
  },
  {
    name: 'Meta — Group admin tools (general)', url: 'https://www.facebook.com/help/436275657385753', role: 'Community moderation pattern',
    observed: ['General help content describes admin tools such as post approval queues'],
    note: 'General guidance only. The specific community group referenced by the client (Western Waffle House) could not be matched to verifiable public rules or identity; no claim is made about its rules, privacy setting or operating model.',
    hypotheses: ['A pre-publication approval queue fits a trusted community marketplace'],
  },
);
export const RESEARCH_REPORT = '/documents/cb-reference-research.html';
export const RESEARCH_DATE = 'December 1, 2026';
export const RESEARCH_LIMITS = [
  'Public pages only. No private analytics, accounts or transactions were tested.',
  'No conversion or traffic statistics are claimed for any competitor.',
  'Observations describe what was visible; hypotheses are design proposals requiring validation.',
  'Competitor imagery, text and branding were not copied. All imagery in this portal is original.',
  'No competitor financials (revenue, profit, conversion) were verified. Vendor claims are treated as unaudited.',
  'No access to private Facebook group rules. Operations described by the client were not independently verified.',
];

export const ASSUMPTIONS = [
  'Both businesses operate under the C&B Garage Custom Builds parent brand.',
  '"C&B Marketplace" is a proposed sub-name pending client approval.',
  'Business one (intended): automotive apparel, merchandise and parts, with proposed promotional vehicle giveaways associated with merchandise purchases.',
  'Business two (intended): a Canada-wide marketplace where independent sellers propose items for prize draws involving numbered paid spots.',
  'Prototypes design the general-purpose surfaces. Regulated features are documented as Proposed and Out of scope pending independent legal review.',
  'English-first launch with French-ready string architecture.',
  'All metrics, reviews, people, listings and imagery shown are illustrative samples or concept photography.',
];

export const DELIVERABLES = [
  { k: '01', t: 'Presentation portal', d: 'This environment — one place to review every artefact.', href: '/' },
  { k: '02', t: 'Store web prototype', d: 'Responsive storefront: catalogue to tracking.', href: '/preview/store/home' },
  { k: '03', t: 'Store app prototype', d: 'iOS / Android shopping app, native bottom nav.', href: '/viewer?b=store&d=iphone' },
  { k: '04', t: 'Marketplace web prototype', d: 'Discovery, listings, sell, messages, safety.', href: '/preview/market/home' },
  { k: '05', t: 'Marketplace app prototype', d: 'Mobile-first listing creation and messaging.', href: '/viewer?b=market&d=android' },
  { k: '06', t: 'Two admin dashboards', d: 'Operations for store and marketplace.', href: '/dashboards' },
  { k: '07', t: 'Brand identity', d: 'Original plus concepts A, B, C with applications.', href: '/brand' },
  { k: '08', t: 'Design system', d: 'Tokens, type, components and states.', href: '/design-system' },
  { k: '09', t: 'Flows & architecture', d: 'Buyer, seller, order, moderation diagrams.', href: '/flows' },
  { k: '10', t: 'Competitor research', d: 'Sourced, dated, observations vs hypotheses.', href: '/research' },
  { k: '11', t: 'PDF blueprints v1.3', d: 'Two design documents built from rendered screens.', href: '/documents' },
  { k: '12', t: 'Build showcase', d: 'Bay Build 01 product-discovery story.', href: '/preview/store/giveaway' },
  { k: '13', t: 'Content review loop', d: 'Seller submission, admin review, public feed (local demo).', href: '/preview/market-admin/moderation-queue' },
];

export const RECOMMENDATIONS = [
  'Lead the store with builds, not just merch — the workshop is the brand’s proof of authenticity.',
  'Obtain independent legal review of the proposed giveaway and paid-spot draw models before designing those modules.',
  'Publish marketplace listings only after admin content review, with seller profiles and delivery notes visible.',
  'Separate apparel sizing from parts fitment as distinct, structured data on product pages.',
  'Put marketplace safety guidance inside the flow (messages, meet-up, payment) rather than a separate page only.',
  'VIN-first vehicle listings with a manual fallback and metric (km) specifications.',
  'Province + city + radius discovery with a pickup / ship toggle for rural and northern buyers.',
  'Adopt the refined turbo icon and horizontal lockup for digital use; keep the original badge for apparel heritage.',
];

export const BLUEPRINT_OUTLINES = {
  automotive: ['C&B Garage Custom Builds', 'The client’s intended business', 'Proposed does not mean implemented', 'What the reference evidence supports', 'Keep objectives separate from interface proof', 'Refine the workshop identity', 'The original identity, developed for digital use', 'One coherent visual system', 'General navigation with a clear purpose', 'A general-purpose customer journey', 'A stronger desktop experience', 'Designed across tablet and mobile web', 'Product information that earns trust', 'A closer look at the item', 'An account for the company’s customers', 'Support is part of the product', 'A considered mobile application concept', 'Consistent purpose across mobile platforms', 'C&B is the only automotive merchant', 'Manage company content and service', 'Design the operator’s daily work', 'A role-aware administration interface', 'Catalogue and stock clarity', 'Canada-wide discovery, realistic regional questions', 'Accessible by design, verified before launch', 'Questions for independent Canadian review', 'A design portal, not a production platform', 'What remains before an approved build', 'Sources, scope and client review'],
  marketplace: ['C&B Garage Custom Builds', 'The client’s intended business', 'Proposed does not mean implemented', 'What the reference evidence supports', 'Keep objectives separate from interface proof', 'Refine the workshop identity', 'The original identity, developed for digital use', 'One coherent visual system', 'General navigation with a clear purpose', 'A general-purpose customer journey', 'A stronger desktop experience', 'Designed across tablet and mobile web', 'Item information with clear provenance', 'A closer look at the item', 'Seller identity in the general experience', 'Support is part of the product', 'A considered mobile application concept', 'Consistent purpose across mobile platforms', 'Buyers, independent sellers and administrators', 'Review item content without implementing a draw', 'Design the operator’s daily work', 'A role-aware administration interface', 'General content review and reasons', 'Canada-wide discovery, realistic regional questions', 'Accessible by design, verified before launch', 'Questions for independent Canadian review', 'A design portal, not a production platform', 'What remains before an approved build', 'Sources, scope and client review'],
};

export const STORE_SCREENS = ['splash', 'onboarding', 'home', 'shop', 'apparel', 'parts', 'accessories', 'search', 'product', 'cart', 'checkout', 'confirmation', 'login', 'account', 'orders', 'tracking', 'saved', 'notifications', 'about', 'journal', 'support', 'faq', 'shipping', 'legal', 'giveaway', 'build-gallery'] as const;
export const MARKET_SCREENS = ['splash', 'onboarding', 'register', 'home', 'browse', 'search', 'location', 'listing', 'vehicle', 'seller', 'saved', 'sell', 'preview', 'manage', 'messages', 'report', 'safety', 'help', 'notifications', 'profile', 'dashboard', 'settings'] as const;
export const STORE_ADMIN = ['Overview', 'Sales analytics', 'Products', 'Inventory', 'Orders', 'Customers', 'Discounts', 'Homepage CMS', 'App content', 'Shipping', 'Support', 'Reports', 'Permissions', 'Settings'];
export const MARKET_ADMIN = ['Overview', 'Users', 'Sellers', 'Listings', 'Categories', 'Reported', 'Moderation queue', 'Verification', 'Disputes', 'Support tickets', 'Content', 'Geography', 'Analytics', 'Permissions', 'Configuration'];
