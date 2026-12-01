import { useState } from 'react';
import { ArrowRight, Gauge, Wrench, MapPin, FileText, Layers, Hammer, Camera, Archive } from 'lucide-react';
import { img } from '@/data/content';
import { DemoTag } from '@/components/brand';

const btn = 'inline-flex items-center justify-center gap-2 font-semibold uppercase tracking-[0.08em] text-[12px] px-5 h-11 rounded-sm transition-all duration-200 active:scale-[0.98]';
type Go = (s: string) => void;

/** Small, factual cart note: ordinary goods, local demo. */
export function LocalCartNote({ className = '' }: { className?: string }) {
  return (
    <div data-testid="note-local-demo-cart" className={`flex gap-2.5 items-center text-[11.5px] leading-snug text-bone/55 ${className}`}>
      <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] px-1.5 py-0.5 border border-copper/40 text-copper-soft rounded-sm">Local demo</span>
      <span>Merchandise cart for ordinary goods. Stored in this browser only; no payment is collected.</span>
    </div>
  );
}

/** Home-page build story. Showcase only, no promotional mechanics. */
export function CommunitySpotlight({ go, app }: { go: Go; app: boolean }) {
  return (
    <section data-testid="section-community-build" className="relative overflow-hidden">
      <div className={`relative ${app ? 'h-[520px]' : 'h-[620px] md:h-[760px]'}`}>
        <img src={img('build-concept-truck.jpg')} alt="Concept photograph of a charcoal and copper C&B custom crew-cab truck" className="absolute inset-0 w-full h-full object-cover slow-zoom" />
        <div className="absolute inset-0 bg-gradient-to-r from-char via-char/70 to-char/5" />
        <div className="absolute inset-0 bg-gradient-to-t from-char via-transparent to-transparent" />
        <div className={`absolute inset-0 flex flex-col justify-end ${app ? 'p-5' : 'p-6 md:p-14'} max-w-3xl`}>
          <div className="flex flex-wrap gap-2 items-center"><span className="font-mono text-[10px] tracking-[0.3em] uppercase text-copper-soft">Build showcase · 01</span><DemoTag className="text-bone/70">Concept photography</DemoTag></div>
          <h2 className={`font-display font-black uppercase leading-[0.84] mt-3 ${app ? 'text-5xl' : 'text-6xl md:text-[120px]'}`}>The Bay<br /><span className="text-copper">Build</span> 01.</h2>
          <p className="text-bone/75 mt-4 max-w-lg text-[15px]">A proposed showcase truck, documented from bare frame to finished stance. The build gives the brand its proof: every part on the shelf has a place on a real bench.</p>
          <div className="flex flex-wrap gap-3 mt-7">
            <button data-testid="button-home-giveaway" onClick={() => go('giveaway')} className={`${btn} bg-bone text-ink hover:bg-copper hover:text-paper`}>Inside the build<ArrowRight size={14} /></button>
            <button onClick={() => go('build-gallery')} className={`${btn} border border-bone/30 hover:border-copper`}>Build gallery</button>
          </div>
        </div>
      </div>
      <div className={`grid ${app ? 'grid-cols-1' : 'md:grid-cols-3'} border-y border-white/10 divide-y md:divide-y-0 md:divide-x divide-white/10`}>
        {[['01', 'Frame & stance', 'Suspension geometry, wheel fitment and ride height worked out on paper first.'], ['02', 'Billet details', 'Copper-anodized trim and machined hardware that also appear in the parts catalogue.'], ['03', 'Shop journal', 'Each stage photographed and written up for the community.']].map(([k, t, d]) => (
          <div key={k} className="p-6 md:p-8 group hover:bg-white/[0.03] transition-colors"><div className="font-mono text-[11px] text-copper">{k}</div><div className="font-display font-black uppercase text-2xl mt-2">{t}</div><p className="text-sm text-bone/60 mt-1.5">{d}</p></div>
        ))}
      </div>
    </section>
  );
}

const STAGES = [
  [Layers, 'Teardown', 'Platform chosen, frame inspected, parts list drafted.'],
  [Hammer, 'Fabrication', 'Brackets, billet trim and inlet hardware machined in-house.'],
  [Wrench, 'Assembly', 'Suspension, braided lines and interior trim fitted and torqued.'],
  [Camera, 'Documentation', 'Photographed for the journal and apparel campaigns.'],
] as const;

