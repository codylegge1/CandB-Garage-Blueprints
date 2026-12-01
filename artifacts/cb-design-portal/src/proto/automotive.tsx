import { useState } from 'react';
import { ArrowRight, Check, ShieldCheck, Ban, FileText, Gauge, Wrench, MapPin, RotateCcw, Info, Scale } from 'lucide-react';
import { img } from '@/data/content';
import { DemoTag } from '@/components/brand';
import { loadAck, saveAck, type EntryAck } from './demo-state';

const btn = 'inline-flex items-center justify-center gap-2 font-semibold uppercase tracking-[0.08em] text-[12px] px-5 h-11 rounded-sm transition-all duration-200 active:scale-[0.98]';
type Go = (s: string) => void;

/** Reusable disclosure: merchandise never grants entries. */
export function NoEntryNote({ className = '', light = false }: { className?: string; light?: boolean }) {
  return (
    <div data-testid="note-no-entry" className={`flex gap-2.5 items-start text-[12px] leading-snug border rounded-sm px-3 py-2.5 ${light ? 'border-ink/20 text-ink/75 bg-ink/[0.03]' : 'border-copper/40 text-bone/75 bg-copper/[0.07]'} ${className}`}>
      <Ban size={14} className="text-copper shrink-0 mt-0.5" />
      <span><strong className={light ? 'text-ink' : 'text-bone'}>Merchandise is sold on its own.</strong> Purchases never grant giveaway entries and never improve anyone's chances. Free entry is a separate concept flow.</span>
    </div>
  );
}

function ConceptBanner({ children = 'Concept only · no giveaway is live · pending professional review' }: { children?: string }) {
  return <div data-testid="banner-concept" className="bg-signal text-ink text-center font-mono text-[10.5px] tracking-[0.16em] uppercase py-2 px-4">{children}</div>;
}

const RULES_FACTS = [
  ['No purchase necessary', 'Entry would be free. Buying merchandise is never required.'],
  ['Purchases add nothing', 'Orders do not create entries, extra entries or any advantage.'],
  ['One free path', 'A single free-entry form, identical for every participant.'],
] as const;

export function CommunitySpotlight({ go, app }: { go: Go; app: boolean }) {
  return (
    <section data-testid="section-community-build" className="relative overflow-hidden">
      <div className={`relative ${app ? 'h-[520px]' : 'h-[620px] md:h-[760px]'}`}>
        <img src={img('build-concept-truck.jpg')} alt="Concept render of a charcoal and copper C&B custom crew-cab truck" className="absolute inset-0 w-full h-full object-cover slow-zoom" />
        <div className="absolute inset-0 bg-gradient-to-r from-char via-char/70 to-char/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-char via-transparent to-transparent" />
        <div className={`absolute inset-0 flex flex-col justify-end ${app ? 'p-5' : 'p-6 md:p-14'} max-w-3xl`}>
          <div className="flex flex-wrap gap-2 items-center"><span className="font-mono text-[10px] tracking-[0.3em] uppercase text-copper-soft">Community build · concept 01</span><DemoTag className="text-signal border-signal/60">Concept render</DemoTag></div>
          <h2 className={`font-display font-black uppercase leading-[0.84] mt-3 ${app ? 'text-5xl' : 'text-6xl md:text-[120px]'}`}>The Bay<br /><span className="text-copper">Build</span> 01.</h2>
          <p className="text-bone/75 mt-4 max-w-lg text-[15px]">A proposed community vehicle, built in the open and documented weld by weld. If approved, it could be given away through a <strong className="text-bone">free-entry</strong> concept. Merchandise stays a separate thing you buy because you like it.</p>
          <div className="grid grid-cols-3 max-w-md mt-6 border border-white/15 divide-x divide-white/15 text-center">
            {[['Free', 'Entry concept'], ['$0', 'Purchase needed'], ['0', 'Entries from orders']].map(([a, b]) => <div key={b} className="py-3"><div className="font-display font-black text-3xl text-copper-soft">{a}</div><div className="text-[9.5px] uppercase tracking-wider text-bone/60">{b}</div></div>)}
          </div>
          <div className="flex flex-wrap gap-3 mt-6">
            <button data-testid="button-home-giveaway" onClick={() => go('giveaway')} className={`${btn} bg-bone text-ink hover:bg-copper hover:text-paper`}>See the concept<ArrowRight size={14} /></button>
            <button onClick={() => go('build-gallery')} className={`${btn} border border-bone/30 hover:border-copper`}>Build gallery</button>
          </div>
        </div>
      </div>
      <div className={`grid ${app ? 'grid-cols-1' : 'md:grid-cols-3'} border-y border-white/10 divide-y md:divide-y-0 md:divide-x divide-white/10`}>
        {[['01', 'Merch, independently', 'Hoodies, parts and shop goods are priced and sold on their own merits.'], ['02', 'Builds, in the open', 'Concept builds documented as stories, never as products you buy into.'], ['03', 'Free entry, if approved', 'One identical, free path for everyone. Rules pending professional review.']].map(([k, t, d]) => (
          <div key={k} className="p-6 md:p-8 group hover:bg-white/[0.03] transition-colors"><div className="font-mono text-[11px] text-copper">{k}</div><div className="font-display font-black uppercase text-2xl mt-2">{t}</div><p className="text-sm text-bone/60 mt-1.5">{d}</p></div>
        ))}
      </div>
    </section>
  );
}

