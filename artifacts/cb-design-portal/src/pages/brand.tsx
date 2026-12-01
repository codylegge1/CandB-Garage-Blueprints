import { useState } from 'react';
import { PortalShell, Eyebrow } from '@/components/portal';
import { MarkA, MarkB, MarkC, OriginalBadge, TurboIcon, Lockup } from '@/components/brand';
import { img } from '@/data/content';

type C = 'A' | 'B' | 'C';
const Mark = ({ c, ...p }: { c: C; fg?: string; bg?: string; accent?: string; size?: number; className?: string }) => (c === 'A' ? <MarkA {...p} /> : c === 'B' ? <MarkB {...p} /> : <MarkC {...p} />);

const INFO: Record<C, { name: string; why: string; best: string }> = {
  A: { name: 'Refined badge', why: 'The circular badge kept intact: type set on a true arc, evened stroke weights and a copper hub as the single colour note.', best: 'Apparel, decals, signage' },
  B: { name: 'Machined plate', why: 'A shield plate with a bold C&B monogram. Reads like a tailgate badge and scales to embroidered patches.', best: 'Parts packaging, premium merch' },
  C: { name: 'Digital glyph', why: 'The turbine reduced to an open ring and six vanes for the very smallest sizes.', best: 'Favicons, notification icons' },
};

