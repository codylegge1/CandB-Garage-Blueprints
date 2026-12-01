import { ExternalLink, Eye, Lightbulb, FileDown } from 'lucide-react';
import { PortalShell, PageHead, Eyebrow, base } from '@/components/portal';
import { RESEARCH, RESEARCH_DATE, RESEARCH_LIMITS, RESEARCH_REPORT } from '@/data/content';
import { REFERENCE_REVIEW, LEGAL_QUESTIONS } from '@/data/product-roles';
import { ProductRoleMatrix, ScopeLedger } from '@/components/model-scope';

const MATRIX = [
  ['Geographic discovery', 'Location-based browsing common', 'Postal + km radius', 'Province → city → radius, with pickup/ship toggle'],
  ['Vehicle listings', 'VIN or manual entry (AutoTrader)', 'Structured fields', 'VIN-first + manual fallback, metric specs, inspection checklist'],
  ['Safety guidance', 'Published help pages (Kijiji, AutoTrader, Meta)', 'Separate pages', 'Inline in listings, messages and meet-up'],
  ['Local collection', 'Online purchase + pickup with code (eBay)', 'Post-purchase QR/code', 'Clear per-listing pickup vs ship; collection code as roadmap item'],
  ['Community promotion', 'Promotion-led home with entry offers tied to purchases (Cerberus, observed)', 'Purchase-linked entries', 'Build story up front; proposed giveaway module documented for legal review'],
  ['Listing publication', 'General group tools support post-approval queues (Meta help)', 'Post then moderate', 'Admin approval before public; missing price or delivery blocks approval'],
  ['Delivery pricing', 'Drip-pricing guidance favours attainable totals (Competition Bureau)', 'Shipping revealed late', 'Item + stated delivery = known total before tax; unquoted transport labelled'],
  ['Apparel retail', 'Size/colour/stock/delivery estimate (Cerberus)', 'Standard PDP', 'Separate sizing and fitment data; single-sourced shipping timelines'],
];