export function GiveawayConcept({ go, app }: { go: Go; app: boolean }) {
  const pad = app ? 'px-4' : 'px-6 lg:px-14';
  return (
    <div data-testid="screen-giveaway">
      <ConceptBanner />
      <section className={`relative ${app ? 'h-[460px]' : 'h-[640px]'} overflow-hidden`}>
        <img src={img('build-concept-truck.jpg')} alt="Concept render of the proposed community build vehicle" className="absolute inset-0 w-full h-full object-cover slow-zoom" />
        <div className="absolute inset-0 bg-gradient-to-t from-char via-char/50 to-char/10" />
        <div className={`absolute bottom-0 ${pad} pb-8 md:pb-14 max-w-4xl`}>
          <DemoTag className="text-signal border-signal/60">Proposed concept · not a live giveaway</DemoTag>
          <h1 className={`font-display font-black uppercase leading-[0.84] mt-3 ${app ? 'text-5xl' : 'text-6xl md:text-[124px]'}`}>Built by<br />the bay.<br /><span className="text-copper">Free</span> to enter.</h1>
        </div>
      </section>
      <section className={`${pad} py-10 md:py-14 grid gap-8 ${app ? '' : 'md:grid-cols-[1.3fr_1fr]'}`}>
        <div>
          <div className="font-mono text-[10px] tracking-[0.25em] text-copper uppercase">The vehicle · concept spec</div>
          <h2 className="font-display font-black uppercase text-4xl md:text-5xl mt-1">Bay Build 01</h2>
          <p className="text-bone/70 mt-3 max-w-xl">A proposed showcase truck. Every spec below is a design placeholder for the concept render, not a confirmed vehicle, value or prize.</p>
          <div className="grid grid-cols-2 gap-px bg-white/10 border border-white/10 mt-6">
            {[[Gauge, 'Platform', 'Full-size crew cab (TBD)'], [Wrench, 'Build focus', 'Suspension, billet trim, interior'], [MapPin, 'Built in', 'Red Deer, AB (proposed)'], [FileText, 'Prize details', 'Pending professional review']].map(([I, a, b]) => { const Icon = I as typeof Gauge; return <div key={a as string} className="bg-char p-4"><Icon size={16} className="text-copper" /><div className="text-[10px] uppercase tracking-widest text-bone/45 mt-2">{a as string}</div><div className="text-sm mt-0.5">{b as string}</div></div>; })}
          </div>
          <img src={img('build-concept-engine.jpg')} alt="Concept render of the build's engine bay" className="w-full aspect-[16/9] object-cover rounded-sm mt-6" />
        </div>
        <aside className="h-fit md:sticky md:top-28 border border-white/15 rounded-sm p-6 bg-graphite/40">
          <div className="font-mono text-[10px] uppercase tracking-widest text-copper">Proposed entry model</div>
          <ul className="mt-4 space-y-4">{RULES_FACTS.map(([a, b]) => <li key={a} className="flex gap-3"><span className="w-6 h-6 rounded-full bg-copper text-paper grid place-items-center shrink-0"><Check size={13} /></span><div><div className="font-semibold">{a}</div><div className="text-sm text-bone/60">{b}</div></div></li>)}</ul>
          <div className="mt-5 p-3 border border-dashed border-white/20 text-[12px] text-bone/60 rounded-sm">No dates, odds, prize value or winner selection are shown because none have been approved. Entry rules would be finalised with professional legal review before anything goes live.</div>
          <button data-testid="button-start-free-entry" onClick={() => go('free-entry')} className={`${btn} bg-copper text-paper w-full mt-5`}>Try the free-entry demo<ArrowRight size={14} /></button>
          <button data-testid="button-giveaway-rules" onClick={() => go('giveaway-info')} className={`${btn} border border-bone/25 w-full mt-2`}>Proposed rules & disclosures</button>
        </aside>
      </section>
      <section className={`${pad} pb-14`}>
        <div className="border-y border-white/10 py-8 grid md:grid-cols-[auto_1fr_auto] gap-6 items-center">
          <Ban className="text-copper" size={36} />
          <div><div className="font-display font-black uppercase text-3xl">The shop and the build stay separate.</div><p className="text-bone/60 text-sm mt-1">Buying a hoodie does not enter you, add entries, or improve your chances. There are no entry packs, paid slots or bonus multipliers in this concept.</p></div>
          <button onClick={() => go('shop')} className={`${btn} border border-bone/25`}>Shop merch on its own</button>
        </div>
      </section>
    </div>
  );
}

