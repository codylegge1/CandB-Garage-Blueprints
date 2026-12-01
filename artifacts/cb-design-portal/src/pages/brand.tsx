import { useState } from 'react';
import { PortalShell, PageHead, Eyebrow } from '@/components/portal';
import { MarkA, MarkB, MarkC, OriginalBadge } from '@/components/brand';

type C = 'A' | 'B' | 'C';
const Mark = ({ c, ...p }: { c: C; fg?: string; bg?: string; accent?: string; size?: number; className?: string }) => (c === 'A' ? <MarkA {...p} /> : c === 'B' ? <MarkB {...p} /> : <MarkC {...p} />);

const INFO: Record<C, { name: string; why: string; best: string }> = {
  A: { name: 'Refined Original', why: 'Same circular badge, type on a true arc, evened stroke weights, simplified wrench geometry and a copper turbo hub as the single colour note.', best: 'Apparel, decals, signage' },
  B: { name: 'Premium Automotive', why: 'A machined shield plate with a bold C&B monogram. Reads like a badge on a tailgate; scales to embroidered patches.', best: 'Parts packaging, premium merch, hero lockups' },
  C: { name: 'Modern Digital', why: 'The turbine reduced to an open ring and six vanes. Survives at 16 px, works as an app icon, and anchors both store and marketplace.', best: 'App icons, favicons, social, marketplace' },
};