/** /preview/store/giveaway — non-transactional build showcase / product discovery. */
export function BuildShowcase({ go, app }: { go: Go; app: boolean }) {
  const pad = app ? 'px-4' : 'px-6 lg:px-14';
  const [stage, setStage] = useState(0);
  return (
    <div data-testid="screen-build-showcase">
      <section className={`relative ${app ? 'h-[480px]' : 'h-[680px]'} overflow-hidden`}>
        <img src={img('build-concept-truck.jpg')} alt="Concept photograph of the proposed Bay Build 01 showcase truck" className="absolute inset-0 w-full h-full object-cover slow-zoom" />
        <div className="absolute inset-0 bg-gradient-to-t from-char via-char/45 to-char/5" />
        <div className={`absolute bottom-0 ${pad} pb-8 md:pb-14 max-w-5xl`}>
          <div className="flex flex-wrap gap-2 items-center"><span className="font-mono text-[10px] tracking-[0.3em] uppercase text-copper-soft">Build showcase · Bay Build 01</span><DemoTag className="text-bone/70">Concept · specs are placeholders</DemoTag></div>
          <h1 className={`font-display font-black uppercase leading-[0.84] mt-3 ${app ? 'text-5xl' : 'text-6xl md:text-[124px]'}`}>Frame up.<br /><span className="text-copper">Built</span> in the bay.</h1>
        </div>
      </section>
      <section className={`${pad} py-10 md:py-14 grid gap-10 ${app ? '' : 'md:grid-cols-[1.25fr_1fr]'}`}>
        <div>
          <div className="font-mono text-[10px] tracking-[0.25em] text-copper uppercase">Concept specification</div>
          <h2 className="font-display font-black uppercase text-4xl md:text-5xl mt-1">What goes into it</h2>
          <p className="text-bone/70 mt-3 max-w-xl">A showcase vehicle the brand can photograph, document and design merchandise around. Specs are design placeholders, not a confirmed vehicle or value.</p>
          <div className="grid grid-cols-2 gap-px bg-white/10 border border-white/10 mt-6">
            {[[Gauge, 'Platform', 'Full-size crew cab (TBD)'], [Wrench, 'Build focus', 'Suspension, billet trim, interior'], [MapPin, 'Workshop', 'Alberta (proposed)'], [FileText, 'Documentation', 'Journal entries per stage']].map(([I, a, b]) => { const Icon = I as typeof Gauge; return <div key={a as string} className="bg-char p-4"><Icon size={16} className="text-copper" /><div className="text-[10px] uppercase tracking-wider text-bone/50 mt-2">{a as string}</div><div className="text-sm mt-0.5">{b as string}</div></div>; })}
          </div>
          <figure className="mt-6 relative overflow-hidden rounded-sm"><img src={img('build-concept-engine.jpg')} alt="Concept photograph of the build's engine bay" className="w-full aspect-[16/9] object-cover" /><figcaption className="absolute left-3 bottom-3 font-mono text-[10px] uppercase tracking-widest bg-char/80 px-2 py-1">Engine bay study · concept photography</figcaption></figure>
        </div>
        <aside className="h-fit md:sticky md:top-28">
          <div className="font-mono text-[10px] uppercase tracking-widest text-copper">Build stages</div>
          <ol className="mt-4 border-l border-white/15">
            {STAGES.map(([I, t, d], i) => { const Icon = I; const on = i === stage; return (
              <li key={t}><button data-testid={`button-stage-${i}`} onClick={() => setStage(i)} className={`w-full text-left pl-5 pr-3 py-4 relative transition-colors ${on ? 'bg-white/[0.04]' : 'hover:bg-white/[0.02]'}`}>
                <span className={`absolute -left-[5px] top-6 w-2.5 h-2.5 rounded-full transition-colors ${on ? 'bg-copper' : 'bg-bone/25'}`} />
                <div className="flex items-center gap-2"><Icon size={15} className={on ? 'text-copper' : 'text-bone/50'} /><span className="font-display font-black uppercase text-xl">{t}</span><span className="ml-auto font-mono text-[10px] text-bone/40">0{i + 1}</span></div>
                <p className={`text-sm text-bone/60 mt-1 overflow-hidden transition-all duration-300 ${on ? 'max-h-20 opacity-100' : 'max-h-0 opacity-0'}`}>{d}</p>
              </button></li>); })}
          </ol>
          <div className="grid gap-2 mt-6">
            <button data-testid="button-showcase-parts" onClick={() => go('parts')} className={`${btn} bg-copper text-paper w-full`}>Shop the parts on this build<ArrowRight size={14} /></button>
            <button data-testid="button-showcase-gallery" onClick={() => go('build-gallery')} className={`${btn} border border-bone/25 w-full`}>Build gallery</button>
          </div>
        </aside>
      </section>
    </div>
  );
}

