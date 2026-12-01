export const revisionCaptures = [
  {name:'revision-store-giveaway-desktop',path:'/preview/store/giveaway',width:1440,height:960,business:'automotive'},
  {name:'revision-store-free-entry-desktop',path:'/preview/store/free-entry',width:1440,height:960,business:'automotive'},
  {name:'revision-store-giveaway-ios',path:'/preview/store/giveaway?device=ios',width:390,height:844,business:'automotive'},
  {name:'revision-market-preview-desktop',path:'/preview/market/preview',width:1440,height:960,business:'marketplace'},
  {name:'revision-market-manage-desktop',path:'/preview/market/manage',width:1440,height:960,business:'marketplace'},
  {name:'revision-market-queue-desktop',path:'/preview/market-admin/moderation-queue',width:1440,height:960,business:'marketplace'},
];

export function addRevisionPages({business,add,cap,imagePage,blocks,flow}) {
  if(business==='automotive'){
    add('Vehicle culture. Independent merchandise.','REVISED OPERATING CONCEPT',blocks([
      ['The public reference, neutrally described','Cerberus publicly advertises merchandise, memberships and promotional entry-related benefits. Its supplier describes purchases and promotions as part of the brand model. Neither source establishes sales volume, net revenue or profit. This is evidence of advertised offerings—not a C&B implementation specification. [A1–A3]'],
      ['The agreed C&B model','Make custom vehicles and original build stories central to the brand. Sell merchandise, parts and accessories for their ordinary product value. Present a separate free-entry vehicle-giveaway concept with no purchase requirement or advantage. Shopping never grants entries or improves chances.'],
      ['Business decisions still open','No competitor unit economics, prize budget or profit projection is invented. Confirm actual product costs, inventory, fulfillment, policy ownership and support capacity independently. No real giveaway is launched and no paid packs, membership entry rewards or winner engine is implemented.'],
    ]));
    add('A vehicle-led destination, not a paid-entry funnel','VEHICLE SHOWCASE',imagePage(cap(/revision-store-giveaway-desktop/),[
      ['Original C&B presentation','Use the supplied identity and original concept imagery. A strong vehicle story can coexist with a complete independent merchandise catalogue. The showcased build is a concept render, not a verified historical prize.'],
      ['An explicit boundary','The page identifies the demonstration and no purchase advantage. Proposed disclosures remain accessible before the local entry acknowledgement; they are not lawyer-approved official rules.'],
      ['No invented winners','Build/editorial archives are labelled concepts. Do not present sample community members, AI imagery or mock review data as genuine prior winners.'],
    ]));
    add('Keep the free journey separate','FREE-ENTRY CONCEPT / NO PURCHASE ADVANTAGE',flow(['View vehicle concept','Read proposed disclosures','Acknowledge demo scope','Optional marketing choice','Local demo confirmation'])+blocks([
      ['Merchandise is a different journey','A product selection, cart, checkout or order confirmation must not add entries. No paid entry packs, paid numbered slots, multipliers or purchase-based eligibility are included.'],
      ['Consent and information','Keep the proposed eligibility, prize, closing and delivery information reachable without purchase or personal-data collection. Optional marketing is separate and off by default. The prototype should not collect real entrant details. [A4–A5]'],
      ['A real launch is a separate decision','No-purchase wording alone is not legal approval. Qualified Canadian review of the actual promotion, jurisdictions and representations is required before any public offer; this blueprint supplies neither final rules nor an automated draw. [A4]'],
    ]));
    add('Acknowledge a concept without taking payment','LOCAL FREE-ENTRY DEMONSTRATION',imagePage(cap(/revision-store-free-entry-desktop/),[
      ['Demonstration, not entry registration','The interface illustrates understanding and feedback. A local acknowledgement is not submitted to an organizer, does not establish eligibility and cannot win a vehicle.'],
      ['Clear form outcomes','Labels, required acknowledgements, separate optional consent and a visible completion state are design requirements. No card or real personal information is needed. [A5]'],
    ]));
    add('The same separation on mobile','iPHONE VEHICLE-COMMUNITY CONCEPT',imagePage(cap(/revision-store-giveaway-ios/),[
      ['Mobile information priority','Vehicle imagery, concept status, no-purchase-advantage explanation and disclosure access must remain understandable on a narrow screen. Keep shopping and free-entry actions distinct.'],
      ['Native-style, not a shipped app','This screenshot is an actual rendered web prototype in an iPhone-sized layout. It is not an App Store release, installed binary or measured native experience.'],
    ]));
  }else{
    add('A community catalogue with publication control','REVISED FIXED-PRICE MODEL',blocks([
      ['User description versus verified evidence','The user named Western Waffle House and a Facebook group identifier. The exact group rules and operation could not be verified publicly. Meta guidance supports general moderation patterns only; it does not prove how that group works. [M1–M2]'],
      ['The agreed C&B model','Sellers propose ordinary fixed-price listings. Administrators approve them before they become publicly available. A buyer can then arrange inspection, purchase and disclosed delivery without waiting for other customers or a sellout target. No tickets, numbered paid slots or random winner are included.'],
      ['Revenue assumptions stay visible','The prototype does not assume a listing fee, commission, transport margin, escrow or payment service. Any future operator charges need a separate commercial decision and honest upfront disclosure. Competitor finances and private group income were not verified.'],
    ]));
    add('Preview the price and delivery before review','SELLER SUBMISSION CONCEPT',imagePage(cap(/revision-market-preview-desktop/),[
      ['Submission does not mean publication','The seller checks category, condition, approximate location, fixed price and delivery information, then submits for administrator review. Pending items must not enter public discovery.'],
      ['Private information stays private','Use city/province rather than a private home address. Uploads, contact details and identity checks here are illustrative, not a real account or safety guarantee.'],
    ]));
    add('Review before the community can arrange purchase','ADMINISTRATOR APPROVAL QUEUE',imagePage(cap(/revision-market-queue-desktop/),[
      ['A connected local demonstration','Seller submissions and administrator decisions share local browser demo records. Approval makes a valid item public; rejection records a reason and leaves it unavailable. This is not production security.'],
      ['What must be reviewed','Check fixed price, delivery method and cost/quote status, item description and prohibited-item policy. A missing required price or delivery value must block approval.'],
      ['Human accountability','Future production requires server-side role enforcement, staff attribution, evidence retention and an appeal process. Local controls are not authorization.'],
    ]));
    add('Edits cannot bypass administrator review','APPROVAL AND RECOVERY LIFECYCLE',flow(['Draft','Submit for review','Approve or reject','Public if approved','Edit → re-review'])+blocks([
      ['Approval gate','Pending/rejected records are unavailable publicly and cannot be marked sold as if published. A rejection needs a useful reason; a seller can revise and resubmit. A substantive edit to an approved record returns it to review.'],
      ['Shared demo state','Local browser records illustrate cross-role consistency among seller management, review queue and public browsing. Clear labelling distinguishes them from real seller content; data does not reach a server.'],
      ['Production invariants','Enforce status transitions and ownership in a future backend, not just in hidden buttons. Preserve review history, detect concurrent edits and test unauthorized direct access before launch.'],
    ]));
    add('Sellers can see what happened to a submission','SELLER STATUS & RESUBMISSION',imagePage(cap(/revision-market-manage-desktop/),[
      ['Status, reason, next action','Show draft, pending review, approved, rejected and sold states in words. Sellers need to understand whether an item is visible and how to correct a rejection.'],
      ['No false availability','A pending listing cannot invite buyers to arrange purchase. An edited approved listing is re-reviewed rather than silently republished with unapproved changes.'],
    ]));
    add('Show the known total, or state what is unknown','DELIVERY & BUYER PRICE DISCLOSURE',`<table><tr><th>Illustrative arrangement</th><th>Buyer sees before arranging purchase</th><th>Review requirement</th></tr><tr><td>Local pickup</td><td>Item $780 CAD + pickup $0 = $780 before applicable tax</td><td>Pickup area and transport responsibility</td></tr><tr><td>Known mandatory delivery</td><td>Delivered total $825 CAD: item $780 + delivery $45, before applicable tax</td><td>Covered region, stated amount and responsibility</td></tr><tr><td>Buyer-arranged freight</td><td>Item $780 CAD; transport not quoted; this is NOT a delivered total</td><td>Who arranges/pays and when the cost becomes known</td></tr></table><p class="note">All amounts are illustrative examples, not live offers. Known mandatory costs must not be hidden behind an unattainable headline price. Itemization alone is not assumed to resolve every advertising-law issue. Variable transport and private-seller obligations require context-specific review. [M3–M4]</p>`);
  }
  add('What was checked—and what remains unknown','RESEARCH PROVENANCE / 29 CITED SOURCES',blocks([
    ['Evidence quality','The companion report links 29 cited sources and distinguishes fetched pages from indexed snippets. Merchant pages prove their displayed wording; vendor case studies are promotional. Public policies, app listings and rendered UI were reviewed—not private analytics or actual transactions.'],
    ['Conflicts preserved, not concealed','English/French shipping pages use different processing language. The current fetched exchange policy is newer than an older indexed snippet. The named Facebook group was not verified. These limits are retained in the report instead of converted into claims about actual service or group policy.'],
    ['Read the evidence with this blueprint','Open the portal’s Documents or Research section for “C&B Reference Research.” It contains the source list, evidence qualifications, limitations and dated recommendations. No audited revenue, profit, actual winner verification, native-app test or legal authorization is claimed.'],
  ]));
}