export default function Research() {
  return (
    <PortalShell>
      <PageHead k={`Reference review · accessed ${RESEARCH_DATE}`} title={<>What the references<br /><span className="text-copper">actually advertise.</span></>} lede="Descriptive findings from the Cerberus Collective storefront and the client-supplied Western Waffles reference, alongside the intended models, implementation status and questions for independent legal review." />
      <section id="reference-review" className="px-5 lg:px-10 pt-10" data-testid="section-reference-review">
        <Eyebrow>Client screenshots + public-page review · v1.3</Eyebrow>
        <div className="grid lg:grid-cols-2 gap-4 mt-5">{REFERENCE_REVIEW.map(item=><article key={item.title} className="p-6 border border-ink/15 rounded-sm bg-paper">
          <h2 className="font-display font-black uppercase text-2xl">{item.title}</h2><p className="text-sm mt-3">{item.evidence}</p><p className="mt-3 text-xs text-ink/60">{item.status}</p>
          {item.url && <a className="mt-4 inline-flex gap-2 items-center text-xs text-boreal underline" href={item.url} target="_blank" rel="noreferrer">Public source<ExternalLink size={12} /></a>}
        </article>)}</div>
        <p className="mt-5 text-sm text-ink/70">Descriptive findings only, with no financial claims. Client-provided participant names and faces are not republished.</p>
      </section>
      <section className="px-5 lg:px-10 py-12 grid md:grid-cols-2 gap-4">
        {RESEARCH.map((r) => (
          <article key={r.url} className="border border-ink/15 rounded-sm bg-paper p-6" data-testid={`card-research-${r.name}`}>
            <div className="flex justify-between gap-4"><div><Eyebrow>{r.role}</Eyebrow><h2 className="font-display font-black uppercase text-3xl mt-1">{r.name}</h2></div><a href={r.url} target="_blank" rel="noreferrer" aria-label="Open source" className="text-ink/50 hover:text-copper"><ExternalLink size={18} /></a></div>
            <a href={r.url} target="_blank" rel="noreferrer" className="font-mono text-[11px] text-boreal break-all hover:underline">{r.url}</a>
            <div className="mt-4"><div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-ink/50"><Eye size={12} />Observed</div><ul className="mt-2 space-y-1.5 text-sm">{r.observed.map((o) => <li key={o} className="flex gap-2"><span className="w-1.5 h-1.5 bg-ink mt-2 shrink-0" />{o}</li>)}</ul></div>
            <div className="mt-4"><div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-copper"><Lightbulb size={12} />Hypothesis</div><ul className="mt-2 space-y-1.5 text-sm text-ink/75">{r.hypotheses.map((o) => <li key={o} className="flex gap-2 italic"><span className="w-1.5 h-1.5 border border-copper mt-2 shrink-0" />{o}</li>)}</ul></div>
            {r.note && <p className="mt-4 text-[12px] text-ink/55 border-t border-ink/10 pt-3">Limit: {r.note}</p>}
            <div className="font-mono text-[10px] text-ink/40 mt-3">Accessed {RESEARCH_DATE}</div>
          </article>
        ))}
      </section>
      <section className="px-5 lg:px-10 pb-12">
        <Eyebrow>Comparison matrix</Eyebrow>
        <div className="overflow-x-auto mt-4 border border-ink/15 rounded-sm"><table className="w-full text-sm min-w-[720px]"><thead className="bg-ink text-bone text-left"><tr>{['Dimension', 'Observed in public sources', 'Typical pattern', 'C&B proposal'].map((h) => <th key={h} className="px-4 py-3 font-mono text-[11px] uppercase tracking-wider font-normal">{h}</th>)}</tr></thead><tbody>{MATRIX.map((r) => <tr key={r[0]} className="border-t border-ink/10">{r.map((c, i) => <td key={i} className={`px-4 py-3 ${i === 0 ? 'font-semibold' : i === 3 ? 'text-copper' : 'text-ink/75'}`}>{c}</td>)}</tr>)}</tbody></table></div>
      </section>
      <section className="px-5 lg:px-10 pb-12" data-testid="section-operating-model">
        <Eyebrow>Operating model · observed vs proposed</Eyebrow>
        <h2 className="font-display font-black uppercase text-4xl md:text-5xl mt-2">Intended model vs designed surfaces.</h2>
        <div className="grid lg:grid-cols-3 gap-4 mt-6">
          {[['Intended models', 'Automotive: merchandise and parts with proposed promotional vehicle giveaways associated with purchases. Marketplace: independent sellers proposing items for prize draws with numbered paid spots.', 'border-ink/20'], ['Designed surfaces', 'Storefront, catalogue, build showcase, accounts and support; marketplace browsing, seller profiles, submissions and help; two admin consoles. Cart and content review run as local demos.', 'border-boreal/40'], ['Deferred & legal review', 'Entries, paid spots, allocation, draws, winners and payments are Out of scope. These require independent Canadian legal review before design.', 'border-copper/50']].map(([t, d, c]) => <div key={t} className={`border-t-4 ${c} bg-paper border-x border-b border-x-ink/10 border-b-ink/10 p-6 rounded-sm`}><div className="font-display font-black uppercase text-2xl">{t}</div><p className="text-sm text-ink/70 mt-2">{d}</p></div>)}
        </div>
        <a href={`${base}${RESEARCH_REPORT}`} data-testid="link-research-report" className="mt-6 inline-flex items-center gap-2 h-12 px-6 bg-ink text-bone rounded-sm uppercase tracking-[0.1em] text-[12px] font-semibold hover:bg-copper transition-colors"><FileDown size={16} />Download full reference research report</a>
      </section>
      <section id="scope" className="px-5 lg:px-10 pb-12 scroll-mt-20" data-testid="section-scope"><Eyebrow>Scope notes · Proposed / Designed / Local demo / Out of scope</Eyebrow><div className="grid xl:grid-cols-2 gap-6 mt-4"><ScopeLedger product="store" /><ScopeLedger product="market" /></div>
        <div className="mt-6 border border-ink/15 rounded-sm bg-paper p-6" data-testid="section-legal-questions"><div className="font-display font-black uppercase text-2xl">Questions for independent legal review</div><ol className="mt-3 grid md:grid-cols-2 gap-x-8 gap-y-2 text-sm text-ink/75">{LEGAL_QUESTIONS.map((q, i) => <li key={q} className="flex gap-3"><span className="font-mono text-[11px] text-copper pt-0.5">{String(i + 1).padStart(2, '0')}</span>{q}</li>)}</ol><p className="text-[11px] text-ink/50 mt-3">Questions only. Nothing here is legal advice or a compliance determination.</p></div></section>
      <section className="px-5 lg:px-10 pb-12 grid xl:grid-cols-2 gap-6"><ProductRoleMatrix product="store" /><ProductRoleMatrix product="market" /></section>
      <section className="px-5 lg:px-10 pb-16"><div className="bg-ink text-bone rounded-sm p-8"><Eyebrow className="text-copper-soft">Research limits</Eyebrow><ul className="mt-4 grid md:grid-cols-2 gap-3 text-sm text-bone/80">{RESEARCH_LIMITS.map((l) => <li key={l} className="flex gap-2"><span className="text-copper">—</span>{l}</li>)}</ul></div></section>
    </PortalShell>
  );
}
