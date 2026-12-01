import { useState } from 'react';
import { Link } from 'wouter';
import { PortalShell, PageHead } from '@/components/portal';

type Node = { id: string; t: string; d: string; screen?: string; kind?: 'start' | 'decision' | 'end' | 'safety' };
const FLOWS: Record<string, { label: string; biz: 'store' | 'market' | 'market-admin' | 'store-admin'; color: string; nodes: Node[] }> = {
  buyer: { label: 'Marketplace buyer', biz: 'market', color: '#1e5e5b', nodes: [
    { id: 'b1', t: 'Explore', d: 'Home feed, categories', screen: 'home', kind: 'start' },
    { id: 'b2', t: 'Set location', d: 'Province / city / km radius', screen: 'location' },
    { id: 'b3', t: 'Search & filter', d: 'Price, category, ship vs pickup', screen: 'search' },
    { id: 'b4', t: 'Listing detail', d: 'Photos, specs, VIN, seller badge', screen: 'vehicle' },
    { id: 'b5', t: 'Trust check?', d: 'Verified seller, safety tips', screen: 'seller', kind: 'decision' },
    { id: 'b6', t: 'Message seller', d: 'In-chat scam hints', screen: 'messages', kind: 'safety' },
    { id: 'b7', t: 'Meet & inspect', d: 'Public, well-lit; inspect before paying', screen: 'safety', kind: 'safety' },
    { id: 'b8', t: 'Done or report', d: 'Mark complete or report', screen: 'report', kind: 'end' },
  ] },
  seller: { label: 'Marketplace seller', biz: 'market', color: '#1e5e5b', nodes: [
    { id: 's1', t: 'Register', d: 'Email, phone verification, province', screen: 'register', kind: 'start' },
    { id: 's2', t: 'Photos', d: 'Up to 6, cover selection', screen: 'sell' },
    { id: 's3', t: 'Vehicle?', d: 'VIN-first or manual fields', screen: 'sell', kind: 'decision' },
    { id: 's4', t: 'Price & location', d: 'CAD, postal (masked), pickup / ship', screen: 'sell' },
    { id: 's5', t: 'Delivery & preview', d: 'Stated cost or $0 pickup or unquoted; submit for admin review', screen: 'preview' },
    { id: 's6', t: 'Pending review', d: 'Not public; cannot be contacted, bought or marked sold', screen: 'manage', kind: 'safety' },
    { id: 's7', t: 'Approved or rejected', d: 'Reason shown; revise and resubmit; edits return to review', screen: 'manage', kind: 'decision' },
    { id: 's8', t: 'Arrange purchase', d: 'Approved feed, buyer messages seller', screen: 'listing', kind: 'end' },
  ] },
  order: { label: 'Store order', biz: 'store', color: '#c4622d', nodes: [
    { id: 'o1', t: 'Discover', d: 'Home, collections, builds', screen: 'home', kind: 'start' },
    { id: 'o2', t: 'Browse & filter', d: 'Category, price, ships-now', screen: 'shop' },
    { id: 'o3', t: 'Product detail', d: 'Size guide or fitment check', screen: 'product' },
    { id: 'o4', t: 'Part fits?', d: 'Fitment tab or ask the shop', screen: 'product', kind: 'decision' },
    { id: 'o5', t: 'Cart', d: 'CAD subtotal, tax estimate', screen: 'cart' },
    { id: 'o6', t: 'Checkout', d: 'Contact → shipping → payment (demo)', screen: 'checkout' },
    { id: 'o7', t: 'Confirmation', d: 'Order number, email', screen: 'confirmation' },
    { id: 'o8', t: 'Track', d: 'Timeline to delivery', screen: 'tracking', kind: 'end' },
  ] },
  entry: { label: 'Free-entry concept', biz: 'store', color: '#c4622d', nodes: [
    { id: 'e1', t: 'Vehicle story', d: 'Home spotlight, concept render', screen: 'home', kind: 'start' },
    { id: 'e2', t: 'Concept page', d: 'No purchase necessary; purchases add nothing', screen: 'giveaway' },
    { id: 'e3', t: 'Rules draft', d: 'Pending professional review', screen: 'giveaway-info' },
    { id: 'e4', t: 'Understand', d: 'Demo acknowledgement, no personal info', screen: 'free-entry', kind: 'decision' },
    { id: 'e5', t: 'Consent', d: 'Rules required; marketing optional, off by default', screen: 'free-entry', kind: 'safety' },
    { id: 'e6', t: 'Confirm', d: 'Local demo reference only', screen: 'free-entry' },
    { id: 'e7', t: 'Build gallery', d: 'Concept renders, no past winners', screen: 'build-gallery' },
    { id: 'e8', t: 'Merch, separately', d: 'Shop on its own merits', screen: 'shop', kind: 'end' },
  ] },
  moderation: { label: 'Moderation', biz: 'market-admin', color: '#d8a227', nodes: [
    { id: 'm1', t: 'Signal', d: 'User report, keyword, price anomaly', screen: 'reported', kind: 'start' },
    { id: 'm2', t: 'Queue', d: 'Prioritised by risk', screen: 'moderation-queue' },
    { id: 'm3', t: 'Review', d: 'Listing, seller history, messages', screen: 'listings' },
    { id: 'm4', t: 'Complete & permitted?', d: 'Price and delivery present; no paid-draw wording', screen: 'moderation-queue', kind: 'decision' },
    { id: 'm5', t: 'Approve', d: 'Listing enters public feed', screen: 'moderation-queue' },
    { id: 'm6', t: 'Reject with reason', d: 'Seller sees reason, can revise', screen: 'moderation-queue', kind: 'safety' },
    { id: 'm7', t: 'Escalate', d: 'Verification or dispute', screen: 'verification' },
    { id: 'm8', t: 'Close', d: 'Audit log entry', screen: 'disputes', kind: 'end' },
  ] },
};

