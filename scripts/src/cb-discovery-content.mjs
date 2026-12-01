export const discoveryCaptures = [
  {name:'discovery-store-account',path:'/preview/store/account',width:1440,height:960,business:'automotive'},
  {name:'discovery-store-support',path:'/preview/store/support',width:1440,height:960,business:'automotive'},
  {name:'discovery-store-builds',path:'/preview/store/build-gallery',width:1440,height:960,business:'automotive'},
  {name:'discovery-store-inventory',path:'/preview/store-admin/inventory',width:1440,height:960,business:'automotive'},
  {name:'discovery-market-seller',path:'/preview/market/seller',width:1440,height:960,business:'marketplace'},
  {name:'discovery-market-help',path:'/preview/market/help',width:1440,height:960,business:'marketplace'},
  {name:'discovery-market-proposal',path:'/preview/market/sell',width:1440,height:960,business:'marketplace'},
  {name:'discovery-market-review',path:'/preview/market-admin/moderation-queue',width:1440,height:960,business:'marketplace'},
];

export const discoveryData = {
  automotive:{
    name:'Automotive Lifestyle Brand',accent:'#b45332',
    subtitle:'Website & mobile application design blueprint',
    intended:'The client intends an automotive apparel, merchandise and parts business inspired by Cerberus Collective, with proposed promotional vehicle giveaways associated with merchandise purchases. C&B Garage Custom Builds is the sole merchant; customers do not become independent sellers.',
    designed:'This package develops the visual identity, original concept imagery, vehicle/build storytelling, ordinary merchandise browsing, product information, customer accounts, support and company administration. Rendered web and mobile studies demonstrate general-purpose interactions using sample records.',
    outstanding:'Promotional entry transactions, entry purchasing, draw mechanics and gambling payment processing are outside the current prototype. The intended promotional model is documented—not silently replaced by a separate free-entry business. Regulatory assessment, approved policies and real operational requirements remain outstanding.',
    research:[
      ['Publicly observable model','Cerberus advertises merchandise with entry-related benefits, one-time quick-entry offers and recurring memberships. Its storefront gives vehicle promotion a prominent place. The published CCG9 rules include no-purchase wording; displayed claims are not proof of actual allocations, compliance or profitability.'],
      ['Retail design observations','The public reference uses a strong vehicle-led headline, named collections, product photography, variant selection, account/cart access, policy links and mobile-app marketing. These are observable design patterns, not independently measured conversion results. C&B uses original imagery and identity.'],
      ['Evidence limits','The companion report cites 32 public sources and separately reviews the five supplied screenshots. Company pages establish displayed wording; vendor stories remain promotional. No private sales, margins, actual winners, authenticated account or real purchase was verified.'],
    ],
    ia:['Home / Build stories / Brand','Shop / Categories / Search','Product / Size or fitment / Cart','Account / Orders / Saved','Support / Policies / Scope notes'],
    journey:['Explore brand','Browse products','Inspect size/fitment','Choose variant','Review demo cart','View sample order'],
    detail:[
      ['A real product information model','Apparel requires material, sizing, care and colour information. Parts require dimensions, part number and accurately sourced compatibility. Concept photographs and sample CAD prices demonstrate presentation only; authoritative catalogue data and verified fitment remain client inputs.'],
      ['Merchandise and promotion are distinct implementation statuses','Ordinary product browsing and local merchandise-cart interactions can be demonstrated. The proposed purchase-associated giveaway objective is documented separately; the prototype does not compute, sell, promise or award entries. No product card is a paid-chance offer.'],
      ['Error and recovery requirements','Specify unavailable variants, insufficient stock, empty searches and recoverable form errors. The sample checkout must not collect real card or personal information. Real tax, shipping, inventory, payment-provider and order guarantees are not implemented.'],
    ],
    roles:[
      ['Visitor / customer','Browse company products; own sample cart, saved items, orders and support.','No seller onboarding, catalogue editing or staff access.'],
      ['Internal C&B staff','Company catalogue, stock, fulfilment, content and customer service.','Internal operators, not third-party merchants.'],
      ['Company administrator','Operational oversight, company settings, staff permissions and audit requirements.','C&B remains the only seller; prototype controls are not server authorization.'],
    ],
    ops:[
      ['Company-only operations','Catalogue, variants, stock, sample orders, fulfilment and support belong to C&B. Internal permissions should distinguish catalogue editing, packing, service and administrative settings rather than creating independent automotive seller accounts.'],
      ['Content ownership','Appoint owners for product truth, dispatch copy, customer-service policies and proposed promotional information. English/French policy wording needs coordinated review. No dashboard figure is evidence of real C&B performance.'],
      ['Production requirements remain separate','Real accounts, authoritative stock, secure media, tax/shipping integration, approved refunds and audit logs require a later approved implementation. Paid-chance transactions and draw functions are not part of this prototype or its administrative controls.'],
    ],
  },
  marketplace:{
    name:'Canada-Wide Marketplace',accent:'#16756a',
    subtitle:'Website & mobile application design blueprint',
    intended:'The client intends a Canada-wide marketplace in which independent sellers propose items for prize draws involving numbered paid spots. It is not intended to be a conventional fixed-price classifieds marketplace. Its roles are buyers, independent sellers and platform administrators.',
    designed:'This package designs general navigation, category/location discovery, illustrative item information, seller profiles, customer accounts, enquiries, support and listing-content administration. These general-purpose studies are useful discovery work, not a complete representation of the intended prize-draw marketplace.',
    outstanding:'Paid-spot reservations and purchases, entry purchasing, draw mechanics, prize allocation and gambling payment processing are outside the current prototype. The documents preserve the original objective while leaving these regulated functions unimplemented and subject to independent legal review.',
    research:[
      ['Client intent and supplied visual evidence','The client describes seller items offered through numbered paid spots. The Western Waffles image shows numbered allocations, number requests and a “FULL” comment. It does not establish the price, full terms, payment records, shipping obligation or winner procedure. Participant identities are not republished.'],
      ['General marketplace design patterns','Category and approximate-location discovery, clear item information, seller profiles, reporting and an administrator content-review queue can be studied independently of a transaction layer. General Meta help documents visibility/moderation tools, not the named group’s actual procedures.'],
      ['Evidence limits','Public searches did not independently establish the exact group’s current rules or operation. The report distinguishes client-supplied images, public documentation, vendor statements and design hypotheses. There are no invented marketplace revenue, fraud-reduction or commercial-performance claims.'],
    ],
    ia:['Explore / Categories / Search','Province / City / Item information','Seller profile / Saved / Enquiries','Submit item / Draft / Content review','Account / Support / Admin scope'],
    journey:['Choose location','Browse examples','Read item details','Review seller','Save or enquire','Read support guidance'],
    detail:[
      ['Category-specific information','Vehicle examples need year, kilometres, condition and seller-provided history; parts need dimensions and compatibility; tools/general goods need condition and appropriate specifications. Stated values and delivery information are illustrative metadata, not a paid-spot offer or verified valuation.'],
      ['A general-purpose listing study','The prototype demonstrates layout, discovery and seller context. It does not contain a paid-spot selector, reservation, chance purchase or ordinary transaction flow that purports to complete the requested raffle marketplace. Proposed regulated functions remain in the scope register.'],
      ['Trust and support without guarantees','Use approximate location, clear provenance labels and accessible report/support actions. A sample verification badge does not establish ownership, condition or transaction safety. Real prohibited-item policies, identity checks and disputes processes remain unresolved operational requirements.'],
    ],
    roles:[
      ['Buyer','Browse available sample items; own saved records and enquiries.','Cannot edit seller content, approve posts or access staff cases.'],
      ['Independent seller','Own item descriptions, photos, delivery information, drafts and content-review submissions.','Cannot approve own posts or modify another seller’s records.'],
      ['Platform administrator','Content decisions with reasons, reports, seller/platform policy and staff permissions.','Separate from seller ownership; no draw or paid-entry administration is implemented.'],
    ],
    ops:[
      ['Buyer, seller and administrator responsibilities','Keep buyer enquiries, seller-owned proposals and platform content decisions distinct. A person may act as both buyer and seller, but permissions and record ownership should not be merged with administrative authority.'],
      ['Content review—not authorization of a draw','The local queue demonstrates review of item metadata and missing information. It does not approve a real promotion, payment or prize-draw operation. Reasons, resubmission and clear publication state are general content-administration requirements.'],
      ['Production requirements remain separate','Identity, server-enforced ownership/roles, durable history, abuse handling and support processes require a later approved service design. The present prototype contains no paid-spot payment, reservation, allocation, winner-selection or gambling-payment service.'],
    ],
  },
};

