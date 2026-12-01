import fs from 'node:fs/promises';
import path from 'node:path';

process.chdir(path.resolve(import.meta.dirname,'../..'));

const entries = [
  ['cerberus-home','Cerberus Collective public homepage','https://www.cerberuscollective.com/','cerberus-design-01-homepage.md',3],
  ['cerberus-catalogue','Cerberus All Products collection','https://www.cerberuscollective.com/collections/all-products','cerberus-design-02-all-products.md',3],
  ['cerberus-product','Cerberus representative Cavalier product detail','https://www.cerberuscollective.com/products/pdm-cavalier','cerberus-design-03-cavalier-product.md',3],
  ['cerberus-subscription','Cerberus subscription product: advertised offering only','https://www.cerberuscollective.com/products/gold-pack-power-subscription','cerberus-evidence-01-gold-pack-subscription.md',3],
  ['giveaway-vendor','Giveaway Ninja Cerberus case study: vendor claims','https://www.giveaway.ninja/case-studies/cerberus-collective','cerberus-evidence-02-giveaway-ninja-case-study.md',3],
  ['registry-guidance','Alberta: requesting corporation details','https://www.alberta.ca/find-corporation-details','cerberus-evidence-03-alberta-registry-access.md',1],
  ['meta-visibility','Meta: differences between public and private groups','https://www.facebook.com/help/220336891328465','community-evidence-01-meta-group-visibility.md',2],
  ['meta-admin','Meta: Admin Assist for groups','https://www.facebook.com/help/436275657385753','community-evidence-04-meta-admin-assist.md',2],
  ['app-marketing','Cerberus Shop The App: advertised features','https://www.cerberuscollective.com/pages/shop-the-app','cerberus-operations-snippets.md',3],
  ['english-shipping','Cerberus English shipping policy','https://www.cerberuscollective.com/policies/shipping-policy','gapfill-01-english-shipping.md',3],
  ['french-shipping','Cerberus French shipping policy','https://www.cerberuscollective.com/fr/policies/shipping-policy','cerberus-operations-01-shipping-policy.md',3,'2026-10-14'],
  ['refund-policy','Cerberus refund/exchange policy: later fetched wording','https://www.cerberuscollective.com/policies/refund-policy','gapfill-02-refund-policy.md',3,'2026-10-14'],
  ['fulfillment-vendor','Logentic Cerberus customer story: vendor claims','https://www.getlogentic.com/customers/cerberus-collective','cerberus-operations-02-logentic-customer-story.md',3],
  ['contact-page','Cerberus official contact-information listing','https://www.cerberuscollective.com/policies/contact-information','cerberus-operations-snippets.md',3],
  ['apple-app','Cerberus Collective on Apple App Store','https://apps.apple.com/us/app/cerberus-collective/id6766382468','cerberus-operations-03-app-store-listing.md',3],
  ['google-app','Cerberus Collective on Google Play','https://play.google.com/store/apps/details?id=co.app.id_bxVJhZRstz','cerberus-operations-snippets.md',3],
  ['meta-rules','Meta Community: group rules','https://p-upload.facebook.com/community/whats-new/using-group-rules','community-evidence-snippets.md',2],
  ['rcmp-exchanges','RCMP: buy-and-sell crimes and safe exchange context','https://rcmp.ca/en/gazette/just-facts-buy-and-sell-crimes','community-evidence-03-rcmp-buy-sell-safety.md',1,'2018-10-01'],
  ['cba-safety','Canadian Bankers Association: marketplace red flags','https://cba.ca/article/red-flags-every-online-marketplace-buyer-seller-should-know','community-evidence-snippets.md',2],
  ['ontario-shopping','Ontario: safe online shopping','http://www.ontario.ca/page/safe-online-shopping','community-evidence-snippets.md',1],
  ['secondhand-safety','Health Canada: buying second-hand products','https://www.canada.ca/en/health-canada/services/buying-second-hand-products.html','community-evidence-snippets.md',1],
  ['contest-guidance','Competition Bureau: promotional contests','https://competition-bureau.canada.ca/en/deceptive-marketing-practices/types-deceptive-marketing-practices/promotional-contests','canada-guidance-01-promotional-contests.md',1,'2026-02-18'],
  ['contest-french','Bureau de la concurrence: honest promotional-contest information','https://www.canada.ca/fr/bureau-concurrence/nouvelles/2026/02/concours-publicitaires--les-entreprises-doivent-informer-honnetement-les-consommateurs.html','canada-guidance-snippets.md',1,'2026-02-17'],
  ['opc-consent','OPC: guidelines for obtaining meaningful consent','https://www.priv.gc.ca/en/privacy-topics/privacy-for-businesses/appropriate-handling-of-personal-information/collecting-personal-information-and-consent/consent/gl_omc_201805','canada-guidance-02-opc-meaningful-consent.md',1,'2025-08-11'],
  ['casl','CRTC: CASL frequently asked questions','https://web.crtc.gc.ca/eng/com500/faq500.htm','canada-guidance-snippets.md',1],
  ['w3c-forms','W3C Web Accessibility Initiative: forms tutorial','https://www.w3.org/WAI/tutorials/forms/','canada-guidance-05-w3c-forms.md',1],
  ['wcag22','W3C WCAG 2.2 Recommendation: snippet identity only','https://www.w3.org/TR/WCAG22/?ce=20261019closer','canada-guidance-snippets.md',1,'2024-12-12'],
  ['drip-pricing','Competition Bureau: drip pricing','https://competition-bureau.canada.ca/en/deceptive-marketing-practices/drip-pricing','canada-guidance-04-drip-pricing.md',1,'2026-08-24'],
  ['consumer-fees','Office of Consumer Affairs: junk fees','https://ised-isde.canada.ca/site/office-consumer-affairs/en/business-practices-and-consumer-concerns/junk-fees','canada-guidance-snippets.md',1],
  ['members-review','Cerberus Members page: recurring advertised benefits','https://www.cerberuscollective.com/pages/members','role-review-01.md',3],
  ['quick-entries-review','Cerberus Quick Entries collection: advertised one-time packs','https://www.cerberuscollective.com/collections/quickentries','role-review-02.md',3],
  ['ccg9-rules-review','Cerberus CCG9 published rules: stated terms, not compliance verification','https://www.cerberuscollective.com/pages/contest-rules-ccg9','role-review-03.md',3],
];

