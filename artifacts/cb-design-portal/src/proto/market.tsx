import { useMemo, useState } from 'react';
import { Search, Heart, PlusSquare, MessageCircle, User, Compass, MapPin, ShieldCheck, Flag, ChevronRight, ChevronLeft, Camera, Check, BadgeCheck, Bell, Settings, HelpCircle, Send, AlertTriangle, Gauge, Calendar, Truck, Eye, Pencil, Trash2, Store, Filter, X } from 'lucide-react';
import { LISTINGS, type Listing, MARKET_CATS, PROVINCES, cad, img } from '@/data/content';
import { useDemoListings, breakdown, type DemoListing } from './demo-state';
import { SellForm, PreviewSubmit, ManageListings, DeliveryBreakdown, StatusPill, EMPTY_DRAFT, listingToDraft, type Draft } from './market-listings';

function toCard(d: DemoListing): Listing {
  const o = LISTINGS.find((x) => x.id === d.id);
  return { id: d.id, title: d.title, price: breakdown(d).total ?? d.price ?? 0, city: d.city, prov: d.prov, cat: d.cat, img: d.img, km: d.km, year: d.year, vin: d.vin, seller: d.seller, verified: o?.verified ?? false, posted: d.posted, cond: d.cond, pickup: d.delivery === 'pickup' ? 'Local pickup · $0' : d.delivery === 'fixed' ? `Delivery ${cad(d.deliveryCost ?? 0)}` : 'Transport unquoted', desc: d.desc };
}
function usePublic() { return useDemoListings().filter((x) => x.status === 'approved').map(toCard); }
import { MarkC, DemoTag } from '@/components/brand';
import { StatusBar, type AppMode } from './store';

const btn = 'inline-flex items-center justify-center gap-2 font-semibold text-[13px] px-5 h-11 rounded-lg transition-transform duration-200 active:scale-[0.98]';

function MarketWordmark() {
  return <div className="flex items-center gap-2"><MarkC size={28} bg="#1e5e5b" fg="#f1efe9" accent="#c4622d" /><div className="leading-none"><div className="font-display font-black text-[18px] uppercase text-ink">C<span className="text-copper">&amp;</span>B Marketplace</div><div className="font-mono text-[8.5px] tracking-[0.2em] text-boreal uppercase mt-0.5">Proposed name · pending approval</div></div></div>;
}