export function FreeEntry({ go, app, flash }: { go: Go; app: boolean; flash: (t: string) => void }) {
  const [ack, setAck] = useState<EntryAck | null>(loadAck);
  const [step, setStep] = useState(0);
  const [understand, setUnderstand] = useState(false);
  const [rules, setRules] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const pad = app ? 'px-4 py-6' : 'px-6 lg:px-14 py-12';
  const submit = () => {
    const a = { ref: 'DEMO-' + Math.random().toString(36).slice(2, 7).toUpperCase(), at: new Date().toLocaleString('en-CA'), marketing };
    saveAck(a); setAck(a); flash('Demo acknowledgement saved on this device only');
  };
  if (ack) return (
    <div data-testid="screen-free-entry-done"><ConceptBanner>Local demo confirmation · no real entry exists</ConceptBanner>
      <div className={`${pad} max-w-xl mx-auto text-center rise`}>
        <div className="w-16 h-16 mx-auto rounded-full border-2 border-copper grid place-items-center"><Check className="text-copper" size={28} /></div>
        <div className="font-mono text-[11px] uppercase tracking-widest text-bone/50 mt-6" data-testid="text-demo-ref">Demo reference {ack.ref}</div>
        <h1 className="font-display font-black uppercase text-5xl mt-2">Acknowledged. Locally.</h1>
        <p className="text-bone/65 mt-3">This simulates what a free-entry confirmation could look like. No giveaway is running, no entry was created and nothing left this browser.</p>
        <dl className="mt-6 text-left border border-white/10 divide-y divide-white/10 rounded-sm text-sm">
          {[['Saved', ack.at], ['Purchase required', 'No'], ['Entries from purchases', 'None, ever'], ['Marketing emails', ack.marketing ? 'Opted in (demo, nothing sent)' : 'Not opted in'], ['Personal info collected', 'None']].map(([a, b]) => <div key={a} className="flex justify-between px-4 py-2.5"><dt className="text-bone/55">{a}</dt><dd className="font-mono text-[12px]">{b}</dd></div>)}
        </dl>
        <div className="flex flex-wrap gap-3 justify-center mt-6">
          <button onClick={() => go('giveaway-info')} className={`${btn} border border-bone/25`}>Proposed rules</button>
          <button data-testid="button-clear-entry" onClick={() => { saveAck(null); setAck(null); setStep(0); setUnderstand(false); setRules(false); setMarketing(false); flash('Demo acknowledgement cleared'); }} className={`${btn} border border-bone/25`}><RotateCcw size={14} />Reset demo</button>
          <button onClick={() => go('home')} className={`${btn} bg-copper text-paper`}>Back to home</button>
        </div>
      </div>
    </div>
  );
  const box = 'flex gap-3 items-start p-4 border rounded-sm cursor-pointer transition-colors';
  return (
    <div data-testid="screen-free-entry"><ConceptBanner>Simulated free-entry flow · demo only · no personal info</ConceptBanner>
      <div className={`${pad} max-w-2xl`}>
        <div className="font-mono text-[10px] tracking-[0.25em] text-copper uppercase">Bay Build 01 · free entry concept</div>
        <h1 className="font-display font-black uppercase text-5xl md:text-6xl mt-1">No purchase. No catch.</h1>
        <div className="flex gap-2 mt-6">{['Understand', 'Consent', 'Confirm'].map((s, i) => <div key={s} className="flex-1"><div className={`h-1 rounded-full transition-colors duration-500 ${i <= step ? 'bg-copper' : 'bg-white/10'}`} /><div className={`text-[11px] uppercase tracking-wider mt-2 ${i === step ? 'text-bone' : 'text-bone/45'}`}>{i + 1}. {s}</div></div>)}</div>
        <div key={step} className="mt-6 grid gap-3 rise">
          {step === 0 && <>
            <div className="border border-white/10 rounded-sm p-5 text-sm text-bone/70 space-y-2"><p className="flex gap-2"><Info size={15} className="text-copper shrink-0 mt-0.5" />This is a design prototype. A real version would ask for contact details only after rules are professionally approved.</p><p className="flex gap-2"><ShieldCheck size={15} className="text-copper shrink-0 mt-0.5" />Here, no name, email, phone or address is requested.</p></div>
            <label className={`${box} ${understand ? 'border-copper bg-copper/[0.07]' : 'border-white/15'}`}><input data-testid="check-understand" type="checkbox" checked={understand} onChange={(e) => setUnderstand(e.target.checked)} className="accent-[#c4622d] mt-1" /><span className="text-sm">I understand this is a <strong>demo</strong>, no giveaway is live, and buying merchandise never creates or improves an entry.</span></label>
            <button data-testid="button-entry-next" disabled={!understand} onClick={() => setStep(1)} className={`${btn} bg-copper text-paper disabled:opacity-40`}>Continue</button>
          </>}
          {step === 1 && <>
            <label className={`${box} ${rules ? 'border-copper bg-copper/[0.07]' : 'border-white/15'}`}><input data-testid="check-rules" type="checkbox" checked={rules} onChange={(e) => setRules(e.target.checked)} className="accent-[#c4622d] mt-1" /><span className="text-sm"><strong>Required:</strong> I have read the <button type="button" onClick={() => go('giveaway-info')} className="underline text-copper-soft">proposed rules draft</button> and know it is pending professional review.</span></label>
            <label className={`${box} ${marketing ? 'border-copper bg-copper/[0.07]' : 'border-white/15'}`}><input data-testid="check-marketing" type="checkbox" checked={marketing} onChange={(e) => setMarketing(e.target.checked)} className="accent-[#c4622d] mt-1" /><span className="text-sm"><strong>Optional, separate:</strong> Send me C&amp;B drop and build emails. Off by default. Saying no has no effect on the free-entry concept.</span></label>
            <div className="flex gap-3"><button onClick={() => setStep(0)} className={`${btn} border border-bone/25`}>Back</button><button data-testid="button-entry-next-2" disabled={!rules} onClick={() => setStep(2)} className={`${btn} bg-copper text-paper flex-1 disabled:opacity-40`}>Review</button></div>
          </>}
          {step === 2 && <>
            <dl className="border border-white/10 divide-y divide-white/10 rounded-sm text-sm">{[['Concept', 'Bay Build 01 (concept render)'], ['Cost to enter', '$0.00, no purchase'], ['Effect of any order', 'None'], ['Marketing consent', marketing ? 'Yes (optional)' : 'No'], ['Stored where', 'This browser only']].map(([a, b]) => <div key={a} className="flex justify-between px-4 py-2.5"><dt className="text-bone/55">{a}</dt><dd>{b}</dd></div>)}</dl>
            <div className="flex gap-3"><button onClick={() => setStep(1)} className={`${btn} border border-bone/25`}>Back</button><button data-testid="button-entry-submit" onClick={submit} className={`${btn} bg-copper text-paper flex-1`}>Save demo acknowledgement</button></div>
          </>}
        </div>
      </div>
    </div>
  );
}

