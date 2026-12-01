import assert from 'node:assert/strict';
import { validateListing, breakdown, loadListings, PRICE_RE, POSTAL_RE } from '../../artifacts/cb-design-portal/src/proto/demo-state';

const valid = {
  title:'Sample winter wheel set',price:780,prov:'ON',postal:'P7B 5E1',city:'Thunder Bay',
  delivery:'fixed' as const,deliveryCost:45,areas:'Ontario',transport:'seller' as const,
};
let checks=0;
const check=(condition:unknown)=>{assert.ok(condition);checks++;};
check(validateListing(valid,true).length===0);
for(const price of [null,0,-1,NaN,Infinity,10.555,10000000]) check(validateListing({...valid,price},true).length>0);
for(const deliveryCost of [null,-1,NaN,Infinity,1.234]) check(validateListing({...valid,deliveryCost},true).length>0);
check(validateListing({...valid,deliveryCost:0},true).length===0);
check(validateListing({...valid,prov:'ZZ'},true).length>0);
check(validateListing({...valid,postal:'P7B trailing'},false).length>0);
check(validateListing({...valid,postal:'P7B'},true).length>0);
check(validateListing({...valid,areas:''},true).length>0);
check(validateListing({...valid,transport:null},true).length>0);
check(validateListing({...valid,delivery:null},true).length>0);
check(PRICE_RE.test('780.25') && !PRICE_RE.test('780.255'));
check(POSTAL_RE.test('A1A 1A1') && !POSTAL_RE.test('D1D 1D1'));
assert.equal(breakdown(valid).total,825);checks++;
assert.equal(breakdown({...valid,delivery:'pickup',deliveryCost:0}).total,780);checks++;
assert.equal(breakdown({...valid,delivery:'quote',deliveryCost:null}).known,false);checks++;
assert.equal(breakdown({...valid,deliveryCost:null}).total,null);checks++;
assert.equal(breakdown({...valid,price:null}).total,null);checks++;
assert.equal(breakdown({...valid,price:0.1,deliveryCost:0.2}).total,0.3);checks++;
const seeds=loadListings();
check(seeds.some(l=>l.status==='pending' && validateListing(l).length===0));
check(seeds.some(l=>l.status==='pending' && validateListing(l).length>0));
check(seeds.some(l=>l.status==='rejected' && Boolean(l.reason)));
check(seeds.filter(l=>l.status==='approved').every(l=>validateListing(l).length===0));
console.log(`PASS: ${checks} demo validation/price/seed assertions. No browser, live transaction or legal compliance test.`);