export function MarketApp({ initial = 'home', mode = 'web', listingId }: { initial?: string; mode?: AppMode; listingId?: string }) {
  const [screen, setScreen] = useState(initial);
  const [lid, setLid] = useState(listingId ?? (initial === 'vehicle' ? 'l1' : 'l4'));
  const [saved, setSaved] = useState<string[]>(['l1', 'l5']);
  const [prov, setProv] = useState('All');
  const [cat, setCat] = useState('All');
  const [q, setQ] = useState('');
  const [toast, setToast] = useState('');
  const [draft, setDraft] = useState<Draft>(initial === 'preview' ? { ...EMPTY_DRAFT, delivery: 'fixed', deliveryCost: '45', areas: 'Ontario and Manitoba (sample coverage)', transport: 'seller' } : EMPTY_DRAFT);
  const [editingId, setEditingId] = useState<string | null>(null);
  const edit = (l: DemoListing | null) => { setEditingId(l ? l.id : null); setDraft(l ? listingToDraft(l) : EMPTY_DRAFT); };
  const app = mode !== 'web';
  const go = (s: string, id?: string) => { if (id) setLid(id); setScreen(s); document.getElementById('mk-scroll')?.scrollTo({ top: 0 }); };
  const flash = (t: string) => { setToast(t); setTimeout(() => setToast(''), 1800); };
  const toggle = (id: string) => { setSaved((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id])); flash(saved.includes(id) ? 'Removed from saved' : 'Listing saved'); };
  const ctx = { go, saved, toggle, prov, setProv, cat, setCat, q, setQ, app, flash, lid };

  const body = (() => {
    switch (screen) {
      case 'splash': return <button onClick={() => go('onboarding')} className="w-full min-h-[700px] grid place-items-center bg-boreal text-frost"><div className="text-center rise"><MarkC size={100} bg="#f1efe9" fg="#1e5e5b" /><div className="font-display font-black uppercase text-3xl mt-4">C&amp;B Marketplace</div><div className="font-mono text-[10px] tracking-[0.3em] opacity-60 mt-1">COAST TO COAST TO COAST</div></div></button>;
      case 'onboarding': return <Onboard go={go} />;
      case 'register': return <Register go={go} />;
      case 'browse': return <Browse {...ctx} />;
      case 'search': return <Results {...ctx} />;
      case 'location': return <Location {...ctx} />;
      case 'listing': case 'vehicle': return <Detail {...ctx} />;
      case 'seller': return <Seller {...ctx} />;
      case 'saved': return <SavedGrid ctx={ctx} />;
      case 'sell': return <SellForm key={editingId ?? 'new'} draft={draft} setDraft={setDraft} editingId={editingId} go={go} app={app} />;
      case 'preview': return <PreviewSubmit draft={draft} editingId={editingId} go={go} flash={flash} onDone={() => edit(null)} />;
      case 'manage': return <ManageListings go={go} flash={flash} edit={edit} />;
      case 'messages': return <Messages flash={flash} go={go} app={app} />;
      case 'report': return <Report go={go} flash={flash} />;
      case 'safety': return <Safety />;
      case 'help': return <Help />;
      case 'notifications': return <Notes go={go} />;
      case 'profile': return <Profile go={go} />;
      case 'dashboard': return <UserDash go={go} />;
      case 'settings': return <SettingsScreen flash={flash} />;
      default: return <HomeM {...ctx} />;
    }
  })();
  const chromeless = screen === 'splash' || screen === 'onboarding';
  return (
    <div className="relative h-full min-h-[100dvh] bg-frost text-ink flex flex-col font-sans" data-testid="proto-market">
      {app && <StatusBar mode={mode} light />}
      {!chromeless && (
        <header className="sticky top-0 z-40 bg-frost/90 backdrop-blur border-b border-ink/10">
          <div className={`flex items-center gap-4 ${app ? 'px-4 h-12' : 'px-6 lg:px-10 h-16'}`}>
            {app && !['home', 'browse', 'saved', 'sell', 'messages', 'profile'].includes(screen) ? <button onClick={() => go('home')} className="flex items-center text-sm"><ChevronLeft size={18} />Back</button> : <button onClick={() => go('home')} data-testid="link-market-home"><MarketWordmark /></button>}
            {!app && (
              <form onSubmit={(e) => { e.preventDefault(); go('search'); }} className="hidden md:flex flex-1 max-w-xl items-center bg-white/70 border border-ink/15 rounded-lg h-10 focus-within:border-boreal transition-colors">
                <Search size={16} className="ml-3 text-ink/40" /><input data-testid="input-market-search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search trucks, sleds, tools…" className="flex-1 bg-transparent px-2 outline-none text-sm" />
                <button type="button" onClick={() => go('location')} className="flex items-center gap-1 text-[12px] px-3 border-l border-ink/10 h-full text-boreal"><MapPin size={13} />{prov === 'All' ? 'All Canada' : prov}</button>
              </form>
            )}
            <div className="ml-auto flex items-center gap-4">
              {!app && <nav className="hidden lg:flex gap-5 text-sm text-ink/70">{[['browse', 'Categories'], ['safety', 'Safety centre'], ['help', 'Help']].map(([k, l]) => <button key={k} onClick={() => go(k)} className="hover:text-boreal">{l}</button>)}</nav>}
              <button aria-label="Notifications" onClick={() => go('notifications')}><Bell size={19} /></button>
              {!app && <button onClick={() => go('sell')} data-testid="button-post" className={`${btn} bg-copper text-paper h-9 hidden md:inline-flex`}>Post a listing</button>}
              {!app && <button aria-label="Profile" onClick={() => go('dashboard')} className="hidden md:grid w-9 h-9 rounded-full bg-boreal text-frost place-items-center text-xs font-semibold">MT</button>}
            </div>
          </div>
        </header>
      )}
      <div id="mk-scroll" className="flex-1 overflow-y-auto no-scrollbar"><div key={screen + lid} className="rise">{body}</div>
        {!app && !chromeless && <footer className="mt-16 bg-ink text-frost px-6 lg:px-10 py-10 pb-24 md:pb-10 grid md:grid-cols-4 gap-8 text-sm"><div><div className="font-display font-black uppercase text-xl">C&amp;B Marketplace</div><p className="text-frost/50 mt-2 text-[12px]">Fixed-price buying and selling across all 13 provinces and territories. A C&amp;B Garage company (proposed).</p></div>{[['Buy', ['browse', 'search', 'saved']], ['Sell', ['sell', 'manage', 'dashboard', 'preview']], ['Trust', ['safety', 'report', 'help', 'settings']]].map(([h, ks]) => <div key={h as string}><div className="font-mono text-[10px] uppercase tracking-widest text-frost/40 mb-2">{h as string}</div>{(ks as string[]).map((k) => <button key={k} onClick={() => go(k)} className="block capitalize py-1 text-frost/75 hover:text-copper-soft">{k}</button>)}</div>)}</footer>}
      </div>
      {!chromeless && (
        <nav className={`${app ? 'flex' : 'flex md:hidden'} sticky bottom-0 z-30 bg-frost/95 backdrop-blur border-t border-ink/10 ${mode === 'ios' ? 'pb-5' : 'pb-1'}`} aria-label="Marketplace navigation">
          {[['home', 'Explore', Compass], ['saved', 'Saved', Heart], ['sell', 'Sell', PlusSquare], ['messages', 'Messages', MessageCircle], ['profile', 'Profile', User]].map(([k, l, I]) => { const Icon = I as typeof Compass; const on = screen === k; return (
            <button key={k as string} data-testid={`tab-market-${k}`} onClick={() => go(k as string)} className={`flex-1 flex flex-col items-center gap-1 pt-2.5 pb-1.5 text-[10px] ${on ? 'text-boreal font-semibold' : 'text-ink/50'}`}>
              {k === 'sell' ? <span className="w-10 h-7 -mt-0.5 rounded-lg bg-copper text-paper grid place-items-center"><Icon size={18} /></span> : <span className={`px-4 py-0.5 rounded-full transition-colors ${mode === 'android' && on ? 'bg-boreal-soft' : ''}`}><Icon size={20} strokeWidth={on ? 2.4 : 1.8} /></span>}{l as string}
            </button>); })}
        </nav>
      )}
      {toast && <div className="absolute left-1/2 -translate-x-1/2 bottom-24 z-50 bg-ink text-frost text-sm px-4 py-2.5 rounded-lg shadow-xl rise flex items-center gap-2"><Check size={15} className="text-copper-soft" />{toast}</div>}
    </div>
  );
}

type MCtx = { go: (s: string, id?: string) => void; saved: string[]; toggle: (id: string) => void; prov: string; setProv: (s: string) => void; cat: string; setCat: (s: string) => void; q: string; setQ: (s: string) => void; app: boolean; flash: (t: string) => void; lid: string };