const common = {
  brand:[
    ['Keep the client’s identity recognizable','Preserve the supplied circular workshop badge as the client original. Develop a cleaner turbo-and-tools symbol, confident horizontal wordmark and small-screen expression rather than copying the competitor’s mark. All refinements remain preliminary client-review concepts.'],
    ['A practical visual family','Use charcoal, warm cream and a copper automotive accent, with a complementary marketplace treatment. A consistent hierarchy, spacing language and component vocabulary links both products without confusing the sole-merchant store with independent seller profiles.'],
    ['Approval before production artwork','Review small-size legibility, one-colour reproduction, clear space, signage, embroidery, packaging, favicons and app safe areas. Final manufacturing files, trademark clearance and written brand approval are outstanding—not implied by a polished mockup.'],
  ],
  canada:[
    ['All thirteen jurisdictions','Use location choices for the ten provinces and three territories. Canada-wide discovery is a design requirement; it is not a promise that every product, delivery method or proposed promotion is available in every jurisdiction.'],
    ['Canadian information formats','Use CAD, kilometres and Canadian address/postal-code patterns. Show approximate marketplace location instead of a private home address. Proposed tax, transfer, delivery and consumer obligations must be confirmed for the actual business and transaction.'],
    ['Language and regional content','Design for longer French labels and a maintained bilingual content workflow. The current presentation is not a complete French translation or a legal localization review. Rural/remote coverage, low-bandwidth image loading and support capacity need real operational decisions.'],
  ],
  access:[
    ['Accessible interaction design target','Provide semantic headings, clear input labels, visible focus, understandable status text and error recovery. Do not rely on colour alone for stock, review or verification status. Use WCAG 2.2 AA as the intended design reference, not a certification claim.'],
    ['Responsive and mobile expectations','Keep primary actions readable and reachable, respect reduced motion and text scaling, and preserve context when navigating back. Tablet/mobile views should reflow rather than shrink a desktop page. Native-style frames are web concepts, not installed app binaries.'],
    ['Validation still required','Keyboard-only, contrast, zoom/reflow, VoiceOver/TalkBack and desktop screen-reader audits remain acceptance work. W3C form guidance informed the design, but a full assistive-technology or conformance audit was not performed in this presentation update.'],
  ],
  legal:[
    ['Classification and authorization questions','Independent Canadian advisers must determine the legal classification of each intended proposal, required permissions or licensing, applicable jurisdictions and any restrictions. A competitor’s website or a no-purchase notice does not establish C&B’s authorization.'],
    ['Consumer and promotional representations','What eligibility, prize description/value, timing, material conditions and delivery/transfer responsibilities would require disclosure? How should proposed purchase associations and marketing claims be reviewed? These are questions for advisers, not operational rules supplied by this blueprint.'],
    ['Privacy, commerce and platform responsibilities','Review privacy/data purposes and retention, separate marketing consent, consumer rights, product safety, taxes, French-language obligations, prohibited goods, complaints and payment-provider requirements. No regulated transaction or payment processing is implemented here.'],
  ],
  architecture:[
    ['What exists today','React/TypeScript views, original concept assets, sample content and browser-local interactions form a design portal. Company and marketplace admin views are front-end concepts. There is no production account service, real payment, live messaging, shipping integration or regulatory authorization.'],
    ['General production prerequisites','A later approved implementation would require identity, role/ownership enforcement, catalogue/listing records, validated media, auditing, retention, backups and observability. The UI cannot enforce production security merely by hiding controls or labelling a role.'],
    ['Regulated functions remain outside this specification','No paid-entry ledger, entry purchase, paid-spot reservation/checkout, draw engine, prize allocation or gambling-payment integration is designed. Any later scope decision must be explicit rather than represented as already approved or delivered.'],
  ],
  next:[
    ['Client decisions','Approve a brand direction, product names, general-purpose information architecture, user roles and the distinction between completed design work and proposed features. Provide authoritative catalogue data, photography permissions and actual support/fulfilment policies.'],
    ['Independent review and discovery','Obtain qualified assessment of the intended regulated concepts and relevant jurisdictions. Resolve legal, consumer, privacy, delivery and operating responsibilities before proposing any production scope. No legal approval or commercial feasibility is inferred by this package.'],
    ['Validate the general experience','Review browsing, item comprehension, account/support navigation and staff content workflows with representative Canadian users. Include accessibility and French-language needs. Document findings and open decisions; no development pricing is included.'],
  ],
};

