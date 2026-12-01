import { chromium } from 'playwright';
import fs from 'node:fs/promises';
import path from 'node:path';
import { addRevisionPages, addRoleReviewPages, revisionCaptures } from './cb-blueprint-revision.mjs';
import { createDiscoveryPages, discoveryData, discoveryCaptures, discoveryCss } from './cb-discovery-content.mjs';

const root = path.resolve(import.meta.dirname, '../..');
process.chdir(root);
const out = path.join(root, 'generated-artifacts/cb-blueprints');
const pub = path.join(root, 'artifacts/cb-design-portal/public/documents');
await fs.mkdir(out, { recursive: true });
await fs.mkdir(pub, { recursive: true });
const browser = await chromium.launch({ executablePath: '/repl/tools/bin/chromium', headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage'] });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1.5 });
const base = process.env.CAPTURE_BASE || 'http://localhost:80';
let manifest;
try { manifest = JSON.parse(await fs.readFile(path.join(root, 'artifacts/cb-design-portal/src/data/capture-manifest.json'), 'utf8')); }
catch { throw new Error('The design capture manifest is required before generating the blueprints.'); }
if (!Array.isArray(manifest)) manifest = manifest.captures || manifest.screens || manifest.entries;
if (!Array.isArray(manifest) || !manifest.length) throw new Error('No capture entries supplied');
const selected = new Set([
  'store-web-home-desktop','store-web-home-tablet','store-web-home-mobile',
  'store-web-product-desktop','store-ios-home','store-android-home',
  'market-web-home-desktop','market-web-home-tablet','market-web-home-mobile',
  'market-web-listing-desktop','market-ios-home','market-android-home',
  'store-admin-overview','market-admin-overview','portal-brand','portal-design-system',
]);
manifest = manifest.filter(shot=>selected.has(shot.name));
manifest.push(...discoveryCaptures);
const captures = {};
for (const shot of manifest) {
  const target = path.join(out, `${shot.name}.jpg`);
  if (process.env.SKIP_CAPTURE === '1') {
    captures[shot.name] = { ...shot, file: target, data: `data:image/jpeg;base64,${(await fs.readFile(target)).toString('base64')}` };
    continue;
  }
  await page.setViewportSize({ width: shot.width || 1440, height: shot.height || 900 });
  const url = `${base}${shot.path}`;
  await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(1000);
  await page.screenshot({ path: target, type: 'jpeg', quality: 90, animations: 'disabled' });
  captures[shot.name] = { ...shot, file: target, data: `data:image/jpeg;base64,${(await fs.readFile(target)).toString('base64')}` };
  console.log(`Captured ${shot.name}: ${shot.path}`);
}
const esc = x => String(x).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const block = (title, text) => `<div class="block"><h3>${esc(title)}</h3><p>${esc(text)}</p></div>`;
const flow = steps => `<div class="flow">${steps.map((s,i)=>`<div><span>${String(i+1).padStart(2,'0')}</span><b>${esc(s)}</b></div>${i<steps.length-1?'<em>→</em>':''}`).join('')}</div>`;
const researchRegistry=JSON.parse(await fs.readFile('research/sources.json','utf8'));
const referenceKeys={
  automotive:['cerberus-home','members-review','quick-entries-review','ccg9-rules-review','contest-guidance','opc-consent'],
  marketplace:['meta-visibility','meta-admin','contest-guidance','opc-consent','drip-pricing','secondhand-safety'],
};
const sourcesFor=business=>referenceKeys[business].map((key,i)=>{
  const source=researchRegistry.find(s=>s.key===key);
  if(!source)throw new Error(`Missing research source ${key}`);
  return [`${business==='automotive'?'A':'M'}${i+1} — ${source.title} (${source.evidenceType})`,source.url];
});
const common = {
  brand: [
    ['Preserve recognition', 'The original circular badge, crossed tools and turbocharger communicate a workshop identity suited to apparel and vehicle culture. The supplied image is tall with substantial empty space; a close crop improves practical presentation without claiming to redesign the original artwork.'],
    ['Three preliminary directions', 'A — Refined Original retains the badge heritage. B — Premium Automotive explores a more distinctive performance-oriented wordmark. C — Modern Digital simplifies the identity for compact app and navigation use. Each direction is a client-review concept, not a final trademark or production vector master.'],
    ['Approval and production checks', 'Approve one direction before final artwork. Check small-size legibility, one-colour embroidery, screen printing, minimum clear space, light/dark reversals, social avatars, favicon and iOS/Android safe areas. Commission final vector refinement and trademark review before commercial manufacture.'],
  ],
  accessibility: [
    ['WCAG 2.2 AA design target', 'Use a minimum 4.5:1 contrast ratio for ordinary text and 3:1 for large text and meaningful interface boundaries. Provide visible keyboard focus, semantic headings, accessible names, persistent labels, useful error descriptions and logical reading order. Do not encode status through colour alone.'],
    ['Mobile and responsive behavior', 'Use touch targets at least 24 × 24 CSS pixels for the WCAG minimum, preferably 44 × 44 or larger for primary controls. Respect text scaling, reduced motion and keyboard access. Test reflow at narrow widths, zoom, long French strings, screen readers and switch input.'],
    ['Validation before production', 'This is a design target, not an accessibility certification. Schedule contrast measurement, keyboard-only testing, VoiceOver/TalkBack and desktop screen-reader checks with representative users. Preserve cart/listing drafts through recoverable errors and announce important state changes appropriately.'],
  ],
  architecture: [
    ['Current presentation architecture', 'React, TypeScript, Tailwind, reusable components, CSS tokens and local mock data power the client presentation. Navigation and local-state interactions demonstrate intended behavior. There is no production database, authentication, payment service, live messaging or notification delivery.'],
    ['Future product architecture', 'Separate the public storefront or marketplace, cross-platform mobile client and staff console while sharing domain contracts and approved design tokens. A future service layer would enforce ownership and roles, validate input and store catalogue/listing records, with object storage for media and a search index where justified.'],
    ['Implementation decision gates', 'Confirm operating policies before choosing vendors. Future authentication should use a managed identity provider, payments a supported physical-goods provider, and media a secure storage service. Specify auditing, retention, backups, rate limits, observability and test coverage as production requirements—not claims about this prototype.'],
  ],
  regulatory: [
    ['Review scope versus retained alternatives', 'The current update supplies neutral reference review and role corrections. The client’s intended model is purchase-linked giveaways and paid-spot listings. Existing free-entry and fixed-price screens are alternative mockups, not that business model. No promotion, transaction or entry is live.'],
    ['Strict exclusions and legal dependency', 'No paid raffles, ticket purchases, entry packs, purchase-linked entries, multipliers, paid numbered slots, sellout-triggered draws or automated winner allocation are included. No-purchase wording alone does not establish legality; qualified Canadian review of the actual proposal and eligible jurisdictions is required before launch.'],
    ['Other launch dependencies', 'Review applicable privacy, consumer protection, marketing consent, product safety, tax and French-language obligations with qualified advisers. Confirm refund/dispute ownership, prohibited items, retention periods, support escalation and the legal entity before drafting final policies. Sample interface copy is not legal advice.'],
  ],
  roadmap: [
    ['01 — Approve the product', 'Approve the parent name, marketplace sub-brand, one logo direction, product/category scope, information architecture, customer journeys and accessibility requirements. Provide real catalogue data, photography, fitment sources and operating policies.'],
    ['02 — Validate the experience', 'Run moderated usability studies on search, item detail, size/fitment, checkout or listing creation, messaging and reporting. Include French-speaking participants, rural/remote users and people using assistive technology. Record findings and acceptance criteria before production estimation.'],
    ['03 — Build, pilot, expand', 'Implement the approved service contracts and managed integrations, then validate access control, transactions, failure recovery, moderation and operational training. Pilot within actual support capacity and expand after measuring real search success, fulfillment or listing quality. No development pricing is included.'],
  ],
};
const auto = {
  name:'Automotive & Vehicle Community', subtitle:'Website & mobile application design blueprint', accent:'#b45332',
  summary:[
    ['Company-only selling', 'C&B Garage Custom Builds is the sole automotive merchant. Customers shop company products; internal staff manage catalogue, stock, orders, fulfilment and support. The intended purchase-linked giveaway model is documented descriptively, not implemented; the free-entry screens are retained alternatives.'],
    ['The audience', 'Truck owners, custom-build enthusiasts, off-road and motorsport communities need both emotional brand connection and precise buying information. Apparel shoppers need clear sizing and fabric detail; parts buyers need explicit vehicle compatibility and installation information.'],
    ['What this package proves', 'The rendered prototype demonstrates the intended visual language, navigation, product discovery, mobile interaction and operator experience. All products, reviews, prices, order examples and analytics are illustrative. Real inventory, taxes, shipping coverage and policies remain client decisions.'],
  ],
  research:[
    ['Observed brand and retail structure', 'Cerberus combines a vehicle-led homepage and promotional messaging with a conventional product catalogue, variants and mobile-app marketing. Its paid/promotional offerings are described neutrally in the companion report, not copied into C&B. These are public-page observations, not conversion evidence. [A1–A3]'],
    ['Policy differences, not service accusations', 'The captured English shipping page gives a typical 3–5-business-day dispatch window and peak-period exception; the French page uses open-ended processing wording. The later fetched exchange policy is more specific than an older indexed summary. Actual service performance was not measured. [A6; full report]'],
    ['A distinct C&B recommendation', 'Use original build storytelling, independently valuable merchandise and an explicitly separate free-entry concept. Preserve product fitment, sizing and customer service. No audited competitor revenue or profit was found; no uplift, prize-funding model or legal approval is inferred.'],
  ],
  ia:['Home / Vehicle showcase / Free-entry concept','Shop / Apparel / Parts / Product detail','Independent cart / Demo checkout / Confirmation','Account / Orders / Saved / Build gallery','Proposed disclosures / Support / Policies'],
  journey:['Discover','Filter','Confirm fitment','Choose variant','Review cart','Demo checkout'],
  mobile:['Home','Shop','Saved','Cart','Account'],
  detail:[
    ['Product information hierarchy', 'Keep the product name, illustrative CAD price, stock, variant selection and primary action together. Apparel exposes a size guide and fabric/care information; parts expose year/make/model compatibility, part number, dimensions and installation guidance. Never imply a fitment check is verified without authoritative catalogue data.'],
    ['Confidence at the decision point', 'Show shipping assumptions, returns eligibility and relevant support near the action. Alternate images and labelled sample reviews help demonstrate the information model. Preserve variant and quantity selections when users open guides or return from the cart.'],
    ['Failure and edge states', 'Specify unavailable sizes, incompatible vehicles, insufficient stock, empty results and network/payment errors for production. A rejected payment must not create duplicate orders. The current local prototype only simulates the journey and never collects real card data.'],
  ],
  operations:[
    ['Daily commerce operations', 'The console concept organizes sales overview, orders, products, SKU inventory, customers, coupons, shipping and support. Product templates must separate apparel variants from vehicle-part fitment. Every displayed total and order is demonstration data, not actual C&B performance.'],
    ['Content and reporting', 'Homepage and application content, editorial stories, reports and business settings belong to the same operational system. Future analytics should measure search success, out-of-stock frequency, fitment-related returns and fulfillment time using real baselines after launch.'],
    ['Permissions and accountability', 'Proposed staff roles: owner, catalogue manager, fulfillment specialist, support agent and analyst. Apply least privilege, administrator MFA and auditable adjustments in production. Restrict refunds, stock changes and permission edits; never store raw card details.'],
  ],
};
const market = {
  name:'Canadian Marketplace', subtitle:'Website & mobile application design blueprint', accent:'#16756a',
  summary:[
    ['Buyer, independent seller and platform administrator', 'The marketplace has independent sellers in addition to buyers and platform admins. Sellers own listing submissions; admins control publication. The client’s intended paid-spot listings are documented descriptively, not implemented. Fixed-price screens are retained alternative demonstrations.'],
    ['The audience', 'Private sellers, vehicle enthusiasts, buyers of used tools and equipment, and everyday Canadian households need relevant local discovery, transparent item details and safe communication. Begin with strong automotive categories while keeping a scalable structure for broader goods.'],
    ['What this package demonstrates', 'Discovery, location filters, fixed-price detail, delivery disclosure and a shared local seller/admin/public approval workflow use sample data. The browser demo does not verify identities, guarantee items, provide escrow, take payment, send messages or enforce production access control.'],
  ],
  research:[
    ['Exact group remains unverified', 'The Western Waffle House group URL and user-described operating model could not be independently verified from matching public rules. No claim is made that the group is private or follows a particular payment procedure. Similar-name groups and restaurant results were excluded.'],
    ['General moderation is separately supported', 'Meta documentation describes group visibility and Admin Assist review tools. This supports approval queues as a recognizable pattern, not a statement about the named group. The proposed C&B queue uses fixed-price goods only. [M1–M2]'],
    ['Delivery and safety context', 'Canadian public guidance supports clear price information and warns about unexpected fees. The design shows known delivered totals or explicitly unquoted transport, with category-specific goods information and reporting. These are design recommendations, not guaranteed fraud prevention or a complete legal review. [M3–M5]'],
  ],
  ia:['Explore / Categories / Location / Search','Listing details / Seller profile / Saved','Sell / Photos / Preview / Manage listings','Messages / Reports / Safety centre','Profile / Settings / Help / Staff moderation'],
  journey:['Choose location','Search & filter','Inspect listing','Review seller','Message safely','Arrange inspection'],
  mobile:['Explore','Saved','Sell','Messages','Profile'],
  detail:[
    ['Category-specific listing truth', 'Vehicles need year, make, model, kilometres, transmission, drivetrain, condition and ownership/history disclosures. Parts need part number, compatibility and quantity. General goods need condition, dimensions and pickup/shipping. Fields are seller-provided unless an actual verified source is identified.'],
    ['Seller and delivery context', 'Show approximate city/province, fixed CAD price, approval status and delivery responsibility. If delivery is mandatory and known, prominently show the combined total and breakdown. If transport is unquoted, explicitly say the price is not a delivered total. A badge cannot prove condition, ownership or safety.'],
    ['Trust and reporting', 'Keep report, block and safe-meeting guidance accessible from listing and messaging. Recommend independent vehicle inspection and title/lien checks. Add review reasons, appeal paths and human moderation to the future service; local prototype actions are illustrative only.'],
  ],
  operations:[
    ['Marketplace operator coverage', 'The console concept covers platform overview, users, sellers, listings, categories, reported items, moderation, verification, disputes, support, content and geographic activity. All counts and records are illustrative; verified badges in mockups are not actual checks.'],
    ['Connected approval lifecycle', 'The local demonstration shares submitted listings between seller management, administrator queue and public discovery. Valid approved items become public; rejected items have reasons; substantive edits return to review. Pending/rejected items are unavailable. Production still needs server-side authorization, history and appeal handling.'],
    ['Permissions and measurement', 'Proposed roles: owner, moderator, trust-and-safety reviewer, support and read-only analyst. Restrict identity documents and sensitive disputes. Measure real listing completion, stale items, report response times and regional search coverage only after launch.'],
  ],
};

function selectCapture(business, pattern) {
  const list = Object.values(captures);
  return list.find(c=>c.business===business && pattern.test(`${c.name} ${c.path}`))
    || list.find(c=>pattern.test(`${c.name} ${c.path}`) && new RegExp(business).test(`${c.name} ${c.path}`));
}
function imagePage(capture, annotations) {
  if (!capture) throw new Error('Missing required screenshot for document');
  const mobile = capture.width < 600;
  return `<div class="showcase ${mobile?'mobile':''}"><div class="device"><img src="${capture.data}"/></div><aside>${annotations.map(x=>block(...x)).join('')}<small>Rendered prototype capture • ${capture.width} × ${capture.height}<br/>${esc(capture.path)}<br/>Illustrative data / client review</small></aside></div>`;
}
function createPages(business, d) {
  const cap = pattern=>selectCapture(business,pattern);
  const any = Object.values(captures);
  const brand = any.find(c=>/brand/i.test(c.name+' '+c.path));
  const system = any.find(c=>/design-system|tokens/i.test(c.name+' '+c.path));
  const desk = cap(/desktop|home|storefront/);
  const mobile = cap(/ios-home/);
  const android = cap(/android/);
  const admin = cap(/admin|dashboard/);
  const detail = cap(/detail|product|listing/);
  const b = entries=>`<div class="blocks">${entries.map(x=>block(...x)).join('')}</div>`;
  const pages = [];
  const add=(title,kicker,html)=>pages.push({title,kicker,html});
  add('Reference clarity. Correct product roles.','DESIGN REVIEW / 01 DECEMBER 2026',`<div class="cover"><p>C&B GARAGE<br/>CUSTOM BUILDS</p><h2>${d.name}</h2><h3>${d.subtitle}</h3><div class="cover-rule"></div><p>Prepared for C&B Garage Custom Builds<br/>Prepared by QuickGrowth.AI<br/>Version 1.2 · Reference review & role architecture</p><strong>RETAINED TRANSACTION SCREENS ARE ALTERNATIVES · NOT PAID-ENTRY SYSTEMS</strong></div>`);
  add('Inside this blueprint','CONTENTS',`<div class="toc">${['Reference clarification & evidence limits','Company / buyer / seller / admin roles','Executive summary & audience','Research & competitive benchmarks',business==='automotive'?'Retained free-entry alternative':'Retained fixed-price alternative','Brand identity & design foundations','Information architecture & core journeys','Responsive website experience','Product or listing detail','Mobile application concepts','Customer & seller service','Administration & operating model','Accessibility & Canadian localization','Technical direction & scope boundaries'].map((t,i)=>`<div><span>${String(i+1).padStart(2,'0')}</span><b>${t}</b></div>`).join('')}</div><p class="note">Version 1.2 clarifies the requested reference model and product roles using 32 cited public sources plus client images. All transaction screens shown are retained alternatives. No paid-entry/spot or winner-selection system is delivered.</p>`);
  addRoleReviewPages({add,blocks:b});
  add('One brand. A clear product purpose.','EXECUTIVE SUMMARY',b(d.summary));
  add('What the research actually shows','RESEARCH & EVIDENCE',b(d.research));
  addRevisionPages({business,add,cap,imagePage,blocks:b,flow});
  add('Observations without operational assumptions','REFERENCE COMPARISON',`<table><tr><th>Reference</th><th>Observed evidence / limit</th><th>Interpretation boundary</th></tr><tr><td>Cerberus public store</td><td>Purchase-linked entry advertising, quick-entry packs and memberships</td><td>Entry-led reference acknowledged; no paid-chance system designed here</td></tr><tr><td>CCG9 published rules</td><td>No-purchase wording alongside a qualifying-purchase entry route</td><td>Stated terms, not independently verified compliance</td></tr><tr><td>Western Waffles image</td><td>Numbered allocations and number requests; client describes paid spots</td><td>Price, complete rules, payments and winner method not established by image</td></tr><tr><td>General Meta help</td><td>Visibility and moderation tooling, not target-group procedures</td><td>No attribution of specific group practices</td></tr><tr><td>C&B role architecture</td><td>Client: company-only automotive merchant; marketplace buyers/sellers/admins</td><td>Role-corrected local concepts, not authenticated backends</td></tr></table><p class="note">Review date: 1 December 2026. The companion report has 32 cited public sources plus separate client-image observations. No private financials, real transactions or actual winner verification were accessed.</p>`);
  add('Keep the workshop in the identity','BRAND STRATEGY',b(common.brand));
  add('Explore the identity in context','PRELIMINARY LOGO DIRECTIONS',imagePage(brand,[['Original plus three directions','Compare the supplied badge with Refined Original, Premium Automotive and Modern Digital concepts in the portal. All marks are preliminary and require written client approval.'],['Applications','Evaluate monochrome and colour, light and dark surfaces, compact symbols, app icons, apparel and social avatars. Do not use a concept as final production artwork without vector and reproduction checks.']]));
  add('A reusable visual language','DESIGN FOUNDATIONS',imagePage(system,[['Shared foundations','Use one consistent spacing scale, typography hierarchy, focus treatment, input behavior and status vocabulary across both products. Distinct product accents should preserve the parent-brand relationship.'],['Component states','Specify default, hover, focus, disabled, loading, empty, error and success. Stock, moderation and verification statuses need text labels, not colour alone.'],['Responsive contract','Proposed breakpoints: 390 mobile, 768 tablet, 1024 compact desktop and 1440 wide desktop. Validate actual content reflow rather than relying on device labels alone.']]));
  add('Every destination has a purpose','INFORMATION ARCHITECTURE',flow(d.ia)+b([['Global utilities','Keep search, saved items, account and primary transaction/contact actions predictable. Browsing should not require account creation. Support, privacy and policy routes remain reachable from every major context.'],['Navigation and state','Return users to their previous filters and selected item. Preserve drafts and local demo cart state where implemented; future production persistence needs explicit acceptance criteria. Use helpful empty states and clear next actions.']]));
  add('From discovery to an informed action','PRIMARY USER JOURNEY',flow(d.journey)+b([['Decision points','The journey should answer what the item is, whether it fits the buyer’s needs, what it costs in CAD, where it is available and what happens next. Keep supporting details near the relevant action rather than hiding them in a general help page.'],['Recovery paths','Allow users to revise filters, back out of a form, remove saved items and correct invalid inputs without starting over. Error and cancellation paths are part of the design contract, not optional polish.']]));
  add('A recognisable web experience','DESKTOP WEBSITE CONCEPT',imagePage(desk,[['Primary hierarchy','Original imagery and clear task entry points establish the brand while keeping ordinary product or listing discovery prominent.'],['Interaction model','Navigation, sample item detail, filters and local demo actions can be explored in the portal. The presentation is not a live store or marketplace.'],['Review prompt','Confirm that a first-time visitor understands the product, the main next action and the relationship between the two businesses.']]));
  add('Details that support the decision',business==='automotive'?'PRODUCT EXPERIENCE':'LISTING EXPERIENCE',b(d.detail));
  add('A closer look at the item','DETAIL INTERFACE',imagePage(detail,[['Information before commitment','Item imagery, meaningful specifications and price support an informed decision. The adjacent action should never imply verified compatibility or ownership without evidence.'],['Trust-critical copy','Identify sample reviews, seller data, stock and delivery estimates as illustrative. Keep return, safety or support guidance relevant to the item.']]));
  add(business==='automotive'?'A deliberate checkout concept':'A seller journey with clear states',business==='automotive'?'CART & DEMONSTRATION CHECKOUT':'SELLER WORKFLOW',flow(business==='automotive'?['Review items','Edit quantity','Delivery details','Review totals','Simulate confirmation']:['Choose category','Add details','Add photos','Preview','Submit for review'])+b(business==='automotive'?[
    ['Cart and totals','Show selected size/colour or fitment, quantity, item subtotal and removal controls. Separate tax, shipping and total. Product amounts are sample CAD prices, not development pricing or a final commercial offer.'],
    ['No real payment collection','The demo confirms the interaction only. Do not enter real card information or personal delivery data. Production needs address validation, provincial tax treatment, shipping rates, guest checkout and idempotent provider integration.'],
    ['After the order','A confirmation links to receipt, tracking and support; it explicitly gives no giveaway entries or purchase advantage. Future fulfillment must use authoritative carrier status and explain delays without unsupported delivery promises.'],
  ]:[
    ['Draft to listing','Use category-specific required fields, fixed CAD price, condition, province/city, postal-code validation and delivery method. Photo selection is a demonstration; future uploads need validation, compression and secure storage.'],
    ['Preview before submission','Let sellers check fixed price, known delivery total or unquoted transport, and approximate location. Submit for review rather than directly publishing. Only an approved listing may become publicly available or be marked sold.'],
    ['Local approval demonstration','The seller, queue and public feed share browser-local demo records. Administrators approve valid data or reject with a reason; edits return to review. Production requires server-side authorization, durable records and appeals.'],
  ]));
  add('Designed for one-handed use','iPHONE APPLICATION CONCEPT',imagePage(mobile,[['Dedicated mobile navigation',`Native-style destinations: ${d.mobile.join(', ')}. Screens prioritize touch, concise context and reachable primary actions rather than merely shrinking desktop navigation.`],['Device presentation','This is an interactive web-based app concept, not an installed or shipped iOS application. Validate safe areas, keyboard behavior, dynamic text and VoiceOver during future native development.']]));
  add('One product, two mobile platforms','ANDROID APPLICATION CONCEPT',imagePage(android || mobile,[['Shared experience, native expectations','Keep information architecture consistent while respecting Android back behavior, system insets, TalkBack and Material conventions in production. iOS and Android share product requirements, not necessarily every visual control.'],['Notifications and permissions','Show notification and photo-access contexts only when useful. Future transactional updates and marketing preferences require separate consent. The prototype sends no notifications and requests no production permissions.']]));
  add('Accounts that support the task','CUSTOMER & SERVICE EXPERIENCE',b(business==='automotive'?[
    ['Customer account','Demonstrate registration/login, profile, saved items, order history, order details and tracking. No account is actually created; use clearly labelled sample identities and avoid collecting real passwords.'],
    ['Support and community','Provide company story, workshop/build editorial, contact, FAQ, sizing, shipping/returns, privacy and legal destinations. Reviews and social content are illustrative; real customer permission and provenance will be needed before launch.'],
    ['Onboarding and service recovery','Browsing remains available to guests. Onboarding introduces value without blocking shopping. Provide empty saved/cart views, unavailable-item messaging and return/support escalation. Confirm production support ownership and response promises.'],
  ]:[
    ['Buyer and seller account','Demonstrate profile, saved listings, own listings, settings and notifications. Verification status must state exactly which attribute was checked; it cannot establish item ownership or condition. No real account is created.'],
    ['Communication','Simulated conversations illustrate item context, message composition and report/block entry points. They do not contact sellers. Future messaging needs abuse controls, privacy protections, retention, delivery states and escalation.'],
    ['Safety centre','Encourage public meeting places, inspection before payment and caution with external payment links. Vehicle buyers should arrange independent inspection and relevant title/lien checks. Avoid promises that moderation or verification eliminates fraud.'],
  ]));
  add('An operating model, not just a front end','ADMINISTRATION REQUIREMENTS',b(d.operations));
  add('The system behind the experience','DASHBOARD INTERFACE',imagePage(admin,[['Illustrative figures only','All metrics, records and status labels demonstrate presentation and workflow. They are not business results, real orders, verified users or live moderation cases.'],['Operator usability','Prioritize status, next action, useful filtering and role-appropriate visibility. Approve the daily operating workflow with the people who will use it.'],['Future controls','Production must enforce access control on the server and record sensitive changes. Hiding a control in the interface is not authorization.']]));
  add('Canada-first, not Canada-labelled','LOCALIZATION & REGIONAL COVERAGE',b([
    ['All thirteen jurisdictions','Alberta, British Columbia, Manitoba, New Brunswick, Newfoundland and Labrador, Nova Scotia, Ontario, Prince Edward Island, Quebec, Saskatchewan, Northwest Territories, Nunavut and Yukon. Offer Canada-wide discovery and manual location selection without requiring precise GPS.'],
    ['Formats and language','Use CAD, kilometres, Canadian address fields and postal-code patterns such as A1A 1A1. French readiness means externalized interface strings, space for longer copy, localized validation and content workflows—not a claim that the current prototype is fully translated. Review Quebec obligations separately.'],
    ['Remote and rural communities','Distinguish local pickup, local delivery, parcel shipping and buyer-arranged transport. Approximate location protects private addresses. Compress images, preserve drafts and design recoverable errors for intermittent connections. Do not promise nationwide shipping coverage without operational confirmation.'],
  ]));
  add('Accessible by design, verified before launch','ACCESSIBILITY & RESPONSIVE STRATEGY',b(common.accessibility));
  add('A prototype today. An approved system next.','TECHNICAL DIRECTION',b(common.architecture));
  add('A staged path to production','FUTURE ROADMAP',b(common.roadmap));
  add('Boundaries that remain explicit','REGULATORY DEPENDENCIES & EXCLUSIONS',b(common.regulatory));
  add('Evidence, assumptions and review','SELECTED SOURCES & ROLE-REVIEW LIMITS',`<div class="references">${sourcesFor(business).map(([label,url])=>`<p><b>${esc(label)}</b><br/><a href="${url}">${url}</a></p>`).join('')}</div><div class="final-note"><b>Accessed / searched: 1 December 2026.</b> The companion report provides 32 cited public sources and a separate review of the five client screenshots. Refreshed Cerberus Members, Quick Entries and CCG9 rules pages are linked there. No real purchase, native binary, private analytics, actual winner or accessibility certification was tested.<br/><br/><b>This revision:</b> reference observations, explicit distinction from retained alternatives, company-only automotive selling, and marketplace buyer/seller/admin responsibilities. It does not deliver a production backend, paid-entry/spot transactions or winner selection. Sample policies and operational promises remain provisional.</div>`);
  return pages;
}
const css = `
@page{size:1280px 900px;margin:0}
*{box-sizing:border-box}body{margin:0;font-family:Arial,Helvetica,sans-serif;color:#202625;background:#fff;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.page{width:1280px;height:900px;page-break-after:always;padding:42px 64px 55px;position:relative;overflow:hidden;background:#f8f8f4}
.page:last-child{page-break-after:auto}.top{display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #d4d8d1;padding-bottom:17px;font-size:13px;letter-spacing:1.3px}.agency{font-size:22px;font-weight:800;letter-spacing:-1px}.agency span{color:var(--accent)}
.kicker{font-size:12px;letter-spacing:2px;color:var(--accent);font-weight:800;margin:35px 0 12px}h1{font-size:40px;letter-spacing:-1.7px;line-height:1.1;margin:0 0 30px;max-width:1080px}h3{font-size:20px;letter-spacing:-.5px;margin:0 0 14px}p{font-size:17px;line-height:1.65;margin:0}.footer{position:absolute;bottom:26px;left:64px;right:64px;border-top:1px solid #d4d8d1;display:flex;justify-content:space-between;padding-top:13px;font-size:11px;color:#65716b}.blocks{display:grid;gap:20px}.block{background:#fff;border:1px solid #dee1da;border-radius:12px;padding:23px 26px}.block h3{color:var(--accent)}.blocks>.block{min-height:147px}.cover{padding-top:10px}.cover>p:first-child{font-weight:800;font-size:20px;line-height:1.3;letter-spacing:2px}.cover h2{font-size:76px;letter-spacing:-4px;margin:36px 0 10px;max-width:1000px;line-height:1.05}.cover h3{font-size:26px;font-weight:400;color:#637068;margin:0}.cover-rule{height:7px;width:90px;background:var(--accent);margin:31px 0}.cover strong{display:block;font-size:12px;letter-spacing:1.6px;margin-top:26px;color:var(--accent)}.toc{display:grid;grid-template-columns:1fr 1fr;gap:15px 32px;margin-top:35px}.toc>div{padding:17px 0;border-bottom:1px solid #d4d8d1;font-size:17px;display:flex;gap:20px}.toc span{color:var(--accent)}.note{font-size:15px;line-height:1.6;margin-top:30px;color:#667169}.flow{display:flex;gap:9px;align-items:center;margin:30px 0 34px}.flow>div{flex:1;background:#222e29;color:#fff;border-radius:8px;padding:22px 14px;min-height:108px}.flow span{display:block;color:#bfd0bd;font-size:12px;margin-bottom:12px}.flow b{font-size:15px;line-height:1.4}.flow em{font-style:normal;color:var(--accent)}table{border-collapse:collapse;width:100%;font-size:16px;line-height:1.55}th{text-align:left;background:#23312b;color:white;font-size:13px;letter-spacing:.5px}td,th{padding:19px;border-bottom:1px solid #d4d8d1}td{background:#fff}td:first-child{font-weight:700;width:19%}td:nth-child(2){width:40%}.showcase{display:flex;align-items:flex-start;gap:28px;height:600px}.device{background:#222b26;border:7px solid #222b26;border-radius:12px;overflow:hidden;width:790px;flex-shrink:0;box-shadow:0 12px 30px #1a251414}.device img{display:block;width:100%;height:auto}.showcase aside{flex:1}.showcase .block{padding:17px 20px;margin-bottom:14px}.showcase h3{font-size:17px;margin-bottom:9px}.showcase p{font-size:14px;line-height:1.6}.showcase small{font-size:10px;line-height:1.6;color:#667169}.showcase.mobile{justify-content:center;gap:65px}.mobile .device{width:260px;border-width:9px;border-radius:30px}.mobile aside{max-width:580px}.mobile .block{padding:24px}.mobile p{font-size:17px}.mobile h3{font-size:21px}.references{display:grid;grid-template-columns:1fr 1fr;gap:14px 32px}.references p{font-size:13px;line-height:1.65;overflow-wrap:anywhere}.references a{color:var(--accent)}.final-note{margin-top:26px;padding:24px;background:white;border:1px solid #dee1da;font-size:14px;line-height:1.65}
`;
const compactCss = '.flow + .blocks{gap:14px}.flow + .blocks>.block{min-height:0;padding:18px 24px}.flow + .blocks p{font-size:16px}.roles td,.roles th{padding:12px;font-size:15px;line-height:1.4}';
for (const [business, data] of Object.entries(discoveryData)) {
  const coverFile=business==='automotive'?'cb-editorial-truck-v3.jpg':'cb-tool-cabinet-v3.jpg';
  const coverImage=`data:image/jpeg;base64,${(await fs.readFile(path.join(root,'artifacts/cb-design-portal/public/img',coverFile))).toString('base64')}`;
  const markImage=`data:image/svg+xml;base64,${(await fs.readFile(path.join(root,'artifacts/cb-design-portal/public/img/cb-turbo-refined.svg'))).toString('base64')}`;
  const pages = createDiscoveryPages({business,captures,selectCapture,imagePage,blocks:entries=>`<div class="blocks">${entries.map(x=>block(...x)).join('')}</div>`,flow,esc,sourcesFor,coverImage,markImage});
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>C&B ${data.name} Blueprint</title><style>:root{--accent:${data.accent}}${css}${compactCss}${discoveryCss}</style></head><body>${pages.map((s,i)=>`<section class="page"><header class="top"><div class="agency">QuickGrowth<span>.AI</span></div><div>C&B GARAGE CUSTOM BUILDS / ${data.name.toUpperCase()}</div></header><div class="kicker">${s.kicker}</div><h1>${esc(s.title)}</h1>${s.html}<footer class="footer"><span>DESIGN DISCOVERY · VERSION 1.3 · 01 DEC 2026 · SAMPLE DATA · PRELIMINARY CONCEPTS</span><span>${String(i+1).padStart(2,'0')} / ${pages.length}</span></footer></section>`).join('')}</body></html>`;
  const htmlPath = path.join(out,`${business}-blueprint.html`);
  await fs.writeFile(htmlPath,html);
  await page.setViewportSize({width:1280,height:900});
  await page.goto(`file://${htmlPath}`, {waitUntil:'load'});
  const overflow = await page.evaluate(()=>[...document.querySelectorAll('.page')].map((el,i)=>({page:i+1,bottom:Math.max(...[...el.children].filter(c=>!c.classList.contains('footer')).map(c=>c.getBoundingClientRect().bottom))-el.getBoundingClientRect().top})).filter(x=>x.bottom>825));
  if (overflow.length) throw new Error(`PDF layout overflow: ${business} ${JSON.stringify(overflow)}`);
  await page.pdf({path:path.join(pub,`cb-${business}-blueprint.pdf`),width:'1280px',height:'900px',printBackground:true,preferCSSPageSize:true});
  await page.screenshot({path:path.join(out,`${business}-cover.jpg`),type:'jpeg',quality:90});
  console.log(`Generated ${business}: ${pages.length} pages`);
}
await fs.writeFile(path.join(out,'capture-index.json'),JSON.stringify(Object.values(captures).map(({data,...s})=>s),null,2));
await browser.close();