function Card({ l, ctx, wide = false }: { l: Listing; ctx: MCtx; wide?: boolean }) {
  const on = ctx.saved.includes(l.id);
  return (
    <div className={`group bg-white/60 border border-ink/10 rounded-xl overflow-hidden hover:border-boreal/50 transition-colors ${wide ? 'flex' : ''}`} data-testid={`card-listing-${l.id}`}>
      <div className={`relative overflow-hidden ${wide ? 'w-40 shrink-0' : 'aspect-[4/3]'}`}>
        <button onClick={() => ctx.go(l.km ? 'vehicle' : 'listing', l.id)} className="absolute inset-0" aria-label={l.title}><img src={img(l.img)} alt="" className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700" /></button>
        <button aria-label="Save" onClick={() => ctx.toggle(l.id)} className={`absolute top-2 right-2 w-8 h-8 rounded-full bg-frost/90 grid place-items-center ${on ? 'text-copper' : 'text-ink'}`}><Heart size={15} fill={on ? 'currentColor' : 'none'} /></button>
        <span className="absolute bottom-2 left-2 bg-ink/75 text-frost text-[10px] px-2 py-0.5 rounded font-mono">{l.pickup}</span>
      </div>
      <button onClick={() => ctx.go(l.km ? 'vehicle' : 'listing', l.id)} className="p-3 text-left w-full">
        <div className="font-display font-black text-xl">{cad(l.price)}</div>
        <div className="text-[10px] text-ink/60">{l.pickup.startsWith('Delivery') ? 'Known total before tax' : l.pickup === 'Transport unquoted' ? 'Item only · transport unquoted' : 'Before applicable tax'}</div>
        <div className="text-sm leading-snug line-clamp-2">{l.title}</div>
        {l.km && <div className="font-mono text-[11px] text-ink/55 mt-1">{l.year} · {l.km.toLocaleString('en-CA')} km</div>}
        <div className="flex items-center gap-1 text-[11px] text-ink/55 mt-1.5"><MapPin size={11} />{l.city}, {l.prov} · {l.posted}{l.verified && <BadgeCheck size={12} className="text-boreal ml-auto" />}</div>
      </button>
    </div>
  );
}

function HomeM(ctx: MCtx) {
  const { go, app } = ctx;
  const LISTINGS = usePublic();
  return (
    <div>
      <section className={`relative overflow-hidden bg-boreal text-frost ${app ? 'px-4 pt-6 pb-8' : 'px-6 lg:px-10 py-14 md:py-20'}`}>
        <img src={img('market-rural.jpg')} alt="" className="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-luminosity" />
        <div className="relative max-w-3xl">
          <DemoTag className="text-frost">Prototype · demo listings</DemoTag>
          <h1 className={`font-display font-black uppercase leading-[0.88] mt-3 ${app ? 'text-5xl' : 'text-6xl md:text-8xl'}`}>Buy it local.<br />Sell it <span className="text-copper-soft">straight.</span></h1>
          <p className="mt-3 text-frost/80 max-w-lg">Trucks, parts, sleds and tools from the community. Fixed prices, admin-reviewed before publishing, delivery costs stated up front.</p>
          <form onSubmit={(e) => { e.preventDefault(); go('search'); }} className="mt-6 flex bg-frost rounded-xl overflow-hidden text-ink shadow-xl">
            <Search className="ml-4 my-auto text-ink/40" size={18} /><input data-testid="input-hero-search" value={ctx.q} onChange={(e) => ctx.setQ(e.target.value)} placeholder="What are you hunting for?" className="flex-1 px-3 h-14 bg-transparent outline-none" />
            <button type="button" onClick={() => go('location')} className="hidden sm:flex items-center gap-1 px-4 text-sm text-boreal border-l border-ink/10"><MapPin size={15} />{ctx.prov === 'All' ? 'All Canada' : ctx.prov}</button>
            <button className="bg-copper text-paper px-5 font-semibold">Search</button>
          </form>
        </div>
      </section>
      <section className={app ? 'px-4 py-6' : 'px-6 lg:px-10 py-10'}>
        <div className="flex gap-2 overflow-x-auto no-scrollbar">{MARKET_CATS.map((c) => <button key={c} onClick={() => { ctx.setCat(c); go('search'); }} className="shrink-0 px-4 h-10 rounded-full border border-ink/15 bg-white/50 text-sm hover:border-boreal hover:text-boreal transition-colors">{c}</button>)}</div>
        <div className="flex items-end justify-between mt-8 mb-4"><h2 className="font-display font-black uppercase text-3xl md:text-4xl">Community feed</h2><span className="hidden md:inline text-[11px] font-mono uppercase tracking-widest text-boreal ml-3 mb-1 mr-auto">Admin-approved · local demo</span><button onClick={() => go('search')} className="text-sm text-boreal flex items-center">See all<ChevronRight size={16} /></button></div>
        <div className={`grid gap-4 ${app ? 'grid-cols-2' : 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4'}`}>{LISTINGS.slice(0, app ? 4 : 8).map((l) => <Card key={l.id} l={l} ctx={ctx} />)}</div>
      </section>
      <section className={`${app ? 'mx-4' : 'mx-6 lg:mx-10'} grid md:grid-cols-3 gap-4`}>
        {[[ShieldCheck, 'Admin-approved feed', 'Every listing is reviewed before it is public. Approval is not a guarantee.'], [MapPin, 'Province to postal code', 'Filter by any of the 13 provinces and territories, city and radius in km.'], [Truck, 'Known totals', 'Item price plus stated delivery, or $0 pickup. Unquoted transport is labelled as such.']].map(([I, t, d]) => { const Icon = I as typeof Search; return <div key={t as string} className="border border-ink/10 rounded-xl p-5 bg-white/40"><Icon className="text-boreal" /><div className="font-semibold mt-3">{t as string}</div><p className="text-sm text-ink/60 mt-1">{d as string}</p></div>; })}
      </section>
      <section className={`${app ? 'mx-4 mt-6 p-5' : 'mx-6 lg:mx-10 mt-10 p-8'} rounded-xl bg-ink text-frost flex flex-wrap items-center gap-4 justify-between`}><div><div className="font-display font-black uppercase text-3xl">Got a truck to move?</div><p className="text-frost/60 text-sm">VIN-first listing in under five minutes.</p></div><button onClick={() => go('sell')} className={`${btn} bg-copper text-paper`}>Start a listing</button></section>
    </div>
  );
}