/** Legacy routes /free-entry and /giveaway-info — informational status panel only. */
export function DeferredModule({ go, app }: { go: Go; app: boolean }) {
  return (
    <div data-testid="screen-deferred-module" className={`${app ? 'px-4 py-8' : 'px-6 lg:px-14 py-16'} max-w-3xl`}>
      <div className="flex items-center gap-3"><span className="w-11 h-11 rounded-sm border border-white/15 grid place-items-center"><Archive size={18} className="text-copper" /></span><span className="font-mono text-[10px] uppercase tracking-[0.24em] text-bone/55">Module status · deferred</span></div>
      <h1 className="font-display font-black uppercase text-5xl md:text-6xl mt-5 leading-[0.9]">Promotional giveaway module</h1>
      <p className="text-bone/70 mt-4 text-[15px]">The client’s intended model includes promotional vehicle giveaways associated with merchandise purchases. That module is documented as a requirement and is outside the current prototype scope pending independent legal review.</p>
      <dl className="mt-8 border-t border-white/10 text-sm">
        {[['Client objective', 'Proposed', 'Vehicle giveaways associated with merchandise purchases.'], ['This prototype', 'Out of scope', 'No entry forms, allocation, draws or winner selection are designed or implemented.'], ['Next step', 'Proposed', 'Independent legal review of the regulatory questions listed in the design documents.']].map(([a, s, b]) => (
          <div key={a} className="grid md:grid-cols-[180px_110px_1fr] gap-2 py-4 border-b border-white/10"><dt className="font-mono text-[11px] uppercase tracking-wider text-bone/50">{a}</dt><dd className="font-mono text-[10px] uppercase tracking-wider text-copper-soft">{s}</dd><dd className="text-bone/80">{b}</dd></div>
        ))}
      </dl>
      <div className="flex flex-wrap gap-3 mt-8">
        <button data-testid="button-deferred-showcase" onClick={() => go('giveaway')} className={`${btn} bg-copper text-paper`}>View the build showcase</button>
        <button onClick={() => go('home')} className={`${btn} border border-bone/25`}>Back to store</button>
      </div>
    </div>
  );
}

const BUILDS = [
  ['build-concept-truck.jpg', 'Bay Build 01', 'Concept photography · proposed showcase build', 'Charcoal crew cab, copper billet trim, documented from bare frame.'],
  ['build-concept-engine.jpg', 'Copper Bay', 'Concept photography · engine detail study', 'Billet inlet, braided lines and anodized hardware explorations.'],
  ['build-detail.jpg', 'Shop study 014', 'Concept photography · design reference', 'Turbo detail used for the brand photography direction.'],
  ['hero-truck.jpg', 'Northern Series', 'Concept photography · campaign styling', 'Hero vehicle styling for apparel campaigns.'],
] as const;

export function BuildGallery({ go, app }: { go: Go; app: boolean }) {
  const [i, setI] = useState(0);
  const b = BUILDS[i];
  return (
    <div data-testid="screen-build-gallery">
      <div className={app ? 'px-4 py-6' : 'px-6 lg:px-14 py-12'}>
        <div className="flex flex-wrap items-center gap-3"><span className="font-mono text-[10px] tracking-[0.25em] text-copper uppercase">Build gallery</span><DemoTag className="text-bone/60">Concept imagery · no completed-build claims</DemoTag></div>
        <h1 className="font-display font-black uppercase text-5xl md:text-7xl mt-1">From the bay.</h1>
        <div className={`grid gap-4 mt-8 ${app ? '' : 'md:grid-cols-[2fr_1fr]'}`}>
          <figure key={i} className="relative overflow-hidden rounded-sm rise"><img src={img(b[0])} alt={b[1]} className="w-full aspect-[16/10] object-cover" /><figcaption className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-char to-transparent"><div className="font-mono text-[10px] uppercase tracking-widest text-copper-soft">{b[2]}</div><div className="font-display font-black uppercase text-3xl md:text-5xl">{b[1]}</div><p className="text-bone/70 text-sm max-w-md">{b[3]}</p></figcaption></figure>
          <div className={`grid gap-3 ${app ? 'grid-cols-4' : ''}`}>{BUILDS.map((x, j) => <button key={x[1]} data-testid={`button-build-${j}`} onClick={() => setI(j)} className={`relative overflow-hidden rounded-sm text-left border-2 transition-colors ${j === i ? 'border-copper' : 'border-transparent opacity-70 hover:opacity-100'}`}><img src={img(x[0])} alt="" className={`w-full object-cover ${app ? 'aspect-square' : 'aspect-[16/7]'}`} />{!app && <span className="absolute left-3 bottom-2 font-display font-black uppercase text-lg">{x[1]}</span>}</button>)}</div>
        </div>
        <div className="mt-8 flex flex-wrap gap-3"><button onClick={() => go('giveaway')} className={`${btn} border border-bone/25`}>Bay Build 01 showcase<ArrowRight size={14} /></button><button onClick={() => go('journal')} className={`${btn} border border-bone/25`}>Shop journal</button></div>
      </div>
    </div>
  );
}