function table(headers,rows,esc,cls='') {
  return `<table class="${cls}"><tr>${headers.map(h=>`<th>${esc(h)}</th>`).join('')}</tr>${rows.map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</table>`;
}

function responsiveProof(tablet,mobile,esc) {
  if(!tablet||!mobile)throw new Error('Missing responsive capture');
  return `<div class="responsive-proof"><figure><img src="${tablet.data}" alt="Rendered tablet prototype"/><figcaption>Tablet · ${tablet.width} × ${tablet.height}</figcaption></figure><figure><img src="${mobile.data}" alt="Rendered mobile web prototype"/><figcaption>Mobile web · ${mobile.width} × ${mobile.height}</figcaption></figure><aside><h3>Content reflow, not a smaller screenshot</h3><p>Navigation, product/listing hierarchy and touch controls adapt to available width. These are captures of the current rendered interface.</p><h3>General-purpose prototype</h3><p>Images, values and identities are illustrative. Regulated transaction functions are outside the current prototype.</p></aside></div>`;
}

export function createDiscoveryPages({business,captures,selectCapture,imagePage,blocks,flow,esc,sourcesFor,coverImage,markImage}) {
  const d=discoveryData[business];
  const cap=p=>selectCapture(business,p);
  const pages=[];const add=(title,kicker,html)=>pages.push({title,kicker,html});
  const b=blocks;
  const automotive=business==='automotive';
  const brand=Object.values(captures).find(c=>c.name==='portal-brand');
  const system=Object.values(captures).find(c=>c.name==='portal-design-system');
  add('C&B Garage Custom Builds','DESIGN DISCOVERY / VERSION 1.3 / 01 DECEMBER 2026',`<div class="discovery-cover"><div><img class="cover-mark" src="${markImage}" alt="Preliminary C&B emblem"/><h2>${esc(d.name)}</h2><h3>${esc(d.subtitle)}</h3><p>Prepared for C&B Garage Custom Builds<br/>Prepared by QuickGrowth.AI</p><p class="cover-meta">Original objectives · completed design · outstanding requirements</p><strong>DESIGN PROTOTYPE · REGULATED FUNCTIONS OUTSIDE CURRENT SCOPE</strong></div><figure><img src="${coverImage}" alt="Original concept photography"/><figcaption>Original concept imagery · not a confirmed build, item or prize</figcaption></figure></div>`);
  add('The client’s intended business','EXECUTIVE SUMMARY',b([
    ['Original business objective',d.intended],
    ['Design work completed',d.designed],
    ['Outstanding requirements and scope',d.outstanding],
  ]));
  add('Proposed does not mean implemented','FEATURE STATUS REGISTER',table(['Area','Status','What this package establishes'],[
    ['Intended business concept','Proposed / documented','Original client objective retained; no substituted model presented as complete.'],
    ['Identity, imagery and general layouts','Designed','Preliminary brand refinement, concept assets and rendered interface studies.'],
    ['Browsing, account/support surfaces','Designed / local demo','Sample navigation and selected browser-local interactions; not real accounts or service delivery.'],
    ['Administration','Designed / local demo','Company or marketplace content/operations views; no authenticated backend.'],
    ['Paid-chance transactions and draws','Outside prototype scope','No entry purchase, paid-spot transaction, draw mechanics or gambling payments.'],
    ['Policies, legal and production approval','Outstanding','Independent assessment and approved operational requirements still needed.'],
  ],esc,'roles')+`<p class="note">“Designed” describes an interface study. “Local demo” describes selected behavior in this browser only. No proposed feature is represented as legally approved.</p>`);
  add('What the reference evidence supports','PUBLIC REFERENCE REVIEW',b(d.research));
  add('Keep objectives separate from interface proof','DISCOVERY TRACEABILITY',table(['Client requirement','Current design evidence','Still outstanding'],[
    ['Original business purpose','Accurately stated in the executive summary','Independent assessment and approved operating scope'],
    ['Brand and product presentation','Preliminary identity and original concept photography','Final artwork and authoritative product data'],
    ['General customer experience','Browsing, details, profiles/accounts and support studies','Real service integration and usability validation'],
    ['Seller/company administration','Product-specific roles and local content/operations views','Production ownership, permissions and auditing'],
    ['Regulated transaction layer','Documented as outside current prototype','No implementation or operating mechanics supplied'],
  ],esc,'roles')+`<p class="note">The general-purpose studies are not a complete implementation of the intended ${automotive?'purchase-associated giveaway concept':'numbered paid-spot marketplace'}.</p>`);
  add('Refine the workshop identity','BRAND STRATEGY',b(common.brand));
  add('The original identity, developed for digital use','IDENTITY DESIGN STUDY',imagePage(brand,[
    ['Client heritage preserved','The supplied badge remains the client original. The refined turbo/tools symbol and horizontal lockup are new preliminary concepts, not a claim of final trademark or manufacturing approval.'],
    ['Applications, not just a logo','Review small header use, mobile icon, one-colour reproduction, apparel and packaging. The portal contains the live identity presentation and alternative studies.'],
  ]));
  add('One coherent visual system','DESIGN FOUNDATIONS',imagePage(system,[
    ['Shared foundations','Consistent type, spacing, component states and navigation behavior connect both products. Product-specific accents and role context keep their purposes distinct.'],
    ['Clarity in every state','Design focus, selected, disabled, empty, error and success states. Status labels explain whether information is proposed, designed, simulated or outside scope.'],
    ['Approval dependency','These are design foundations for review, not a completed cross-platform component library or accessibility certification.'],
  ]));
  add('General navigation with a clear purpose','INFORMATION ARCHITECTURE',flow(d.ia)+b([
    ['Predictable routes','Keep browsing, saved items, account and support reachable without forcing registration. Explain the company/marketplace relationship and avoid presenting planned regulated functions as working actions.'],
    ['Respect context','Preserve selected items and useful local state where demonstrated. Production persistence, identity and recovery require separate implementation and acceptance criteria.'],
  ]));
  add('A general-purpose customer journey','CUSTOMER FLOW STUDY',flow(d.journey)+b([
    ['Information before action','Help a visitor understand the brand, item, seller/company context, approximate availability and next informational step. Any sample values or reviews remain labelled illustrative.'],
    ['What the flow does not depict','This is not an entry-purchase, paid-spot reservation, draw or winner-selection flow. The intended regulated concepts remain in discovery documentation and outside the interactive prototype.'],
  ]));
  add('A stronger desktop experience','RENDERED WEBSITE PROTOTYPE',imagePage(cap(/web-home-desktop/),[
    ['Original visual content','Original concept photography and refined branding support product and vehicle storytelling without copying competitor artwork or inventing completed builds.'],
    ['General navigation and browsing','The rendered screen demonstrates hierarchy, categories and account/support access. Regulated transaction functions are not offered by the prototype.'],
    ['Sample data','Items, prices/values, profiles and any displayed metrics are demonstration content, not real business evidence.'],
  ]));
  add('Designed across tablet and mobile web','RESPONSIVE INTERFACE PROOF',responsiveProof(cap(/web-home-tablet/),cap(/web-home-mobile/),esc));
  add(automotive?'Product information that earns trust':'Item information with clear provenance','DETAIL REQUIREMENTS',b(d.detail));
  add('A closer look at the item','RENDERED DETAIL SCREEN',imagePage(cap(automotive?/web-product-desktop/:/web-listing-desktop/),[
    ['Useful detail','Photography, specifications and company/seller context support comprehension. Sample fitment, valuations, condition and history must not appear independently verified.'],
    ['Scope status stays visible','The general detail study does not award entries, sell spots or complete a regulated transaction. Planned requirements are documented separately.'],
  ]));
  add(automotive?'An account for the company’s customers':'Seller identity in the general experience',automotive?'CUSTOMER ACCOUNT STUDY':'SELLER PROFILE STUDY',imagePage(cap(automotive?/discovery-store-account/:/discovery-market-seller/),[
    ['Role-specific context',automotive?'Customers manage their own sample account, orders and support. There is no independent automotive merchant role.':'Independent sellers have their own item/profile context; buyers and platform administrators have different responsibilities.'],
    ['Demonstration identity','No real account, verification result or personal information is required. Sample profiles and figures cannot serve as proof of trust or sales.'],
  ]));
  add('Support is part of the product','SUPPORT & SERVICE STUDY',imagePage(cap(automotive?/discovery-store-support/:/discovery-market-help/),[
    ['Clear contact and help','Support, item questions, policies and safety information belong in the general experience. The prototype does not send a live message or promise a real response time.'],
    ['Operational ownership','Confirm who handles product issues, seller reports and escalation. Final policies require actual business decisions and appropriate review.'],
  ]));
  add('A considered mobile application concept','iPHONE-STYLE INTERFACE',imagePage(cap(/ios-home/),[
    ['Purposeful mobile hierarchy','Reachable navigation, concise context and readable content adapt the experience to a small screen. The concept should feel deliberate, not simply compressed.'],
    ['Not a shipped native app','This is a rendered web prototype in an iPhone-sized frame. No installed binary, device permissions, push delivery or App Store release is claimed.'],
  ]));
  add('Consistent purpose across mobile platforms','ANDROID-STYLE INTERFACE',imagePage(cap(/android-home/),[
    ['Shared product requirements','Keep information consistent while allowing future Android-specific back, inset, keyboard and accessibility behavior.'],
    ['Permission and notification boundaries','Native permissions, transactional updates and optional marketing preferences require later design/implementation review. Nothing is sent by this prototype.'],
  ]));
  add(automotive?'C&B is the only automotive merchant':'Buyers, independent sellers and administrators','ROLE ARCHITECTURE',table(['Role','Responsibility','Boundary'],d.roles,esc,'roles')+`<p class="note">These are C&B product requirements supplied by the client, not claims about a competitor. Front-end role labels are not authenticated server permissions.</p>`);
  add(automotive?'Manage company content and service':'Review item content without implementing a draw',automotive?'GENERAL OPERATIONS FLOW':'SELLER CONTENT WORKFLOW',flow(automotive?['Maintain products','Update sample stock','Review orders','Prepare service response','Maintain policy copy']:['Describe item','Add sample images','State delivery context','Preview submission','Content review'])+b([
    ['A bounded demonstration',automotive?'Local merchandise and content records illustrate intended staff responsibilities. They do not operate a giveaway or real fulfilment service.':'A local seller proposal and review status illustrate general content ownership. Approval of sample content is not authorization of a real draw or paid listing.'],
    ['Recovery and accountability','Provide useful validation, review reasons and a clear next step. Real ownership, concurrent edits, moderation history and secure staff access remain future service requirements.'],
  ]));
  add('Design the operator’s daily work','ADMINISTRATION REQUIREMENTS',b(d.ops));
  add('A role-aware administration interface','RENDERED DASHBOARD',imagePage(cap(/admin-overview/),[
    ['Designed operations',automotive?'The company console organizes product, inventory, orders, customers, content and support. It does not onboard external sellers.':'The platform console separates buyer/seller context, item-content review, reports, support and policy work.'],
    ['Illustrative figures only','Charts, sample totals and records are presentation data. They are not actual performance, independently verified users or regulatory evidence.'],
    ['No backend claim','This local interface is not production authentication, authorization, auditing or an operational transaction system.'],
  ]));
  add(automotive?'Catalogue and stock clarity':'General content review and reasons',automotive?'INVENTORY INTERFACE STUDY':'CONTENT-REVIEW INTERFACE STUDY',imagePage(cap(automotive?/discovery-store-inventory/:/discovery-market-review/),[
    ['Operator clarity',automotive?'Use product variants and stock states appropriate to the company catalogue. Final quantities, compatibility and fulfilment promises need authoritative sources.':'Show item metadata, missing information and review reasons. Sellers own submissions; administrators control publication of sample content.'],
    ['Bounded scope','No entry-allocation, paid-spot purchase, draw or winner-management interface is included. This page demonstrates general-purpose administration only.'],
  ]));
  add('Canada-wide discovery, realistic regional questions','CANADIAN LOCALIZATION',b(common.canada));
  add('Accessible by design, verified before launch','ACCESSIBILITY & RESPONSIVENESS',b(common.access));
  add('Questions for independent Canadian review','REGULATORY DEPENDENCIES',b(common.legal));
  add('A design portal, not a production platform','TECHNICAL STATUS & LIMITS',b(common.architecture));
  add('What remains before an approved build','OUTSTANDING REQUIREMENTS',b(common.next));
  add('Sources, scope and client review','EVIDENCE & FINAL NOTES',`<div class="references">${sourcesFor(business).map(([label,url])=>`<p><b>${esc(label)}</b><br/><a href="${url}">${esc(url)}</a></p>`).join('')}</div><div class="final-note"><b>Research snapshot: 1 December 2026.</b> The companion report in Documents contains 32 cited public sources and a separate review of five client screenshots. The new brief preserves both intended objectives and explicitly excludes regulated implementation.<br/><br/><b>Actual design proof:</b> all interface images in this document were captured from the rendered C&B portal. Photography and sample records are labelled concepts. No real purchase, account verification, winner, private financial result, backend service or legal approval is claimed. No development pricing is included.</div>`);
  return pages;
}