const registry = entries.map(([key,title,url,file,tier,publicationDate])=>({
  key,title,url,tier,publicationDate:publicationDate || 'Not stated in retrieved evidence',
  accessed:'2026-12-01', evidencePath:`research/sources/${file}`,
  evidenceType:file.includes('snippets')?'search snippet':'fetched page',
  qualification:tier===3?'First-party or vendor statement; not independent performance evidence':tier===2?'Platform/industry guidance; not group-specific or independent performance proof':'Government or standards guidance; applicability requires context',
}));
for (const source of registry) {
  const evidence = await fs.readFile(source.evidencePath,'utf8');
  if (!evidence.includes(source.url) && !evidence.includes(source.url.replace('https://','http://'))) {
    throw new Error(`Source evidence does not identify expected URL: ${source.key}`);
  }
}
// Remove public authentication-link payloads from retained source snapshots.
// These links are irrelevant to the research and must not be carried into outputs.
for (const file of await fs.readdir('research/sources')) {
  if (!file.endsWith('.md')) continue;
  const filePath = path.join('research/sources',file);
  const original = await fs.readFile(filePath,'utf8');
  const sanitized = original.replace(/https?:\/\/[^\s)<>]*[?&](?:buyer_flags|token|access_token)=[^\s)<>]*/g,'[public-authentication-link-omitted]');
  if (sanitized!==original) await fs.writeFile(filePath,sanitized);
}
await fs.writeFile('research/sources.json',JSON.stringify(registry,null,2)+'\n');
const byKey = new Map(registry.map(s=>[s.key,s]));
let draft = await fs.readFile('research/cb-reference-review.draft.md','utf8');
const used = [];
draft = draft.replace(/\[@([a-z0-9-]+)\]/g,(_,key)=>{
  const source=byKey.get(key);
  if (!source) throw new Error(`Unresolved citation: ${key}`);
  if (!used.includes(key)) used.push(key);
  return `[[${used.indexOf(key)+1}]](${source.url})`;
});
draft = draft.replace('**Sources Consulted:** rendered from the verified registry',`**Sources Consulted:** ${used.length} cited sources; fetched pages and indexed snippets distinguished`);
draft = draft.replace('Rendered mechanically from research/sources.json in citation order.',used.map((key,i)=>{
  const s=byKey.get(key);
  return `${i+1}. [${s.title}](${s.url}) — Published/updated: ${s.publicationDate}; Tier ${s.tier}; ${s.evidenceType}; accessed ${s.accessed}.`;
}).join('\n'));
if (/\[@/.test(draft) || used.length<25) throw new Error('Research citation quality gate failed');
await fs.writeFile('research/cb-reference-review.md',draft);

const escape = text=>text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const inline = text=>escape(text)
  .replace(/\[\[(\d+)\]\]\((https?:\/\/[^)]+)\)/g,'<a class="cite" href="$2">[$1]</a>')
  .replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g,'<a href="$2">$1</a>')
  .replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>')
  .replace(/`([^`]+)`/g,'<code>$1</code>');
const lines=draft.split('\n');let html='';let paragraph=[];let table=false;
const flush=()=>{if(paragraph.length){html+=`<p>${inline(paragraph.join(' '))}</p>`;paragraph=[];}};
for(const line of lines){
  if(line.startsWith('|')){
    flush();
    if(/^\|[\s:|-]+\|$/.test(line))continue;
    const cells=line.split('|').slice(1,-1).map(s=>s.trim());
    if(!table){html+='<div class="table-scroll"><table><thead><tr>'+cells.map(c=>`<th>${inline(c)}</th>`).join('')+'</tr></thead><tbody>';table=true;}
    else html+='<tr>'+cells.map(c=>`<td>${inline(c)}</td>`).join('')+'</tr>';
    continue;
  }
  if(table){html+='</tbody></table></div>';table=false;}
  const heading=line.match(/^(#{1,3})\s+(.+)$/);
  if(heading){flush();html+=`<h${heading[1].length}>${inline(heading[2])}</h${heading[1].length}>`;}
  else if(!line.trim()){flush();}
  else if(/^\d+\.\s/.test(line)){flush();html+=`<p class="source">${inline(line)}</p>`;}
  else paragraph.push(line.trim());
}
flush();
const document=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>C&amp;B Reference Review · QuickGrowth.AI</title><style>
:root{color-scheme:light}*{box-sizing:border-box}body{margin:0;color:#202824;background:#f2f0e9;font:17px/1.75 system-ui,-apple-system,sans-serif}header{background:#172522;color:#f6f4eb;padding:28px max(5vw,20px)}header b{font-size:22px}header span{display:block;font-size:13px;opacity:.8}main{max-width:1060px;margin:auto;padding:45px 25px 90px}h1{font-size:clamp(32px,5vw,52px);letter-spacing:-1.5px;line-height:1.13}h2{font-size:29px;margin-top:55px;border-top:1px solid #c7ccc3;padding-top:25px;line-height:1.3}h3{font-size:22px;line-height:1.4;margin-top:35px}p{margin:17px 0}a{color:#844322;overflow-wrap:anywhere;text-underline-offset:3px}.cite{font-size:.8em;white-space:nowrap;font-weight:700}table{border-collapse:collapse;width:100%;font-size:14px;background:#fff}th,td{padding:16px;border:1px solid #d5d9cf;text-align:left;vertical-align:top}th{background:#1e3931;color:#fff}.table-scroll{overflow-x:auto}code{font-size:.85em;background:#e2e5dc;padding:2px 5px}.source{font-size:13px;line-height:1.6}footer{border-top:1px solid #c7ccc3;padding:25px;font-size:13px;text-align:center}@media print{body{background:white}h2,h3{break-after:avoid}tr{break-inside:avoid}header{padding:10px}main{padding:5px}a{color:#202824}}
</style></head><body><header><b>QuickGrowth.AI / C&amp;B Garage Custom Builds</b><span>Business objectives and design discovery · Version 1.3 · Proposed / Designed / Local demo / Out of scope</span></header><main>${html}</main><footer>Descriptive research and preliminary design are not implementation, legal advice or authorization. Regulated functions are outside the current prototype.</footer></body></html>`;
await fs.mkdir('artifacts/cb-design-portal/public/documents',{recursive:true});
await fs.writeFile('artifacts/cb-design-portal/public/documents/cb-reference-research.html',document);
console.log(`Rendered research report with ${used.length} verified citation keys and self-contained HTML.`);
