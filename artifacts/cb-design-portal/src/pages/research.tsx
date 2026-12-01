import { ExternalLink, Eye, Lightbulb } from 'lucide-react';
import { PortalShell, PageHead, Eyebrow } from '@/components/portal';
import { RESEARCH, RESEARCH_DATE, RESEARCH_LIMITS } from '@/data/content';

const MATRIX = [
  ['Geographic discovery', 'Location-based browsing common', 'Postal + km radius', 'Province → city → radius, with pickup/ship toggle'],
  ['Vehicle listings', 'VIN or manual entry (AutoTrader)', 'Structured fields', 'VIN-first + manual fallback, metric specs, inspection checklist'],
  ['Safety guidance', 'Published help pages (Kijiji, AutoTrader, Meta)', 'Separate pages', 'Inline in listings, messages and meet-up'],
  ['Local collection', 'Online purchase + pickup with code (eBay)', 'Post-purchase QR/code', 'Clear per-listing pickup vs ship; collection code as roadmap item'],
  ['Apparel retail', 'Size/colour/stock/delivery estimate (Cerberus)', 'Standard PDP', 'Separate sizing and fitment data; single-sourced shipping timelines'],
];

export default function Research() {
  return (
    <PortalShell>
      <PageHead k={`Competitor research · verified ${RESEARCH_DATE}`} title={<>What we <span className="text-copper">saw.</span><br />What we think.</>} lede="Observations are what was publicly visible. Hypotheses are design proposals requiring validation. No conversion or traffic figures are claimed." />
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
      <section className="px-5 lg:px-10 pb-16"><div className="bg-ink text-bone rounded-sm p-8"><Eyebrow className="text-copper-soft">Research limits</Eyebrow><ul className="mt-4 grid md:grid-cols-2 gap-3 text-sm text-bone/80">{RESEARCH_LIMITS.map((l) => <li key={l} className="flex gap-2"><span className="text-copper">—</span>{l}</li>)}</ul></div></section>
    </PortalShell>
  );
}