export const discoveryCss = `
.discovery-cover{display:grid;grid-template-columns:1fr 1fr;gap:45px;align-items:center}.discovery-cover>div{padding-right:5px}.discovery-cover .cover-mark{width:75px;height:75px;background:#172621;padding:10px;border-radius:16px}.discovery-cover h2{font-size:60px;line-height:1.03;letter-spacing:-2.6px;margin:22px 0 15px}.discovery-cover h3{font-size:22px;line-height:1.35;color:#5a6c61;font-weight:400;margin-bottom:22px}.discovery-cover p{font-size:16px}.discovery-cover .cover-meta{margin-top:15px;font-size:13px;color:#65716b}.discovery-cover strong{font-size:10px;letter-spacing:1.1px;color:var(--accent);display:block;margin-top:25px}.discovery-cover figure{margin:0}.discovery-cover figure img{width:100%;height:440px;object-fit:cover;border-radius:10px}.discovery-cover figcaption{font-size:10px;color:#65716b;margin-top:10px}.responsive-proof{display:flex;align-items:flex-start;gap:35px;justify-content:center}.responsive-proof figure{margin:0;text-align:center}.responsive-proof figure:first-child img{width:330px}.responsive-proof figure:nth-child(2) img{width:215px}.responsive-proof img{height:auto;max-height:535px;object-fit:contain;border:6px solid #22312a;border-radius:12px;background:#22312a}.responsive-proof figcaption{font-size:11px;color:#65716b;margin-top:12px}.responsive-proof aside{max-width:350px;background:white;border:1px solid #dee1da;padding:25px;border-radius:12px}.responsive-proof aside h3{font-size:19px;line-height:1.3;margin-bottom:15px}.responsive-proof aside p{font-size:15px;line-height:1.65;margin-bottom:25px}
`;
