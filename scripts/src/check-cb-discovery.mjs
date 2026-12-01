import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import {createDiscoveryPages,discoveryData} from './cb-discovery-content.mjs';

const root=path.resolve(import.meta.dirname,'../..');
const content=await fs.readFile(path.join(root,'artifacts/cb-design-portal/src/data/content.ts'),'utf8');
const outlines=content.slice(content.indexOf('export const BLUEPRINT_OUTLINES'));
let checks=0;
const check=(condition,message)=>{assert.ok(condition,message);checks++;};
const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');

check(/giveaways associated with merchandise purchases/.test(discoveryData.automotive.intended),'Automotive objective is retained');
check(/numbered paid spots/.test(discoveryData.marketplace.intended),'Marketplace objective is retained');
check(/not intended to be a conventional/.test(discoveryData.marketplace.intended),'General browsing is not substituted for the intended business');

for(const business of ['automotive','marketplace']){
  // Fixtures exercise document content/ordering only. They are not screenshot or UI proof.
  const fixture={data:'data:image/jpeg;base64,',width:390,height:844};
  const pages=createDiscoveryPages({
    business,captures:{brand:{name:'portal-brand'},system:{name:'portal-design-system'}},
    selectCapture:()=>fixture,imagePage:()=>'<p>Capture fixture</p>',
    blocks:entries=>entries.map(([a,b])=>`<h3>${escape(a)}</h3><p>${escape(b)}</p>`).join(''),
    flow:steps=>steps.join(' → '),esc:escape,sourcesFor:()=>[],
    coverImage:'',markImage:'',
  });
  const match=outlines.match(new RegExp(`  ${business}: \\[([^\\n]+)\\]`));
  const portalTitles=Array.from(match?.[1]?.matchAll(/'([^']*)'/g)??[]).map(x=>x[1]);
  check(pages.length===29,`${business}: 29 document pages`);
  check(JSON.stringify(portalTitles)===JSON.stringify(pages.map(p=>p.title)),`${business}: website contents match PDF ordering`);
  check(pages[1].html.includes(escape(discoveryData[business].intended)),`${business}: original objective appears in executive summary`);
  check(/outside the current prototype/.test(pages[1].html),`${business}: scope stated in executive summary`);
  check(pages.some(p=>p.kicker==='REGULATORY DEPENDENCIES'),`${business}: independent-review questions included`);
  check(pages.some(p=>p.kicker==='FEATURE STATUS REGISTER'),`${business}: feature status register included`);
}

const storeScreens=content.match(/export const STORE_SCREENS = \[([^\n]+)\]/)?.[1]??'';
check(!storeScreens.includes("'free-entry'")&&!storeScreens.includes("'giveaway-info'"),'No substituted free-entry journey in active viewer screens');
for(const file of ['cb-turbo-refined.svg','cb-editorial-truck-v3.jpg','cb-merch-studio-v3.jpg','cb-tool-cabinet-v3.jpg']){
  const stat=await fs.stat(path.join(root,'artifacts/cb-design-portal/public/img',file));
  check(stat.size>1000,`Original concept asset exists: ${file}`);
}
console.log(`PASS: ${checks} discovery/document contracts. These do not validate legal approval, backend security or real transactions.`);