export default function Flows() {
  const [f, setF] = useState<keyof typeof FLOWS>('buyer');
  const [sel, setSel] = useState(0);
  const flow = FLOWS[f];
  const n = flow.nodes[sel];
  return (
    <PortalShell>
      <PageHead k="User journeys & architecture" title={<>Flow <span className="text-copper">charts.</span></>} lede="Click any step to see its intent and jump straight to the live screen that implements it." />
      <section className="px-5 lg:px-10 py-10">
        <div className="flex flex-wrap gap-2">{(Object.keys(FLOWS) as (keyof typeof FLOWS)[]).map((k) => <button key={k} data-testid={`flow-tab-${k}`} onClick={() => { setF(k); setSel(0); }} className={`px-4 h-10 rounded-sm font-display font-black uppercase text-lg transition-colors ${f === k ? 'bg-ink text-bone' : 'border border-ink/20'}`}>{FLOWS[k].label}</button>)}</div>
        <div key={f} className="rise mt-8 bg-ink rounded-sm p-6 md:p-10 blueprint-grid-dark overflow-x-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-10 gap-y-12 min-w-[320px]">
            {flow.nodes.map((node, i) => {
              const on = i === sel;
              const shape = node.kind === 'decision' ? 'rotate-0 [clip-path:polygon(8%_0,92%_0,100%_50%,92%_100%,8%_100%,0_50%)]' : node.kind === 'start' || node.kind === 'end' ? 'rounded-full' : 'rounded-sm';
              return (
                <div key={node.id} className="relative">
                  {i < flow.nodes.length - 1 && <div className="hidden md:block absolute top-1/2 -right-10 w-10 border-t-2 border-dashed border-bone/25" style={{ display: i % 4 === 3 ? 'none' : undefined }} />}
                  <button data-testid={`flow-node-${node.id}`} onClick={() => setSel(i)} className={`w-full text-left px-4 py-4 border-2 transition-all duration-300 ${shape} ${on ? 'text-ink scale-[1.03]' : 'text-bone border-bone/25 hover:border-bone/60'}`} style={on ? { background: flow.color, borderColor: flow.color, color: '#f6f2ea' } : undefined}>
                    <div className="font-mono text-[10px] opacity-70">{String(i + 1).padStart(2, '0')}{node.kind ? ` · ${node.kind}` : ''}</div>
                    <div className="font-display font-black uppercase text-xl leading-tight">{node.t}</div>
                  </button>
                </div>
              );
            })}
          </div>
          <div key={n.id} className="rise mt-10 flex flex-wrap items-center gap-6 border-t border-bone/15 pt-6 text-bone">
            <div className="flex-1 min-w-60"><div className="font-mono text-[10px] uppercase tracking-widest" style={{ color: flow.color === '#1e5e5b' ? '#cfe1dc' : flow.color }}>Step {sel + 1} of {flow.nodes.length}</div><div className="font-display font-black uppercase text-4xl">{n.t}</div><p className="text-bone/70">{n.d}</p></div>
            {n.screen && <Link href={`/preview/${flow.biz}/${n.screen}`} className="h-11 px-5 bg-bone text-ink rounded-sm font-semibold text-[12px] uppercase tracking-wider grid place-items-center hover:bg-copper hover:text-paper transition-colors">Open live screen</Link>}
            <div className="flex gap-2"><button onClick={() => setSel(Math.max(0, sel - 1))} className="h-11 px-4 border border-bone/25 rounded-sm text-sm">Prev</button><button onClick={() => setSel(Math.min(flow.nodes.length - 1, sel + 1))} className="h-11 px-4 border border-bone/25 rounded-sm text-sm">Next</button></div>
          </div>
        </div>
      </section>
      <section className="px-5 lg:px-10 pb-16 grid lg:grid-cols-2 gap-6">
        <div className="border border-ink/15 rounded-sm p-6 bg-paper"><div className="font-display font-black uppercase text-2xl">Recommended architecture (proposal)</div><div className="mt-4 grid gap-2 font-mono text-[12px]">{[['Clients', 'Web (React) · iOS · Android (shared design tokens)'], ['Commerce', 'Headless commerce platform for store catalogue, cart, tax'], ['Marketplace', 'Listings, messaging, moderation services'], ['Trust', 'Phone/ID verification provider, keyword + anomaly rules'], ['Data', 'Canadian-hosted storage where feasible (privacy review)'], ['Admin', 'Role-based dashboards per business']].map(([a, b]) => <div key={a} className="flex gap-3 border-t border-ink/10 pt-2"><span className="w-28 text-copper uppercase">{a}</span><span className="text-ink/75 flex-1">{b}</span></div>)}</div></div>
        <div className="border border-dashed border-destructive/40 rounded-sm p-6"><div className="font-display font-black uppercase text-2xl text-destructive">Excluded functionality</div><p className="text-[12px] text-ink/60 mt-1">The free-entry giveaway concept (no purchase necessary, no purchase advantage) is in scope as a concept only.</p><ul className="mt-3 text-sm space-y-2 text-ink/75">{['Paid raffles, entry packs, paid slots, purchase-linked entries, chance multipliers', 'Sellout-triggered draws, random or automated winner selection', 'Real payments, live auth, live messaging, fulfilment', 'Any representation of regulated activity as legally approved'].map((x) => <li key={x}>— {x}</li>)}</ul><p className="text-[12px] text-ink/55 mt-3">Promotional giveaways and a raffle-oriented concept are recorded as proposed ideas requiring independent Canadian legal and regulatory assessment.</p></div>
      </section>
    </PortalShell>
  );
}