function Browse(ctx: MCtx) {
  return <div className={ctx.app ? 'px-4 py-5' : 'px-6 lg:px-10 py-10'}><h1 className="font-display font-black uppercase text-5xl">Categories</h1><div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6">{MARKET_CATS.map((c, i) => <button key={c} data-testid={`card-cat-${i}`} onClick={() => { ctx.setCat(c); ctx.go('search'); }} className="relative h-28 rounded-xl overflow-hidden text-left group"><img src={img(['hero-truck.jpg', 'billet-part.jpg', 'build-detail.jpg', 'market-rural.jpg', 'market-rural.jpg', 'market-rural.jpg', 'merch.jpg', 'merch.jpg', 'hoodie.jpg', 'merch.jpg', 'hoodie.jpg'][i])} alt="" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" /><div className="absolute inset-0 bg-gradient-to-t from-ink/85 to-ink/10" /><span className="absolute bottom-3 left-3 text-frost font-semibold">{c}</span></button>)}</div><p className="text-[12px] text-ink/50 mt-6">Prohibited items, raffles, paid draws and regulated goods are excluded from this prototype.</p></div>;
}

function Results(ctx: MCtx) {
  const LISTINGS = usePublic();
  const [sort, setSort] = useState('new');
  const [maxP, setMaxP] = useState(40000);
  const [ship, setShip] = useState(false);
  const [open, setOpen] = useState(!ctx.app);
  const list = useMemo(() => {
    const l = LISTINGS.filter((x) => (ctx.prov === 'All' || x.prov === ctx.prov) && (ctx.cat === 'All' || x.cat === ctx.cat) && x.price <= maxP && (!ship || !x.pickup.startsWith('Local')) && x.title.toLowerCase().includes(ctx.q.toLowerCase()));
    return sort === 'low' ? [...l].sort((a, b) => a.price - b.price) : sort === 'high' ? [...l].sort((a, b) => b.price - a.price) : l;
  }, [ctx.prov, ctx.cat, ctx.q, maxP, ship, sort, LISTINGS]);
  const sel = 'w-full h-10 px-2 rounded-lg border border-ink/15 bg-white/60';
  return (
    <div className={ctx.app ? 'px-4 py-4' : 'px-6 lg:px-10 py-8'}>
      <div className="flex items-center gap-2 bg-white/70 border border-ink/15 rounded-lg h-11 px-3"><Search size={16} className="text-ink/40" /><input data-testid="input-results-search" value={ctx.q} onChange={(e) => ctx.setQ(e.target.value)} placeholder="Search listings" className="flex-1 bg-transparent outline-none" /><button onClick={() => setOpen(!open)} aria-label="Filters"><Filter size={17} /></button></div>
      <div className="flex flex-wrap gap-2 mt-3">
        {ctx.prov !== 'All' && <button onClick={() => ctx.setProv('All')} className="px-3 h-8 rounded-full bg-boreal text-frost text-[12px] flex items-center gap-1">{ctx.prov}<X size={12} /></button>}
        {ctx.cat !== 'All' && <button onClick={() => ctx.setCat('All')} className="px-3 h-8 rounded-full bg-boreal text-frost text-[12px] flex items-center gap-1">{ctx.cat}<X size={12} /></button>}
        <button onClick={() => ctx.go('location')} className="px-3 h-8 rounded-full border border-ink/15 text-[12px] flex items-center gap-1"><MapPin size={12} />Location</button>
      </div>
      <div className={`grid gap-6 mt-5 ${open && !ctx.app ? 'md:grid-cols-[240px_1fr]' : ''}`}>
        {open && <aside className="space-y-4 text-sm border border-ink/10 rounded-xl p-4 bg-white/40 h-fit rise" data-testid="panel-market-filters">
          <label className="block"><span className="text-[11px] uppercase tracking-wider text-ink/50">Province / territory</span><select data-testid="select-province" value={ctx.prov} onChange={(e) => ctx.setProv(e.target.value)} className={sel}><option value="All">All Canada</option>{PROVINCES.map((p) => <option key={p.code} value={p.code}>{p.name}</option>)}</select></label>
          <label className="block"><span className="text-[11px] uppercase tracking-wider text-ink/50">Category</span><select value={ctx.cat} onChange={(e) => ctx.setCat(e.target.value)} className={sel}><option value="All">All categories</option>{MARKET_CATS.map((c) => <option key={c}>{c}</option>)}</select></label>
          <label className="block"><span className="text-[11px] uppercase tracking-wider text-ink/50">Max price · {cad(maxP)}</span><input type="range" min={100} max={40000} step={100} value={maxP} onChange={(e) => setMaxP(Number(e.target.value))} className="w-full accent-[#1e5e5b]" /></label>
          <label className="block"><span className="text-[11px] uppercase tracking-wider text-ink/50">Sort</span><select value={sort} onChange={(e) => setSort(e.target.value)} className={sel}><option value="new">Newest</option><option value="low">Price low–high</option><option value="high">Price high–low</option></select></label>
          <label className="flex gap-2 items-center"><input type="checkbox" checked={ship} onChange={(e) => setShip(e.target.checked)} className="accent-[#1e5e5b]" />Delivery offered</label>
          <div className="text-[11px] text-ink/50">Vehicle filters: year, km range, fuel, drivetrain (metric)</div>
        </aside>}
        <div><div className="text-[12px] text-ink/55 mb-3" data-testid="text-market-count">{list.length} approved listings · demo data</div>
          {list.length ? <div className={`grid gap-4 ${ctx.app ? 'grid-cols-1' : 'grid-cols-2 lg:grid-cols-3'}`}>{list.map((l) => <Card key={l.id} l={l} ctx={ctx} wide={ctx.app} />)}</div>
            : <div className="border border-dashed border-ink/20 rounded-xl p-10 text-center"><Compass className="mx-auto text-boreal" /><div className="font-display font-black uppercase text-2xl mt-2">No listings here yet</div><p className="text-sm text-ink/60">Widen your area or save this search for alerts.</p><button onClick={() => { ctx.setProv('All'); ctx.setCat('All'); ctx.setQ(''); }} className={`${btn} border border-ink/20 mt-4`}>Clear filters</button></div>}
        </div>
      </div>
    </div>
  );
}