export default function Brand() {
  const [c, setC] = useState<C>('A');
  const i = INFO[c];
  return (
    <PortalShell>
      {/* Hero: refined identity visible in the first viewport */}
      <section className="relative overflow-hidden bg-char text-bone" data-testid="section-brand-hero">
        <div className="absolute inset-0 blueprint-grid-dark opacity-70" />
        <div className="relative px-5 lg:px-10 pt-12 pb-12 grid lg:grid-cols-[1.15fr_1fr] gap-10 items-center">
          <div className="rise">
            <div className="flex flex-wrap items-center gap-3"><Eyebrow className="text-copper-soft">Brand identity · v1.3</Eyebrow><span className="font-mono text-[10px] uppercase tracking-[0.16em] border border-signal/50 text-signal px-1.5 py-0.5 rounded-sm">Preliminary artwork · not an approved trademark</span></div>
            <h1 className="font-display font-black uppercase leading-[0.84] mt-4 text-6xl md:text-[104px]">Same badge.<br /><span className="text-copper">Sharper</span> tools.</h1>
            <p className="text-bone/70 mt-5 max-w-xl text-lg">The client’s turbo and crossed wrenches, redrawn as a clean vector icon and paired with a horizontal lockup for headers, apps and packaging.</p>
            <div className="mt-8 p-6 border border-white/10 rounded-sm bg-white/[0.03] w-fit"><Lockup size="lg" /></div>
          </div>
          <div className="relative grid place-items-center rise" style={{ animationDelay: '.15s' }}>
            <div className="relative w-[300px] h-[300px] md:w-[380px] md:h-[380px] rounded-full grid place-items-center" style={{ background: 'radial-gradient(circle at 50% 40%, #2a2b2f 0%, #141518 70%)' }}>
              <img src={img('cb-turbo-refined.svg')} alt="Refined C&B turbo and crossed wrenches icon, preliminary" className="w-[82%] h-[82%] object-contain" />
            </div>
            <div className="absolute -bottom-2 left-0 bg-bone text-ink p-2.5 rounded-sm shadow-xl w-28"><OriginalBadge className="w-full rounded-sm" /><div className="font-mono text-[8.5px] uppercase tracking-widest text-ink/60 mt-1.5">Client original</div></div>
          </div>
        </div>
        <div className="relative border-t border-white/10 grid grid-cols-2 md:grid-cols-5 divide-x divide-white/10">
          {[[96, 'App icon'], [64, 'Header'], [40, 'Tab bar'], [24, 'Favicon'], [16, 'Minimum']].map(([s, l]) => <div key={l} className="p-5 flex flex-col items-center justify-end gap-3 min-h-36"><TurboIcon size={s as number} tile={s === 96 ? '#c4622d' : '#26272b'} /><div className="font-mono text-[10px] uppercase tracking-widest text-bone/50">{l} · {s}px</div></div>)}
        </div>
      </section>

      <section className="px-5 lg:px-10 py-14 grid lg:grid-cols-3 gap-4">
        {[
          ['Dark surface', 'bg-char', <Lockup key="1" />],
          ['Light surface', 'bg-paper border border-ink/10', <Lockup key="2" tone="light" />],
          ['Marketplace sub-brand', 'bg-frost border border-ink/10', <Lockup key="3" tone="light" tile="#1e5e5b" name={<>C<span className="text-copper">&amp;</span>B Marketplace</>} sub="Proposed sub-name" />],
        ].map(([l, cls, el]) => <div key={l as string} className={`${cls as string} rounded-sm p-8 min-h-44 flex flex-col justify-between`}>{el}<div className={`font-mono text-[10px] uppercase tracking-widest mt-6 ${l === 'Dark surface' ? 'text-bone/50' : 'text-ink/50'}`}>{l as string}</div></div>)}
      </section>

      <section className="px-5 lg:px-10 pb-14 grid lg:grid-cols-[1fr_1.3fr] gap-10 items-center">
        <div className="bg-char p-8 rounded-sm"><OriginalBadge className="w-full max-w-sm mx-auto" /><div className="font-mono text-[10px] uppercase tracking-widest text-bone/60 mt-4 text-center">Client original · unaltered</div></div>
        <div><Eyebrow>What we kept, what we refined</Eyebrow><div className="grid sm:grid-cols-2 gap-x-6 gap-y-3 mt-4 text-sm">{[['Kept', 'Turbo, crossed wrenches, circular heritage and EST. 2026.'], ['Refined', 'Turbo vanes and wrench heads redrawn as clean vector paths.'], ['Colour', 'Cream on charcoal with one copper accent at the hub.'], ['Small sizes', 'Icon holds its shape down to 16 px; type moves to the lockup.'], ['Headers', 'Horizontal lockup replaces the tall circle in 64 px bars.'], ['Next step', 'Client approval, then a production vector master and trademark search.']].map(([a, b]) => <div key={a} className="border-t border-ink/10 pt-2"><div className="font-mono text-[10px] uppercase tracking-wider text-copper">{a}</div><div className="text-ink/75">{b}</div></div>)}</div></div>
      </section>

      <section className="px-5 lg:px-10 py-14 bg-ink text-bone">
        <Eyebrow className="text-copper-soft">Supporting badge directions</Eyebrow>
        <div className="flex flex-wrap gap-2 mt-4">{(['A', 'B', 'C'] as C[]).map((k) => <button key={k} data-testid={`button-concept-${k}`} onClick={() => setC(k)} className={`px-5 h-11 rounded-sm font-display font-black uppercase text-lg transition-colors ${c === k ? 'bg-copper text-paper' : 'border border-white/20 text-bone/70 hover:text-bone'}`}>{k} · {INFO[k].name}</button>)}</div>
        <div key={c} className="rise grid lg:grid-cols-[1fr_1.4fr] gap-10 mt-10 items-center">
          <div className="grid place-items-center"><Mark c={c} size={280} /></div>
          <div><div className="font-mono text-[10px] uppercase tracking-widest text-signal">Preliminary · requires client approval</div><h2 className="font-display font-black uppercase text-6xl mt-2">{i.name}</h2><p className="text-bone/75 mt-3 text-lg">{i.why}</p><div className="font-mono text-[11px] uppercase tracking-widest text-copper-soft mt-4">Best for · {i.best}</div></div>
        </div>
        <div key={c + 'apps'} className="rise grid grid-cols-2 md:grid-cols-4 gap-3 mt-12">
          {[['Full colour', <Mark key="1" c={c} size={120} />, '#141518'], ['Monochrome', <Mark key="2" c={c} size={120} fg="#1b1c1f" bg="#eee9df" accent="#1b1c1f" />, '#eee9df'], ['On light', <Mark key="3" c={c} size={120} fg="#eee9df" bg="#1b1c1f" />, '#f6f2ea'], ['On dark', <Mark key="4" c={c} size={120} fg="#141518" bg="#eee9df" />, '#1b1c1f']].map(([l, el, bg]) => <div key={l as string} className="rounded-sm p-5 flex flex-col items-center" style={{ background: bg as string }}>{el}<div className={`font-mono text-[10px] uppercase tracking-widest mt-3 ${bg === '#eee9df' || bg === '#f6f2ea' ? 'text-ink/60' : 'text-bone/60'}`}>{l as string}</div></div>)}
        </div>
        <div className="grid md:grid-cols-[1.3fr_1fr] gap-3 mt-3">
          <div className="relative rounded-sm overflow-hidden min-h-64"><img src={img('cb-merch-studio-v3.jpg')} alt="Concept photography: charcoal hoodie, cap, pin and packaging" className="absolute inset-0 w-full h-full object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-char/90 to-transparent" /><div className="absolute left-5 bottom-5"><TurboIcon size={44} /><div className="font-mono text-[10px] uppercase tracking-widest text-bone/70 mt-2">Merchandise application · concept photography</div></div></div>
          <div className="bg-bone text-ink rounded-sm overflow-hidden"><div className="h-20 bg-char relative"><div className="absolute -bottom-7 left-4 rounded-full border-4 border-bone"><TurboIcon size={56} round /></div></div><div className="p-4 pt-10"><div className="font-semibold text-sm">cbgarage.builds</div><div className="text-[11px] text-ink/60">Custom builds · Apparel · Parts · Canada</div><div className="grid grid-cols-3 gap-1 mt-3">{['cb-editorial-truck-v3.jpg', 'cb-merch-studio-v3.jpg', 'build-concept-engine.jpg'].map((x) => <img key={x} src={img(x)} alt="" className="aspect-square object-cover" />)}</div><div className="font-mono text-[9px] uppercase tracking-widest text-ink/50 mt-2">Social profile mockup · sample handle</div></div></div>
        </div>
      </section>
    </PortalShell>
  );
}