export function GiveawayRules({ go, app }: { go: Go; app: boolean }) {
  const sections: [string, string][] = [
    ['Status', 'Draft for discussion. Not approved terms. No giveaway is open, scheduled or promised.'],
    ['Entry method', 'Proposed: one free online entry form per person. No purchase, payment or account upgrade required or rewarded.'],
    ['Purchases', 'Merchandise orders would never create entries, add entries, or change any chance of receiving the vehicle.'],
    ['Eligibility', 'To be defined with professional review (for example age of majority and provincial residency). Quebec participation may carry additional requirements; to be confirmed.'],
    ['Opening and closing', 'No dates set. A real closing date and time zone would be published only after approval.'],
    ['Prize description', 'Concept vehicle only. Final description, approximate value, registration, taxes and transfer responsibilities pending review.'],
    ['Selection and contact', 'Method not defined in this prototype. Any skill-testing requirement or selection process would be set by professional advisers.'],
    ['Delivery of prize', 'Proposed: pickup in Alberta or delivery arrangements disclosed in final rules. Costs and responsibilities to be confirmed.'],
    ['Privacy', 'Any real entry data would be handled under a privacy notice reviewed for PIPEDA and Quebec Law 25. Marketing consent stays separate and optional.'],
  ];
  return (
    <div data-testid="screen-giveaway-rules"><ConceptBanner>Proposed disclosures · pending professional review · not legal terms</ConceptBanner>
      <div className={`${app ? 'px-4 py-6' : 'px-6 lg:px-14 py-12'} max-w-3xl`}>
        <Scale className="text-copper" size={30} />
        <h1 className="font-display font-black uppercase text-5xl md:text-6xl mt-2">Proposed rules draft</h1>
        <p className="text-bone/60 mt-2">Written in plain language so the client and advisers can react to it. Nothing here is a legal guarantee.</p>
        <dl className="mt-8 border-t border-white/10">{sections.map(([a, b], i) => <div key={a} className="grid md:grid-cols-[200px_1fr] gap-2 py-4 border-b border-white/10"><dt className="font-mono text-[11px] uppercase tracking-wider text-copper">{String(i + 1).padStart(2, '0')} · {a}</dt><dd className="text-sm text-bone/80">{b}</dd></div>)}</dl>
        <div className="flex flex-wrap gap-3 mt-8"><button onClick={() => go('free-entry')} className={`${btn} bg-copper text-paper`}>Free-entry demo</button><button onClick={() => go('giveaway')} className={`${btn} border border-bone/25`}>Back to concept</button></div>
      </div>
    </div>
  );
}

