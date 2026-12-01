import { Link } from 'wouter';
import { ArrowRight, FileDown } from 'lucide-react';
import { PortalShell, Eyebrow, OpenLink } from '@/components/portal';
import { OriginalBadge, MarkA, MarkB, TurboIcon, DemoTag } from '@/components/brand';
import { ScopeLedger } from '@/components/model-scope';
import { DeviceViewer } from './viewer';
import { DELIVERABLES, RECOMMENDATIONS, ASSUMPTIONS, img } from '@/data/content';

export default function Overview() {
  return (
    <PortalShell>
      <section className="relative px-5 lg:px-10 pt-12 pb-16 overflow-hidden blueprint-grid">
        <div className="grid lg:grid-cols-[1.25fr_1fr] gap-10 items-end">
          <div>
            <div className="flex flex-wrap gap-2 items-center"><Eyebrow>Client presentation · Dec 2026</Eyebrow><DemoTag className="text-ink">For approval</DemoTag></div>
            <h1 className="font-display font-black uppercase leading-[0.82] mt-4 text-[64px] sm:text-[96px] xl:text-[132px]">One garage.<br /><span className="text-copper">Two</span> products.</h1>
            <p className="text-lg text-ink/70 mt-6 max-w-xl">A product-discovery review for <strong className="text-ink">C&amp;B Garage Custom Builds</strong>: an automotive lifestyle brand and a Canada-wide marketplace, each with its intended model documented and its general-purpose surfaces designed for web, iOS, Android and admin.</p>
            <div className="flex flex-wrap gap-3 mt-8">
              <Link href="/viewer" data-testid="button-open-viewer" className="inline-flex items-center gap-2 h-12 px-6 bg-ink text-bone font-semibold uppercase tracking-[0.1em] text-[12px] rounded-sm hover:bg-copper transition-colors">Open the prototypes<ArrowRight size={16} /></Link>
              <Link href="/documents" className="inline-flex items-center gap-2 h-12 px-6 border border-ink/30 font-semibold uppercase tracking-[0.1em] text-[12px] rounded-sm hover:border-copper transition-colors"><FileDown size={16} />Blueprints (PDF)</Link>
            </div>
          </div>
          <div className="relative">
            <img src={img('cb-editorial-truck-v3.jpg')} alt="Concept photograph: black custom truck outside a coastal Canadian workshop" className="w-full aspect-[4/5] object-cover rounded-sm" />
            <div className="absolute -left-6 bottom-8 bg-bone border border-ink/15 p-3 rounded-sm shadow-xl w-36 rise" style={{ animationDelay: '.3s' }}><OriginalBadge className="w-full rounded-sm" /><div className="font-mono text-[9px] uppercase tracking-widest text-ink/60 mt-2">Supplied original</div></div>
            <div className="absolute -right-3 top-8 bg-ink p-3 rounded-sm shadow-xl rise" style={{ animationDelay: '.5s' }}><TurboIcon size={72} /><div className="font-mono text-[9px] uppercase tracking-widest text-bone/60 mt-2">Refined icon · prelim.</div></div>
          </div>
        </div>
      </section>

      <section className="border-y border-ink/10 bg-ink text-bone overflow-hidden py-4"><div className="marquee flex whitespace-nowrap w-max font-display font-black uppercase text-3xl gap-12">{Array.from({ length: 2 }).map((_, i) => <span key={i} className="flex gap-12">{['2 websites', '2 native apps', '2 admin dashboards', 'Refined icon + lockup', '1 design system', '13 provinces & territories', 'CAD · km · A1A 1A1', 'FR-ready'].map((t) => <span key={t} className="flex gap-12">{t}<span className="text-copper">+</span></span>)}</span>)}</div></section>

      <section className="px-5 lg:px-10 py-16">
        <div className="flex items-end justify-between flex-wrap gap-4"><div><Eyebrow>01 · Deliverables</Eyebrow><h2 className="font-display font-black uppercase text-5xl md:text-6xl mt-2">What's in the box</h2></div><p className="text-ink/60 max-w-md text-sm">Every item below is live and clickable. Prototypes run entirely on local demo state — no accounts, payments or messages leave this browser.</p></div>
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-ink/15">
          {DELIVERABLES.map((d) => <Link key={d.k} href={d.href} data-testid={`card-deliverable-${d.k}`} className="group border-r border-b border-ink/15 p-5 min-h-40 flex flex-col hover:bg-ink hover:text-bone transition-colors duration-300"><span className="font-mono text-[11px] text-copper">{d.k}</span><span className="font-display font-black uppercase text-2xl mt-auto leading-none">{d.t}</span><span className="text-[13px] opacity-65 mt-1.5">{d.d}</span></Link>)}
          <div className="border-r border-b border-ink/15 p-5 bg-copper text-paper flex flex-col"><span className="font-mono text-[11px]">Status</span><span className="font-display font-black uppercase text-2xl mt-auto">Preliminary</span><span className="text-[13px] opacity-80">All concepts await client approval.</span></div>
        </div>
      </section>

      <section className="grid lg:grid-cols-2">
        <Link href="/automotive" className="group relative min-h-[520px] overflow-hidden bg-char text-bone p-8 lg:p-12 flex flex-col">
          <img src={img('build-detail.jpg')} alt="" className="absolute inset-0 w-full h-full object-cover opacity-45 group-hover:scale-105 transition-transform duration-1000" />
          <div className="relative"><Eyebrow className="text-copper-soft">02 · Business one</Eyebrow><h3 className="font-display font-black uppercase text-6xl md:text-7xl leading-[0.85] mt-2">C&amp;B Garage<br />Store</h3></div>
          <div className="relative mt-auto"><p className="max-w-md text-bone/80">Apparel, merchandise and parts from C&amp;B direct, led by build storytelling. Intended model includes proposed promotional vehicle giveaways associated with merchandise purchases (out of prototype scope).</p><div className="flex gap-2 mt-4 flex-wrap">{['Web', 'iOS', 'Android', 'Admin', 'Build showcase'].map((t) => <span key={t} className="text-[11px] uppercase tracking-wider border border-bone/30 px-2 py-1">{t}</span>)}</div></div>
        </Link>
        <Link href="/marketplace" className="group relative min-h-[520px] overflow-hidden bg-boreal text-frost p-8 lg:p-12 flex flex-col">
          <img src={img('market-rural.jpg')} alt="" className="absolute inset-0 w-full h-full object-cover opacity-35 mix-blend-luminosity group-hover:scale-105 transition-transform duration-1000" />
          <div className="relative"><Eyebrow className="text-copper-soft">03 · Business two</Eyebrow><h3 className="font-display font-black uppercase text-6xl md:text-7xl leading-[0.85] mt-2">C&amp;B<br />Marketplace</h3><div className="font-mono text-[10px] uppercase tracking-widest mt-2 text-frost/70">Proposed sub-name · requires approval</div></div>
          <div className="relative mt-auto"><p className="max-w-md text-frost/85">Intended model: independent sellers propose items for prize draws with numbered paid spots (out of prototype scope). Designed here: browsing, seller profiles, submissions, accounts, support and admin review.</p><div className="flex gap-2 mt-4 flex-wrap">{['Web', 'iOS', 'Android', 'Admin'].map((t) => <span key={t} className="text-[11px] uppercase tracking-wider border border-frost/30 px-2 py-1">{t}</span>)}</div></div>
        </Link>
      </section>

      <section className="px-5 lg:px-10 py-16 grid lg:grid-cols-[1fr_1.6fr] gap-10 items-center">
        <div><Eyebrow>04 · Brand identity</Eyebrow><h2 className="font-display font-black uppercase text-5xl md:text-6xl mt-2 leading-[0.9]">Keep the badge.<br />Sharpen the edges.</h2><p className="text-ink/65 mt-4">The supplied crossed-wrench turbo badge is the identity. A refined vector icon and horizontal lockup carry it into headers, apps and 16-pixel favicons.</p><div className="mt-5"><OpenLink href="/brand">See all concepts</OpenLink></div></div>
        <div className="grid grid-cols-4 gap-3">
          {[[<OriginalBadge key="o" className="w-full aspect-square object-cover" />, 'Original'], [<MarkA key="a" size={999} className="w-full h-auto" />, 'A · Refined'], [<MarkB key="b" size={999} className="w-full h-auto" />, 'B · Premium'], [<img key="c" src={img('cb-turbo-refined.svg')} alt="" className="w-full h-auto" />, 'Refined icon']].map(([el, l], i) => <div key={i} className="bg-char p-3 rounded-sm"><div className="aspect-square grid place-items-center">{el}</div><div className="font-mono text-[9.5px] uppercase tracking-widest text-bone/60 mt-2">{l}</div></div>)}
        </div>
      </section>

      <section className="px-5 lg:px-10 py-16 bg-paper border-y border-ink/10">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-6"><div><Eyebrow>05 · Colour & type</Eyebrow><h2 className="font-display font-black uppercase text-5xl mt-2">Bone, ink, turbo copper, boreal.</h2></div><OpenLink href="/design-system">Design system</OpenLink></div>
        <div className="grid grid-cols-2 md:grid-cols-6 h-auto md:h-48">{[['Char', '#141518', 'text-bone'], ['Ink', '#1B1C1F', 'text-bone'], ['Turbo Copper', '#C4622D', 'text-paper'], ['Boreal', '#1E5E5B', 'text-paper'], ['Signal', '#D8A227', 'text-ink'], ['Bone', '#EEE9DF', 'text-ink']].map(([n, h, t]) => <div key={n} className={`${t} p-4 flex flex-col justify-end min-h-28`} style={{ background: h }}><div className="font-display font-black uppercase text-xl">{n}</div><div className="font-mono text-[11px] opacity-75">{h}</div></div>)}</div>
        <div className="grid md:grid-cols-3 gap-6 mt-8"><div><div className="font-display font-black uppercase text-5xl">Big Shoulders</div><div className="text-[12px] font-mono text-ink/50">Display · condensed industrial</div></div><div><div className="text-3xl font-medium">Instrument Sans</div><div className="text-[12px] font-mono text-ink/50">Body & UI · humanist grotesk</div></div><div><div className="font-mono text-2xl">JetBrains Mono</div><div className="text-[12px] font-mono text-ink/50">Data, specs, VINs, prices</div></div></div>
      </section>

      <section className="px-5 lg:px-10 py-16">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-6"><div><Eyebrow>06 · 07 · 08 · Interface galleries</Eyebrow><h2 className="font-display font-black uppercase text-5xl md:text-6xl mt-2">Try it right here.</h2></div><OpenLink href="/viewer">Full-size viewer</OpenLink></div>
        <DeviceViewer compact />
      </section>

      <section className="px-5 lg:px-10 py-16 grid lg:grid-cols-2 gap-12 border-t border-ink/10">
        <div><Eyebrow>09 · 10 · Research & recommendations</Eyebrow><h2 className="font-display font-black uppercase text-5xl mt-2">What we'd do</h2><ol className="mt-6 space-y-4">{RECOMMENDATIONS.map((r, i) => <li key={i} className="flex gap-4"><span className="font-mono text-copper text-sm pt-0.5">{String(i + 1).padStart(2, '0')}</span><span className="text-ink/80">{r}</span></li>)}</ol><div className="mt-6"><OpenLink href="/research">Read the research</OpenLink></div></div>
        <div className="bg-ink text-bone p-8 rounded-sm h-fit"><Eyebrow className="text-copper-soft">Assumptions & boundaries</Eyebrow><ul className="mt-4 space-y-3 text-sm text-bone/80">{ASSUMPTIONS.map((a) => <li key={a} className="flex gap-3"><span className="w-1.5 h-1.5 bg-copper mt-2 shrink-0" />{a}</li>)}</ul><div className="mt-6 pt-5 border-t border-white/10 text-[12px] text-bone/55">Status vocabulary: Proposed · Designed · Local demo · Out of scope. Regulated features (giveaway entries, paid spots, draws, winners, payments) are documented requirements awaiting independent legal review.</div></div>
      </section>

      <section id="scope" className="px-5 lg:px-10 py-16 border-t border-ink/10 scroll-mt-20" data-testid="section-scope"><Eyebrow>Intended models & implementation status</Eyebrow><h2 className="font-display font-black uppercase text-5xl mt-2">Scope notes</h2><div className="grid xl:grid-cols-2 gap-6 mt-6"><ScopeLedger product="store" /><ScopeLedger product="market" /></div></section>

      <section className="px-5 lg:px-10 py-16 border-t border-ink/10 grid lg:grid-cols-2 gap-6" data-testid="section-journeys">
        {[{ k: 'Automotive · discovery journey', c: 'bg-char text-bone', a: 'text-copper-soft', steps: [['Build showcase', '/preview/store/giveaway'], ['Parts & apparel', '/preview/store/shop'], ['Product detail', '/preview/store/product'], ['Account & support', '/preview/store/account']], note: 'Build storytelling leads into the catalogue. Cart and checkout are a local demo for ordinary goods.' }, { k: 'Marketplace · approval journey', c: 'bg-boreal text-frost', a: 'text-copper-soft', steps: [['Seller submits', '/preview/market/sell'], ['Admin reviews', '/preview/market-admin/moderation-queue'], ['Approved feed', '/preview/market/home'], ['Listing & seller', '/preview/market/listing']], note: 'One local demo source shared by seller, admin and public views. Content review only; not approval of a real draw.' }].map((j) => (
          <div key={j.k} className={`${j.c} rounded-sm p-8`}><Eyebrow className={j.a}>{j.k}</Eyebrow><ol className="mt-5 grid grid-cols-2 md:grid-cols-4 gap-2">{j.steps.map(([t, h], i) => <li key={t}><Link href={h} className="block border border-current/20 hover:bg-white/10 transition-colors p-3 rounded-sm h-full"><span className="font-mono text-[10px] opacity-60">0{i + 1}</span><span className="block font-display font-black uppercase text-xl leading-tight mt-1">{t}</span></Link></li>)}</ol><p className="text-sm opacity-75 mt-4">{j.note}</p></div>
        ))}
      </section>

      <section className="px-5 lg:px-10 py-16 bg-copper text-paper">
        <Eyebrow className="text-paper/80">11 · PDF design documents</Eyebrow>
        <div className="grid md:grid-cols-2 gap-4 mt-6">{[['Automotive E-commerce Website & App Design Blueprint', '/documents/cb-automotive-blueprint.pdf'], ['Canadian Marketplace Website & App Design Blueprint', '/documents/cb-marketplace-blueprint.pdf']].map(([t, h]) => <a key={h} href={`${import.meta.env.BASE_URL.replace(/\/$/, '')}${h}`} download className="group flex items-center gap-5 bg-paper/10 hover:bg-paper hover:text-ink transition-colors p-6 rounded-sm border border-paper/25"><FileDown size={32} /><div className="flex-1"><div className="font-display font-black uppercase text-2xl leading-tight">{t}</div><div className="font-mono text-[11px] opacity-70 mt-1">PDF · v1.3 · prepared by QuickGrowth.AI</div></div><ArrowRight className="group-hover:translate-x-1 transition-transform" /></a>)}</div>
      </section>
    </PortalShell>
  );
}