function Location(ctx: MCtx) {
  const [r, setR] = useState(100);
  return <div className="px-4 md:px-10 py-6 max-w-2xl"><h1 className="font-display font-black uppercase text-4xl">Where are you looking?</h1><input placeholder="Postal code, e.g. P7B 5E1" className="w-full mt-4 h-12 px-3 rounded-lg border border-ink/15 bg-white/60 font-mono uppercase" /><div className="mt-4"><div className="text-[12px] text-ink/55">Radius · {r} km</div><input type="range" min={5} max={1000} value={r} onChange={(e) => setR(Number(e.target.value))} className="w-full accent-[#1e5e5b]" /></div><div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2"><button onClick={() => { ctx.setProv('All'); ctx.go('search'); }} className="text-left px-4 py-3 rounded-lg border border-ink/15 bg-white/50 font-semibold">All of Canada</button>{PROVINCES.map((p) => <button key={p.code} data-testid={`button-prov-${p.code}`} onClick={() => { ctx.setProv(p.code); ctx.go('search'); }} className={`text-left px-4 py-3 rounded-lg border transition-colors ${ctx.prov === p.code ? 'border-boreal bg-boreal-soft' : 'border-ink/15 bg-white/50'}`}><div className="text-sm font-medium">{p.name}</div><div className="text-[11px] text-ink/50">{p.fr} · {p.code}</div></button>)}</div></div>;
}