export default function Brand() {
  const [c, setC] = useState<C>('A');
  const i = INFO[c];
  return (
    <PortalShell>
      <PageHead k="Brand identity · preliminary concepts" title={<>The badge,<br /><span className="text-copper">rebuilt.</span></>} lede="We kept the crossed wrenches, turbo and EST. 2026 — the recognisable core — and refined it in three directions. All redesigned marks are preliminary concepts requiring client approval." />
      <section className="px-5 lg:px-10 py-14 grid lg:grid-cols-[1fr_1.3fr] gap-10 items-center">
        <div className="bg-char p-8 rounded-sm"><OriginalBadge className="w-full max-w-sm mx-auto" /><div className="font-mono text-[10px] uppercase tracking-widest text-bone/60 mt-4 text-center">Supplied original · cropped from 524×1024 source</div></div>
        <div><Eyebrow>Evaluation of the original</Eyebrow><div className="grid sm:grid-cols-2 gap-x-6 gap-y-3 mt-4 text-sm">{[['Recognition', 'Strong. Turbo + wrenches clearly say workshop.'], ['Typography', 'Heavy slab characters; arc spacing uneven on the lower ring.'], ['Symbol', 'Detailed turbo loses definition under ~48 px.'], ['Colour', 'Black/white only — no ownable accent yet.'], ['Legibility', 'Good at large sizes; EST./2026 tags fill in when small.'], ['Scalability', 'Not suitable for favicon or app icon as-is.'], ['Balance', 'Wrench heads slightly off-axis to the turbo.'], ['Source file', 'Raster with ~65% empty canvas; needs a vector master.'], ['Apparel', 'Works well as a chest or back print.'], ['Headers', 'Circle is too tall for a 64 px header; needs a horizontal lockup.']].map(([a, b]) => <div key={a} className="border-t border-ink/10 pt-2"><div className="font-mono text-[10px] uppercase tracking-wider text-copper">{a}</div><div className="text-ink/75">{b}</div></div>)}</div></div>
      </section>

      <section className="px-5 lg:px-10 py-14 bg-ink text-bone">
        <div className="flex flex-wrap gap-2">{(['A', 'B', 'C'] as C[]).map((k) => <button key={k} data-testid={`button-concept-${k}`} onClick={() => setC(k)} className={`px-5 h-11 rounded-sm font-display font-black uppercase text-lg transition-colors ${c === k ? 'bg-copper text-paper' : 'border border-white/20 text-bone/70'}`}>Concept {k} · {INFO[k].name}</button>)}</div>
        <div key={c} className="rise grid lg:grid-cols-[1fr_1.4fr] gap-10 mt-10 items-center">
          <div className="grid place-items-center"><Mark c={c} size={320} /></div>
          <div><div className="inline-block bg-signal text-ink font-mono text-[10px] uppercase tracking-widest px-2 py-1">Preliminary concept · requires client approval</div><h2 className="font-display font-black uppercase text-6xl mt-3">{i.name}</h2><p className="text-bone/75 mt-3 text-lg">{i.why}</p><div className="font-mono text-[11px] uppercase tracking-widest text-copper-soft mt-4">Best for · {i.best}</div></div>
        </div>
        <div key={c + 'apps'} className="rise grid grid-cols-2 md:grid-cols-4 gap-3 mt-12">
          {[['Full colour', <Mark key="1" c={c} size={130} />, '#141518'], ['Monochrome', <Mark key="2" c={c} size={130} fg="#1b1c1f" bg="#eee9df" accent="#1b1c1f" />, '#eee9df'], ['Light background', <Mark key="3" c={c} size={130} fg="#eee9df" bg="#1b1c1f" />, '#f6f2ea'], ['Dark background', <Mark key="4" c={c} size={130} fg="#141518" bg="#eee9df" />, '#1b1c1f']].map(([l, el, bg]) => <div key={l as string} className="rounded-sm p-5 flex flex-col items-center" style={{ background: bg as string }}>{el}<div className={`font-mono text-[10px] uppercase tracking-widest mt-3 ${bg === '#eee9df' || bg === '#f6f2ea' ? 'text-ink/60' : 'text-bone/60'}`}>{l as string}</div></div>)}
        </div>
        <div key={c + 'use'} className="rise grid md:grid-cols-[1fr_1fr_1.3fr_1.3fr] gap-3 mt-3">
          <div className="bg-graphite rounded-sm p-5"><div className="font-mono text-[10px] uppercase tracking-widest text-bone/50">Symbol + app icon</div><div className="flex items-end gap-4 mt-4"><MarkC size={80} bg={c === 'C' ? '#c4622d' : '#1b1c1f'} fg="#f6f2ea" accent="#141518" /><MarkC size={56} /><MarkC size={40} bg="#1e5e5b" /></div></div>
          <div className="bg-graphite rounded-sm p-5"><div className="font-mono text-[10px] uppercase tracking-widest text-bone/50">Favicon 32 / 16</div><div className="mt-4 bg-bone rounded-t-md px-3 py-2 flex items-center gap-2 text-ink text-[12px] w-fit"><MarkC size={16} />C&amp;B Garage — Shop <span className="opacity-40">×</span></div><div className="flex gap-3 mt-3 items-end"><MarkC size={32} /><MarkC size={16} /></div></div>
          <div className="bg-[#2b2d31] rounded-sm p-5 relative overflow-hidden"><div className="font-mono text-[10px] uppercase tracking-widest text-bone/50">Apparel mockup</div><svg viewBox="0 0 200 180" className="w-full mt-2"><path d="M60 20 L40 30 L10 60 L30 85 L45 75 L45 170 L155 170 L155 75 L170 85 L190 60 L160 30 L140 20 C130 35 70 35 60 20Z" fill="#1b1c1f" stroke="#3a3c41" /></svg><div className="absolute left-1/2 top-[52%] -translate-x-1/2"><Mark c={c} size={64} bg="#1b1c1f" /></div></div>
          <div className="bg-bone text-ink rounded-sm overflow-hidden"><div className="h-16 bg-char relative"><div className="absolute -bottom-7 left-4 rounded-full border-4 border-bone overflow-hidden"><Mark c={c === 'B' ? 'C' : c} size={56} /></div></div><div className="p-4 pt-9"><div className="font-semibold text-sm">cbgarage.builds</div><div className="text-[11px] text-ink/60">Custom builds · Apparel · Parts · Canada</div><div className="grid grid-cols-3 gap-1 mt-3">{[0, 1, 2].map((x) => <div key={x} className="aspect-square bg-ink/80" />)}</div><div className="font-mono text-[9px] uppercase tracking-widest text-ink/50 mt-2">Social profile mockup · demo handle</div></div></div>
        </div>
      </section>

      <section className="px-5 lg:px-10 py-14">
        <Eyebrow>Lockups for headers</Eyebrow>
        <div className="grid md:grid-cols-2 gap-3 mt-4">
          <div className="bg-char p-6 rounded-sm flex items-center gap-3"><MarkA size={52} /><div className="font-display font-black uppercase text-3xl text-bone leading-none">C<span className="text-copper">&amp;</span>B Garage<div className="font-mono text-[10px] tracking-[0.3em] text-bone/50 mt-1">Custom Builds · Est. 2026</div></div></div>
          <div className="bg-frost border border-ink/10 p-6 rounded-sm flex items-center gap-3"><MarkC size={52} bg="#1e5e5b" /><div className="font-display font-black uppercase text-3xl text-ink leading-none">C<span className="text-copper">&amp;</span>B Marketplace<div className="font-mono text-[10px] tracking-[0.3em] text-boreal mt-1">Proposed sub-name · pending approval</div></div></div>
        </div>
        <p className="text-sm text-ink/60 mt-6 max-w-3xl">Recommendation: adopt Concept C as the primary digital mark across both products, retain Concept A for apparel and physical goods, and commission a vector master of the original before any production use.</p>
      </section>
    </PortalShell>
  );
}