const BUILDS = [
  ['build-concept-truck.jpg', 'Bay Build 01', 'Concept render · proposed community build', 'Charcoal crew cab, copper billet trim, documented from bare frame.'],
  ['build-concept-engine.jpg', 'Copper Bay', 'Concept render · engine detail study', 'Billet inlet, braided lines and anodized hardware explorations.'],
  ['build-detail.jpg', 'Shop study 014', 'Workshop photo · design reference', 'Turbo detail used for the brand photography direction.'],
  ['hero-truck.jpg', 'Northern Series', 'Concept render · drop photography', 'Hero vehicle styling for apparel campaigns.'],
] as const;

export function BuildGallery({ go, app }: { go: Go; app: boolean }) {
  const [i, setI] = useState(0);
  const b = BUILDS[i];
  return (
    <div data-testid="screen-build-gallery"><ConceptBanner>Build archive · concept renders and design references · no past winners exist</ConceptBanner>
      <div className={app ? 'px-4 py-6' : 'px-6 lg:px-14 py-12'}>
        <div className="font-mono text-[10px] tracking-[0.25em] text-copper uppercase">Build gallery</div>
        <h1 className="font-display font-black uppercase text-5xl md:text-7xl mt-1">From the bay.</h1>
        <div className={`grid gap-4 mt-8 ${app ? '' : 'md:grid-cols-[2fr_1fr]'}`}>
          <figure key={i} className="relative overflow-hidden rounded-sm rise"><img src={img(b[0])} alt={b[1]} className="w-full aspect-[16/10] object-cover" /><figcaption className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-char to-transparent"><DemoTag className="text-signal border-signal/60">{b[2]}</DemoTag><div className="font-display font-black uppercase text-4xl mt-2">{b[1]}</div><p className="text-sm text-bone/70">{b[3]}</p></figcaption></figure>
          <div className={`grid gap-3 ${app ? 'grid-cols-4' : ''}`}>{BUILDS.map((x, j) => <button key={x[1]} data-testid={`button-build-${j}`} onClick={() => setI(j)} className={`relative overflow-hidden rounded-sm text-left border-2 transition-colors ${j === i ? 'border-copper' : 'border-transparent opacity-70 hover:opacity-100'}`}><img src={img(x[0])} alt="" className={`w-full object-cover ${app ? 'aspect-square' : 'h-24'}`} />{!app && <span className="absolute bottom-1 left-2 font-display font-black uppercase text-lg drop-shadow">{x[1]}</span>}</button>)}</div>
        </div>
        <div className="mt-8 grid md:grid-cols-2 gap-4"><NoEntryNote /><button onClick={() => go('giveaway')} className={`${btn} border border-bone/25`}>Free-entry concept<ArrowRight size={14} /></button></div>
      </div>
    </div>
  );
}