function Detail(ctx: MCtx) {
  const all = useDemoListings();
  const d = all.find((x) => x.id === ctx.lid);
  if (!d) return <div className="p-8"><h1 className="font-display font-black text-4xl uppercase">Listing unavailable</h1><p className="mt-3">This local demo listing was removed or could not be found.</p><button className={`${btn} bg-boreal text-frost mt-5`} onClick={() => ctx.go('browse')}>Browse approved listings</button></div>;
  const l = toCard(d);
  const live = d.status === 'approved';
  const on = ctx.saved.includes(l.id);
  return (
    <div className={ctx.app ? '' : 'px-6 lg:px-10 py-8'}>
      <div className={`grid gap-8 ${ctx.app ? '' : 'md:grid-cols-[1.4fr_1fr]'}`}>
        <div><img src={img(l.img)} alt={l.title} className={`w-full aspect-[4/3] object-cover ${ctx.app ? '' : 'rounded-xl'}`} />{!ctx.app && <div className="grid grid-cols-4 gap-2 mt-2">{['build-detail.jpg', 'market-rural.jpg', 'billet-part.jpg', 'hero-truck.jpg'].map((i) => <img key={i} src={img(i)} alt="" className="aspect-square object-cover rounded-lg" />)}</div>}
          {l.km && <div className="mt-6 border border-ink/10 rounded-xl bg-white/50 p-5 mx-4 md:mx-0"><div className="font-mono text-[10px] uppercase tracking-widest text-boreal">Vehicle specifications · metric</div><div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-3">{[[Calendar, 'Year', l.year], [Gauge, 'Odometer', `${l.km.toLocaleString('en-CA')} km`], [Truck, 'Drivetrain', '4x4'], [ShieldCheck, 'VIN', l.vin]].map(([I, a, b]) => { const Icon = I as typeof Search; return <div key={a as string}><Icon size={16} className="text-ink/40" /><div className="text-[11px] text-ink/50 mt-1">{a as string}</div><div className="font-mono text-sm">{String(b)}</div></div>; })}</div><div className="mt-4 text-[12px] text-ink/60 bg-boreal-soft/60 rounded-lg p-3">Inspection checklist: verify VIN on dash and door jamb, request service records, arrange an independent inspection before paying.</div></div>}
        </div>
        <div className={ctx.app ? 'px-4 pb-8' : 'h-fit md:sticky md:top-24'}>
          <div className="text-[12px] text-ink/55">{l.cat} · {l.cond}</div>
          <h1 className="font-display font-black uppercase text-3xl md:text-4xl leading-tight mt-1" data-testid="text-listing-title">{l.title}</h1>
          <div className="font-display font-black text-4xl text-boreal mt-2">{d.price === null ? 'Price missing' : cad(l.price)}</div>
          <div className="text-[12px] text-ink/60">{d.price === null ? 'Incomplete listing · not available' : d.delivery === 'fixed' ? 'Known total before applicable tax · includes stated delivery' : d.delivery === 'quote' ? 'Item price only · transport unquoted' : 'Pickup total before applicable tax'}</div>
          <div className="flex items-center gap-1 text-sm text-ink/60 mt-2"><MapPin size={14} />{l.city}, {l.prov} · {l.posted}</div>
          <p className="mt-4 text-ink/75">{l.desc}</p>
          {!live && <div data-testid="banner-not-public" className="mt-4 rounded-lg bg-signal/20 border border-signal/40 p-3 text-sm flex gap-2 items-center"><StatusPill s={d.status} /><span>Not public. Contact and purchase stay disabled until an admin approves it.</span></div>}
          <div className="mt-4"><DeliveryBreakdown l={d} /></div>
          <div className="flex gap-2 mt-5"><button data-testid="button-message-seller" disabled={!live} onClick={() => { ctx.flash('Opening a simulated chat to arrange purchase'); ctx.go('messages'); }} className={`${btn} bg-boreal text-frost flex-1 disabled:opacity-40`}><MessageCircle size={16} />Arrange purchase</button><button aria-label="Save" onClick={() => ctx.toggle(l.id)} className={`w-11 h-11 rounded-lg border grid place-items-center ${on ? 'border-copper text-copper' : 'border-ink/20'}`}><Heart size={17} fill={on ? 'currentColor' : 'none'} /></button></div>
          <button onClick={() => ctx.go('seller')} className="w-full mt-4 flex items-center gap-3 p-4 border border-ink/10 rounded-xl bg-white/50 text-left hover:border-boreal transition-colors"><div className="w-11 h-11 rounded-full bg-copper text-paper grid place-items-center font-semibold">{l.seller.split(' ').map((x) => x[0]).join('')}</div><div className="flex-1"><div className="font-semibold flex items-center gap-1">{l.seller}{l.verified && <BadgeCheck size={15} className="text-boreal" />}</div><div className="text-[12px] text-ink/55">{l.verified ? 'Sample verification badge (demo, not a real check)' : 'No sample badge'}</div></div><ChevronRight size={16} /></button>
          <div className="mt-4 rounded-xl bg-signal/15 border border-signal/40 p-4 text-sm"><div className="font-semibold flex items-center gap-2"><ShieldCheck size={16} />Safer meet-ups</div><p className="text-ink/70 mt-1">Meet in a public, well-lit place. Inspect before paying. Never send deposits or gift cards.</p></div>
          <button data-testid="button-report" onClick={() => ctx.go('report')} className="mt-3 text-[12px] text-ink/55 flex items-center gap-1 hover:text-destructive"><Flag size={13} />Report this listing</button>
        </div>
      </div>
    </div>
  );
}

function Seller(ctx: MCtx) {
  const LISTINGS = usePublic();
  return <div className={ctx.app ? 'px-4 py-5' : 'px-6 lg:px-10 py-10'}><div className="flex items-center gap-4"><div className="w-16 h-16 rounded-full bg-copper text-paper grid place-items-center font-display font-black text-2xl">MT</div><div><h1 className="font-display font-black uppercase text-3xl flex items-center gap-2">Marlene T.<BadgeCheck className="text-boreal" /></h1><div className="text-sm text-ink/55">Red Deer, AB · Responds within ~2 h · <DemoTag>Sample profile</DemoTag></div></div></div><div className="grid grid-cols-3 gap-3 mt-5 max-w-md">{[['14', 'Sold'], ['4.8', 'Rating'], ['2026', 'Joined']].map(([a, b]) => <div key={b} className="border border-ink/10 rounded-lg p-3 bg-white/40"><div className="font-display font-black text-2xl">{a}</div><div className="text-[11px] text-ink/55">{b}</div></div>)}</div><h2 className="font-display font-black uppercase text-2xl mt-8 mb-3">Active listings</h2><div className="grid grid-cols-2 md:grid-cols-4 gap-4">{LISTINGS.slice(0, 4).map((l) => <Card key={l.id} l={l} ctx={ctx} />)}</div></div>;
}

function SavedGrid({ ctx }: { ctx: MCtx }) { const pub = usePublic(); return <Grid title="Saved listings" list={pub.filter((l) => ctx.saved.includes(l.id))} ctx={ctx} />; }

function Grid({ title, list, ctx }: { title: string; list: Listing[]; ctx: MCtx }) {
  return <div className={ctx.app ? 'px-4 py-5' : 'px-6 lg:px-10 py-10'}><h1 className="font-display font-black uppercase text-5xl">{title}</h1>{list.length ? <div className={`grid gap-4 mt-5 ${ctx.app ? 'grid-cols-1' : 'grid-cols-2 md:grid-cols-4'}`}>{list.map((l) => <Card key={l.id} l={l} ctx={ctx} wide={ctx.app} />)}</div> : <div className="border border-dashed border-ink/20 rounded-xl p-10 text-center mt-5"><Heart className="mx-auto text-copper" /><p className="mt-2 text-ink/60">Tap the heart on any listing to keep it here.</p></div>}</div>;
}

function Messages({ flash, go, app }: { flash: (t: string) => void; go: (s: string) => void; app: boolean }) {
  const [msgs, setMsgs] = useState([{ me: false, t: 'Hi! Yes, the trailer is still available.' }, { me: true, t: 'Great. Could I see it Saturday morning?' }, { me: false, t: 'Sure — the Canadian Tire lot on Hwy 97 works?' }]);
  const [v, setV] = useState('');
  const risky = /e-?transfer first|gift card|deposit|wire/i.test(v);
  return (
    <div className={`grid ${app ? '' : 'md:grid-cols-[280px_1fr]'} min-h-[600px]`}>
      {!app && <aside className="border-r border-ink/10">{[['Dev K.', 'Utility trailer 5x10', 'Sure — the Canadian…'], ['Northshore Auto', '2018 Tacoma TRD', 'Safety cert attached'], ['Aurora P.', 'Polaris RMK 800', 'Still available?']].map(([a, b, c], i) => <button key={a} className={`w-full text-left px-4 py-3 border-b border-ink/5 ${i === 0 ? 'bg-boreal-soft/60' : ''}`}><div className="text-sm font-semibold">{a}</div><div className="text-[12px] text-ink/55">{b}</div><div className="text-[12px] text-ink/40 truncate">{c}</div></button>)}</aside>}
      <div className="flex flex-col">
        <div className="px-4 py-3 border-b border-ink/10 flex items-center gap-3"><img src={img('market-rural.jpg')} alt="" className="w-10 h-10 rounded-lg object-cover" /><div className="flex-1"><div className="text-sm font-semibold">Utility trailer 5x10 · {cad(2475)}</div><div className="text-[11px] text-ink/50">Dev K. · verified · simulated chat</div></div><button onClick={() => go('report')} aria-label="Report"><Flag size={16} /></button></div>
        <div className="mx-4 mt-3 text-[12px] bg-signal/15 border border-signal/40 rounded-lg p-2.5 flex gap-2"><ShieldCheck size={15} className="shrink-0" />Meet somewhere public and well-lit. Inspect before you pay.</div>
        <div className="flex-1 p-4 space-y-2">{msgs.map((m, i) => <div key={i} className={`max-w-[75%] px-3.5 py-2 rounded-2xl text-sm rise ${m.me ? 'ml-auto bg-boreal text-frost rounded-br-sm' : 'bg-white border border-ink/10 rounded-bl-sm'}`}>{m.t}</div>)}</div>
        {risky && <div className="mx-4 mb-2 text-[12px] text-destructive flex items-center gap-1 rise"><AlertTriangle size={13} />Requests for advance payment are a common scam pattern.</div>}
        <form onSubmit={(e) => { e.preventDefault(); if (!v.trim()) return; setMsgs([...msgs, { me: true, t: v }]); setV(''); flash('Sent (local only)'); }} className="p-3 border-t border-ink/10 flex gap-2"><input data-testid="input-message" value={v} onChange={(e) => setV(e.target.value)} placeholder="Write a message…" className="flex-1 h-11 px-3 rounded-lg border border-ink/15 bg-white/70 outline-none focus:border-boreal" /><button data-testid="button-send" aria-label="Send" className="w-11 h-11 rounded-lg bg-boreal text-frost grid place-items-center"><Send size={17} /></button></form>
      </div>
    </div>
  );
}

function Report({ go, flash }: { go: (s: string) => void; flash: (t: string) => void }) {
  const [r, setR] = useState('');
  return <div className="px-4 md:px-10 py-6 max-w-xl"><h1 className="font-display font-black uppercase text-4xl">Report listing</h1><p className="text-sm text-ink/60 mt-1">Reports go to our moderation queue. The seller is not told who reported.</p><div className="grid gap-2 mt-5">{['Suspected scam or fraud', 'Prohibited or regulated item', 'Raffle / paid draw / prize entry', 'Misleading description or price', 'Duplicate or spam', 'Offensive content'].map((x) => <label key={x} className={`flex gap-3 items-center px-4 py-3 rounded-lg border cursor-pointer transition-colors ${r === x ? 'border-boreal bg-boreal-soft/60' : 'border-ink/15'}`}><input type="radio" name="r" checked={r === x} onChange={() => setR(x)} className="accent-[#1e5e5b]" />{x}</label>)}</div><textarea rows={3} placeholder="Add details (optional)" className="w-full mt-3 p-3 rounded-lg border border-ink/15 bg-white/60" /><button data-testid="button-submit-report" disabled={!r} onClick={() => { flash('Report submitted (demo)'); go('home'); }} className={`${btn} bg-destructive text-paper w-full mt-3 disabled:opacity-40`}><Flag size={15} />Submit report</button></div>;
}

function Safety() {
  return <div className="px-4 md:px-10 py-8"><div className="max-w-3xl"><ShieldCheck className="text-boreal" size={36} /><h1 className="font-display font-black uppercase text-5xl md:text-6xl mt-2">Safety centre</h1><p className="text-ink/65 mt-2">Guidance appears in-flow — on listings, in messages and at meet-up — not just here.</p></div><div className="grid md:grid-cols-2 gap-4 mt-8">{[['Meet in public', 'Choose a public, well-lit location. Many police services offer exchange zones.'], ['Inspect before paying', 'Test it, check VINs and serial numbers. Never pay a deposit sight unseen.'], ['Keep chat on-platform', 'Our scam-pattern hints only work inside C&B messages.'], ['Remote & rural', 'For long-distance deals, use tracked shipping and never pay before verifying the seller.'], ['Verification badges', 'Phone and ID checks reduce risk but are never a guarantee.'], ['Report it', 'Flag any listing or message. Moderators review in priority order.']].map(([a, b], i) => <div key={a} className="border border-ink/10 rounded-xl p-5 bg-white/40"><div className="font-mono text-[10px] text-copper">0{i + 1}</div><div className="font-semibold mt-1">{a}</div><p className="text-sm text-ink/60 mt-1">{b}</p></div>)}</div></div>;
}

function Help() {
  return <div className="px-4 md:px-10 py-8 max-w-3xl"><HelpCircle className="text-boreal" size={32} /><h1 className="font-display font-black uppercase text-5xl mt-2">Help centre</h1><input placeholder="Search help articles" className="w-full h-12 px-3 mt-4 rounded-lg border border-ink/15 bg-white/60" /><div className="mt-5 divide-y divide-ink/10 border-y border-ink/10">{['Posting your first listing', 'How verification works', 'Pickup vs shipping', 'Disputes and refunds', 'Privacy and your data (PIPEDA / Law 25)', 'Changer la langue en français'].map((x) => <div key={x} className="py-4 flex justify-between">{x}<ChevronRight size={16} className="text-ink/40" /></div>)}</div></div>;
}

function Notes({ go }: { go: (s: string, id?: string) => void }) {
  return <div className="px-4 md:px-10 py-6 max-w-2xl"><h1 className="font-display font-black uppercase text-4xl">Notifications</h1><div className="mt-4 divide-y divide-ink/10">{[['Price drop: 2018 Tacoma TRD', '20 min', 'vehicle', 'l8'], ['New message from Dev K.', '1 h', 'messages', ''], ['Saved search "sled deck" · 3 new in BC', '4 h', 'search', ''], ['Your listing passed review', 'Yesterday', 'manage', '']].map(([a, b, c, d]) => <button key={a} onClick={() => go(c, d || undefined)} className="w-full text-left py-4 flex gap-3"><span className="w-2 h-2 bg-copper rounded-full mt-2" /><div><div className="text-sm">{a}</div><div className="text-[11px] text-ink/45">{b}</div></div></button>)}</div></div>;
}

function Profile({ go }: { go: (s: string) => void }) {
  return <div className="px-4 md:px-10 py-6 max-w-2xl"><div className="flex items-center gap-4"><div className="w-14 h-14 rounded-full bg-boreal text-frost grid place-items-center font-display font-black text-xl">MT</div><div><div className="font-display font-black uppercase text-2xl">Marlene T.</div><div className="text-[12px] text-ink/55 flex items-center gap-1"><BadgeCheck size={13} className="text-boreal" />Verified · Red Deer, AB</div></div></div><div className="mt-5 divide-y divide-ink/10 border-y border-ink/10">{[['dashboard', 'Dashboard', Store], ['manage', 'My listings', PlusSquare], ['saved', 'Saved', Heart], ['notifications', 'Notifications', Bell], ['settings', 'Account settings', Settings], ['safety', 'Safety centre', ShieldCheck], ['help', 'Support', HelpCircle], ['register', 'Sign out', User]].map(([k, l, I]) => { const Icon = I as typeof Search; return <button key={k as string} data-testid={`link-profile-${k}`} onClick={() => go(k as string)} className="w-full flex items-center gap-3 py-4"><Icon size={18} className="text-boreal" /><span className="flex-1 text-left">{l as string}</span><ChevronRight size={16} className="text-ink/40" /></button>; })}</div></div>;
}

function UserDash({ go }: { go: (s: string) => void }) {
  const mine = useDemoListings().filter((m) => m.owner === 'me');
  return <div className="px-4 md:px-10 py-8"><DemoTag>Sample dashboard data</DemoTag><h1 className="font-display font-black uppercase text-5xl mt-2">Seller dashboard</h1><div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-5">{[['Approved', mine.filter((m) => m.status === 'approved').length], ['Pending review', mine.filter((m) => m.status === 'pending').length], ['Rejected', mine.filter((m) => m.status === 'rejected').length], ['Sold', mine.filter((m) => m.status === 'sold').length]].map(([a, b]) => <div key={a as string} className="border border-ink/10 rounded-xl p-4 bg-white/50"><div className="text-[11px] uppercase tracking-wider text-ink/50">{a}</div><div className="font-display font-black text-4xl">{b}</div></div>)}</div><div className="grid md:grid-cols-2 gap-4 mt-6"><button onClick={() => go('manage')} className="border border-ink/10 rounded-xl p-5 bg-white/40 text-left"><div className="font-semibold">Manage listings</div><div className="text-sm text-ink/55">Drafts, review status, revise, mark sold</div></button><button onClick={() => go('messages')} className="border border-ink/10 rounded-xl p-5 bg-white/40 text-left"><div className="font-semibold">Buyer conversations</div><div className="text-sm text-ink/55">3 unread</div></button></div></div>;
}

function SettingsScreen({ flash }: { flash: (t: string) => void }) {
  const [s, setS] = useState({ fr: false, email: true, push: true, phone: true });
  return <div className="px-4 md:px-10 py-6 max-w-2xl"><h1 className="font-display font-black uppercase text-4xl">Account settings</h1><div className="mt-5 divide-y divide-ink/10 border-y border-ink/10">{([['fr', 'Interface en français (French-ready)'], ['email', 'Email notifications'], ['push', 'Push notifications'], ['phone', 'Show verified phone badge']] as const).map(([k, l]) => <label key={k} className="flex items-center justify-between py-4"><span>{l}</span><button role="switch" aria-checked={s[k]} onClick={() => { setS({ ...s, [k]: !s[k] }); flash('Saved locally'); }} className={`w-11 h-6 rounded-full relative transition-colors ${s[k] ? 'bg-boreal' : 'bg-ink/20'}`}><span className={`absolute top-0.5 w-5 h-5 bg-frost rounded-full transition-transform ${s[k] ? 'translate-x-5' : 'translate-x-0.5'}`} /></button></label>)}</div><div className="mt-5 text-sm text-ink/60">Privacy: download or delete your data (PIPEDA / Quebec Law 25 — legal review required).</div></div>;
}

function Register({ go }: { go: (s: string) => void }) {
  return <div className="px-4 md:px-10 py-10 max-w-md"><h1 className="font-display font-black uppercase text-5xl">Join C&amp;B Marketplace</h1><form onSubmit={(e) => { e.preventDefault(); go('home'); }} className="grid gap-3 mt-5"><input placeholder="Full name" className="h-11 px-3 rounded-lg border border-ink/15 bg-white/60" /><input type="email" placeholder="Email" className="h-11 px-3 rounded-lg border border-ink/15 bg-white/60" /><input placeholder="Mobile for verification" className="h-11 px-3 rounded-lg border border-ink/15 bg-white/60" /><select className="h-11 px-3 rounded-lg border border-ink/15 bg-white/60">{PROVINCES.map((p) => <option key={p.code}>{p.name}</option>)}</select><label className="text-sm flex gap-2"><input type="checkbox" required className="accent-[#1e5e5b]" />I am 18+ and agree to the demo terms</label><button data-testid="button-register" className={`${btn} bg-boreal text-frost`}>Create account</button><p className="text-[11px] text-ink/50">Simulated registration — no data is stored.</p></form></div>;
}

function Onboard({ go }: { go: (s: string) => void }) {
  const [i, setI] = useState(0);
  const s = [['Find it nearby', 'All 13 provinces and territories, down to your postal code.'], ['Chat with guardrails', 'Scam-pattern hints and safe meet-up tips inside every conversation.'], ['List in minutes', 'VIN-first for vehicles. Photos, price, pickup or ship.']];
  return <div className="min-h-[700px] bg-boreal text-frost p-6 flex flex-col"><div className="flex-1 grid place-items-center"><div key={i} className="rise text-center"><MarkC size={90} bg="#f1efe9" fg="#1e5e5b" /></div></div><div className="flex gap-1.5 mb-5">{s.map((_, j) => <span key={j} className={`h-1 rounded-full transition-all ${j === i ? 'w-8 bg-copper' : 'w-3 bg-frost/30'}`} />)}</div><h1 className="font-display font-black uppercase text-5xl leading-[0.9]">{s[i][0]}</h1><p className="text-frost/75 mt-2">{s[i][1]}</p><div className="flex gap-3 mt-6"><button onClick={() => go('register')} className={`${btn} border border-frost/30`}>Sign up</button><button data-testid="button-market-onboard-next" onClick={() => (i < 2 ? setI(i + 1) : go('home'))} className={`${btn} bg-copper text-paper flex-1`}>{i < 2 ? 'Next' : 'Start exploring'}</button></div></div>;
}
