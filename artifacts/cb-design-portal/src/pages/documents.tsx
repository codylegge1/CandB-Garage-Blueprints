import { FileDown } from 'lucide-react';
import { PortalShell, PageHead, base } from '@/components/portal';
import { TurboIcon, QGMark } from '@/components/brand';
import { ScopeLedger } from '@/components/model-scope';
import { BLUEPRINT_OUTLINES, RESEARCH_REPORT } from '@/data/content';

const DOCS = [
  { key: 'automotive' as const, title: 'Automotive Lifestyle Brand Website & Mobile Application Design Blueprint', file: '/documents/cb-automotive-blueprint.pdf', bg: 'bg-char text-bone', accent: '#c4622d' },
  { key: 'marketplace' as const, title: 'Canadian Marketplace Website & Mobile Application Design Blueprint', file: '/documents/cb-marketplace-blueprint.pdf', bg: 'bg-boreal text-frost', accent: '#f1efe9' },
];

export default function Documents() {
  return (
    <PortalShell>
      <PageHead k="PDF design review documents" title={<>The <span className="text-copper">blueprints.</span></>} lede="Version 1.3: intended business models, Cerberus reference findings, refined identity and captures of the rendered general-purpose screens, with proposed and regulated features clearly marked. Prepared by QuickGrowth.AI · no development pricing." />
      <section className="px-5 lg:px-10 py-12 grid lg:grid-cols-2 gap-8">
        {DOCS.map((d) => (
          <article key={d.key} className="grid gap-5">
            <div className={`${d.bg} aspect-[1.414] rounded-sm p-8 flex flex-col shadow-xl relative overflow-hidden`}>
              <div className="absolute -right-16 -bottom-16 opacity-15 spin-slow"><TurboIcon size={300} tile={null} /></div>
              <div className="flex justify-between items-start relative"><QGMark /><span className="font-mono text-[10px] uppercase tracking-widest opacity-60">v1.3 · Dec 2026</span></div>
              <div className="mt-auto relative"><div className="font-mono text-[10px] uppercase tracking-[0.24em]" style={{ color: d.accent }}>Prepared for C&amp;B Garage Custom Builds</div><h2 className="font-display font-black uppercase text-3xl md:text-4xl leading-[0.92] mt-2 max-w-md">{d.title}</h2></div>
            </div>
            <a href={`${base}${d.file}`} download data-testid={`button-download-${d.key}`} className="h-12 bg-ink text-bone rounded-sm flex items-center justify-center gap-2 uppercase tracking-[0.1em] text-[12px] font-semibold hover:bg-copper transition-colors"><FileDown size={16} />Download PDF</a>
            <div><div className="font-mono text-[10px] uppercase tracking-widest text-ink/50 mb-2">Document contents · {BLUEPRINT_OUTLINES[d.key].length} pages</div><ol className="columns-1 sm:columns-2 text-sm gap-6">{BLUEPRINT_OUTLINES[d.key].map((s, i) => <li key={s} className="flex gap-2 py-1 border-b border-ink/10 break-inside-avoid"><span className="font-mono text-[11px] text-copper w-6">{String(i + 1).padStart(2, '0')}</span>{s}</li>)}</ol></div>
          </article>
        ))}
      </section>
      <section id="scope" className="px-5 lg:px-10 pb-12 grid xl:grid-cols-2 gap-6 scroll-mt-20"><ScopeLedger product="store" /><ScopeLedger product="market" /></section>
      <section className="px-5 lg:px-10 pb-14"><a href={`${base}${RESEARCH_REPORT}`} data-testid="link-research-report" className="flex flex-wrap items-center gap-5 border border-ink/20 rounded-sm p-6 hover:border-copper transition-colors"><FileDown size={28} className="text-copper" /><div className="flex-1"><div className="font-display font-black uppercase text-2xl">Business objectives & reference research</div><div className="text-sm text-ink/60">32 cited public sources + client screenshot review · intended models and scope status · source and evidence limitations · no financial claims</div></div><span className="font-mono text-[11px] text-ink/50">{RESEARCH_REPORT}</span></a></section>
    </PortalShell>
  );
}
