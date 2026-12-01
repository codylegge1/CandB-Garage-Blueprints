import { useMemo, useState, type ReactNode } from 'react';
import { Search, ShoppingBag, Heart, User, Home, Grid3x3, Bell, ChevronRight, ChevronLeft, Check, Truck, Package, Minus, Plus, X, Menu, Ruler, Wrench, MapPin, Lock, MessageSquare, ArrowRight, Star, Instagram, Youtube } from 'lucide-react';
import { PRODUCTS, type Product, cad, img, PROVINCES } from '@/data/content';
import { Wordmark, MarkC, DemoTag } from '@/components/brand';
import { GiveawayConcept, FreeEntry, GiveawayRules, BuildGallery, CommunitySpotlight, NoEntryNote } from './automotive';

export type AppMode = 'web' | 'ios' | 'android';
type Line = { id: string; qty: number; size?: string; color?: string };

const btn = 'inline-flex items-center justify-center gap-2 font-semibold uppercase tracking-[0.08em] text-[12px] px-5 h-11 rounded-sm transition-transform duration-200 active:scale-[0.98]';

export function StoreApp({ initial = 'home', mode = 'web' }: { initial?: string; mode?: AppMode }) {
  const [screen, setScreen] = useState(initial);
  const [pid, setPid] = useState('p1');
  const [saved, setSaved] = useState<string[]>(['p2', 'p6']);
  const [cart, setCart] = useState<Line[]>([{ id: 'p4', qty: 1, size: 'L', color: 'Charcoal' }]);
  const [q, setQ] = useState('');
  const [menu, setMenu] = useState(false);
  const [toast, setToast] = useState('');
  const app = mode !== 'web';

  const go = (s: string, id?: string) => { if (id) setPid(id); setScreen(s); setMenu(false); document.getElementById('store-scroll')?.scrollTo({ top: 0 }); };
  const flash = (t: string) => { setToast(t); setTimeout(() => setToast(''), 1800); };
  const toggleSave = (id: string) => { setSaved((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id])); flash(saved.includes(id) ? 'Removed from saved' : 'Saved for later'); };
  const add = (l: Line) => { setCart((c) => { const f = c.find((x) => x.id === l.id && x.size === l.size); return f ? c.map((x) => (x === f ? { ...x, qty: x.qty + l.qty } : x)) : [...c, l]; }); flash('Added to cart'); };
  const count = cart.reduce((a, b) => a + b.qty, 0);
  const ctx = { go, saved, toggleSave, add, cart, setCart, q, setQ, pid, app, flash };

  const body = (() => {
    switch (screen) {
      case 'splash': return <Splash go={go} />;
      case 'onboarding': return <Onboarding go={go} />;
      case 'shop': return <Catalogue {...ctx} cat="all" />;
      case 'apparel': return <Catalogue {...ctx} cat="apparel" />;
      case 'parts': return <Catalogue {...ctx} cat="parts" />;
      case 'accessories': return <Catalogue {...ctx} cat="accessories" />;
      case 'search': return <Catalogue {...ctx} cat="all" searching />;
      case 'product': return <ProductDetail {...ctx} />;
      case 'cart': return <Cart {...ctx} />;
      case 'checkout': return <Checkout {...ctx} />;
      case 'confirmation': return <Confirmation go={go} />;
      case 'login': return <Login go={go} />;
      case 'account': return <Account go={go} />;
      case 'orders': return <Orders go={go} />;
      case 'tracking': return <Tracking />;
      case 'saved': return <Saved {...ctx} />;
      case 'notifications': return <Notifications go={go} />;
      case 'about': return <About />;
      case 'journal': return <Journal />;
      case 'support': return <Support flash={flash} />;
      case 'faq': return <Faq />;
      case 'shipping': return <Policy kind="shipping" />;
      case 'legal': return <Policy kind="legal" />;
      case 'giveaway': return <GiveawayConcept go={go} app={app} />;
      case 'free-entry': return <FreeEntry go={go} app={app} flash={flash} />;
      case 'giveaway-info': case 'rules': return <GiveawayRules go={go} app={app} />;
      case 'build-gallery': return <BuildGallery go={go} app={app} />;
      default: return <HomeScreen {...ctx} />;
    }
  })();

  const chromeless = screen === 'splash' || screen === 'onboarding';
  return (
    <div className="dark relative h-full min-h-[100dvh] bg-char text-bone flex flex-col font-sans" data-testid="proto-store">
      {app && <StatusBar mode={mode} />}
      {!chromeless && (app ? <AppHeader go={go} screen={screen} count={count} /> : <WebHeader go={go} count={count} menu={menu} setMenu={setMenu} q={q} setQ={setQ} />)}
      <div id="store-scroll" className="flex-1 overflow-y-auto no-scrollbar">
        <div key={screen + pid} className="rise">{body}</div>
        {!app && !chromeless && <Footer go={go} />}
      </div>
      {!chromeless && (
        <nav className={`${app ? 'flex' : 'flex md:hidden'} sticky bottom-0 z-30 border-t border-white/10 bg-char/95 backdrop-blur ${mode === 'ios' ? 'pb-5' : 'pb-1'}`} aria-label="Store app navigation">
          {[['home', 'Home', Home], ['shop', 'Shop', Grid3x3], ['giveaway', 'Builds', Wrench], ['cart', 'Cart', ShoppingBag], ['account', 'Account', User]].map(([k, l, I]) => {
            const Icon = I as typeof Home; const on = screen === k;
            return (
              <button key={k as string} data-testid={`tab-${k}`} onClick={() => go(k as string)} className={`flex-1 flex flex-col items-center gap-1 pt-2.5 pb-1.5 text-[10px] tracking-wide transition-colors ${on ? 'text-copper' : 'text-bone/55'}`}>
                <span className="relative"><Icon size={20} strokeWidth={on ? 2.4 : 1.8} />{k === 'cart' && count > 0 && <span className="absolute -top-1.5 -right-2 bg-copper text-paper text-[9px] min-w-4 h-4 px-1 rounded-full grid place-items-center">{count}</span>}</span>
                {mode === 'android' && on ? <span className="font-semibold">{l as string}</span> : <span>{l as string}</span>}
              </button>
            );
          })}
        </nav>
      )}
      {toast && <div className="absolute left-1/2 -translate-x-1/2 bottom-24 z-50 bg-bone text-ink text-sm px-4 py-2.5 rounded-sm shadow-xl rise flex items-center gap-2"><Check size={15} className="text-copper" />{toast}</div>}
    </div>
  );
}

type Ctx = { go: (s: string, id?: string) => void; saved: string[]; toggleSave: (id: string) => void; add: (l: Line) => void; cart: Line[]; setCart: (f: (c: Line[]) => Line[]) => void; q: string; setQ: (s: string) => void; pid: string; app: boolean; flash: (t: string) => void };

export function StatusBar({ mode, light = false }: { mode: AppMode; light?: boolean }) {
  return (
    <div className={`flex items-center justify-between px-6 ${mode === 'ios' ? 'h-11 pt-1' : 'h-7'} text-[12px] font-semibold ${light ? 'text-ink' : 'text-bone'}`}>
      <span>9:41</span>
      {mode === 'ios' && <span className="w-24 h-6 rounded-full bg-black absolute left-1/2 -translate-x-1/2 top-2" />}
      <span className="flex items-center gap-1.5 font-mono text-[10px]">LTE <span className="w-5 h-2.5 border border-current rounded-[3px] relative"><span className="absolute inset-0.5 right-1.5 bg-current rounded-[1px]" /></span></span>
    </div>
  );
}

function AppHeader({ go, screen, count }: { go: (s: string) => void; screen: string; count: number }) {
  const root = ['home', 'shop', 'giveaway', 'cart', 'account'].includes(screen);
  return (
    <header className="flex items-center justify-between px-4 h-12 border-b border-white/5">
      {root ? <Wordmark dark className="scale-90 origin-left" /> : <button data-testid="button-back" onClick={() => go('home')} className="flex items-center gap-1 text-sm text-bone/80"><ChevronLeft size={18} />Back</button>}
      <div className="flex items-center gap-4 text-bone/80">
        <button aria-label="Search" data-testid="button-app-search" onClick={() => go('search')}><Search size={19} /></button>
        <button aria-label="Notifications" data-testid="button-app-notifications" onClick={() => go('notifications')} className="relative"><Bell size={19} /><span className="absolute top-0 right-0 w-1.5 h-1.5 rounded-full bg-copper" /></button>
        {!root && <button aria-label="Cart" onClick={() => go('cart')} className="text-xs font-mono">{count}</button>}
      </div>
    </header>
  );
}

function WebHeader({ go, count, menu, setMenu, q, setQ }: { go: (s: string) => void; count: number; menu: boolean; setMenu: (b: boolean) => void; q: string; setQ: (s: string) => void }) {
  return (
    <header className="sticky top-0 z-40 bg-char/90 backdrop-blur border-b border-white/10">
      <div className="bg-copper text-paper text-[11px] tracking-[0.16em] uppercase font-mono flex flex-wrap justify-center gap-x-6 py-1.5 px-3"><span>Free Canada-wide shipping over $150 CAD · demo offer</span><button data-testid="link-promo-giveaway" onClick={() => go('giveaway')} className="underline underline-offset-2 hover:text-ink">Bay Build 01 concept · free entry · no purchase necessary</button></div>
      <div className="flex items-center gap-6 px-5 lg:px-10 h-16">
        <button className="md:hidden" aria-label="Open menu" data-testid="button-menu" onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</button>
        <button onClick={() => go('home')} data-testid="link-store-home"><Wordmark dark /></button>
        <nav className="hidden md:flex items-center gap-6 text-[13px] uppercase tracking-[0.12em] text-bone/75">
          {[['shop', 'Shop all'], ['apparel', 'Apparel'], ['parts', 'Parts'], ['accessories', 'Accessories'], ['build-gallery', 'Builds'], ['giveaway', 'Free entry'], ['about', 'About']].map(([k, l]) => (
            <button key={k} data-testid={`nav-${k}`} onClick={() => go(k)} className="hover:text-copper transition-colors">{l}</button>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-4">
          <form onSubmit={(e) => { e.preventDefault(); go('search'); }} className="hidden lg:flex items-center gap-2 border border-white/15 rounded-sm px-3 h-9 w-56 focus-within:border-copper transition-colors">
            <Search size={15} className="text-bone/50" /><input data-testid="input-header-search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search hoodies, hitch…" className="bg-transparent outline-none text-sm w-full placeholder:text-bone/40" />
          </form>
          <button className="lg:hidden" aria-label="Search" onClick={() => go('search')}><Search size={19} /></button>
          <button className="hidden md:block" aria-label="Saved" onClick={() => go('saved')}><Heart size={19} /></button>
          <button className="hidden md:block" aria-label="Account" onClick={() => go('account')}><User size={19} /></button>
          <button aria-label="Cart" data-testid="button-cart" onClick={() => go('cart')} className="relative"><ShoppingBag size={19} />{count > 0 && <span className="absolute -top-2 -right-2 bg-copper text-paper text-[10px] w-4 h-4 rounded-full grid place-items-center">{count}</span>}</button>
        </div>
      </div>
      {menu && (
        <div className="md:hidden border-t border-white/10 px-5 py-4 grid gap-3 rise">
          {['shop', 'apparel', 'parts', 'accessories', 'build-gallery', 'giveaway', 'journal', 'about', 'account', 'support', 'faq'].map((k) => (
            <button key={k} onClick={() => go(k)} className="flex justify-between font-display text-2xl uppercase">{({ journal: 'Journal', 'build-gallery': 'Builds', giveaway: 'Free entry concept' } as Record<string, string>)[k] ?? k}<ChevronRight /></button>
          ))}
        </div>
      )}
    </header>
  );
}

function ProductCard({ p, ctx, compact = false }: { p: Product; ctx: Ctx; compact?: boolean }) {
  const on = ctx.saved.includes(p.id);
  return (
    <div className="group" data-testid={`card-product-${p.id}`}>
      <div className="relative aspect-[4/5] overflow-hidden bg-graphite rounded-sm">
        <button onClick={() => ctx.go('product', p.id)} className="absolute inset-0" aria-label={p.name}><img src={img(p.img)} alt="" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" /></button>
        {p.tag && <span className="absolute top-2 left-2 bg-bone text-ink text-[10px] uppercase tracking-[0.12em] px-2 py-1 font-semibold">{p.tag}</span>}
        <button aria-label="Save" data-testid={`button-save-${p.id}`} onClick={() => ctx.toggleSave(p.id)} className={`absolute top-2 right-2 w-8 h-8 grid place-items-center rounded-full bg-char/70 backdrop-blur transition-colors ${on ? 'text-copper' : 'text-bone'}`}><Heart size={15} fill={on ? 'currentColor' : 'none'} /></button>
      </div>
      <button onClick={() => ctx.go('product', p.id)} className="text-left w-full mt-2.5">
        <div className={`${compact ? 'text-[13px]' : 'text-sm'} font-medium leading-snug`}>{p.name}</div>
        <div className="flex items-center justify-between mt-1"><span className="font-mono text-[13px] text-copper-soft">{cad(p.price)}</span><span className={`text-[10px] uppercase tracking-wider ${p.stock === 'Low stock' ? 'text-signal' : 'text-bone/45'}`}>{p.stock}</span></div>
      </button>
    </div>
  );
}

function SectionHead({ k, t, action, onAction }: { k: string; t: string; action?: string; onAction?: () => void }) {
  return (
    <div className="flex items-end justify-between mb-5">
      <div><div className="font-mono text-[10px] tracking-[0.25em] text-copper uppercase">{k}</div><h2 className="font-display font-black uppercase text-3xl md:text-4xl mt-1">{t}</h2></div>
      {action && <button onClick={onAction} className="text-[12px] uppercase tracking-[0.14em] text-bone/70 hover:text-copper flex items-center gap-1">{action}<ArrowRight size={14} /></button>}
    </div>
  );
}

function HomeScreen(ctx: Ctx) {
  const { go, app } = ctx;
  return (
    <div>
      <section className={`relative ${app ? 'h-[440px]' : 'h-[560px] md:h-[680px]'} overflow-hidden`}>
        <img src={img('hero-truck.jpg')} alt="Matte charcoal truck in the C&B workshop" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-char via-char/40 to-transparent" />
        <div className={`absolute bottom-0 left-0 right-0 ${app ? 'p-5' : 'p-6 md:p-14'} max-w-4xl`}>
          <div className="font-mono text-[10px] tracking-[0.3em] uppercase text-copper-soft">Drop 03 · Northern Build Series</div>
          <h1 className={`font-display font-black uppercase leading-[0.86] mt-3 ${app ? 'text-5xl' : 'text-6xl md:text-[110px]'}`}>Built in<br />the bay.<br /><span className="text-copper">Worn</span> outside it.</h1>
          <p className="text-bone/75 mt-4 max-w-md text-[15px]">Apparel, machined parts and shop goods from a working Canadian garage. Every piece earns its spot on the bench first.</p>
          <div className="flex flex-wrap gap-3 mt-6">
            <button data-testid="button-hero-shop" onClick={() => go('shop')} className={`${btn} bg-copper text-paper`}>Shop the drop</button>
            <button onClick={() => go('journal')} className={`${btn} border border-bone/30`}>See the builds</button>
          </div>
        </div>
      </section>

      <div className="overflow-hidden border-y border-white/10 py-3"><div className="marquee flex gap-10 whitespace-nowrap w-max font-display uppercase text-xl text-bone/40">{Array.from({ length: 2 }).map((_, i) => <span key={i} className="flex gap-10">{['Made in a real garage', 'Ships across all 13 provinces & territories', 'Machined parts made to order', 'EST. 2026', 'Fitment checked by humans'].map((t) => <span key={t} className="flex items-center gap-10">{t}<span className="text-copper">/</span></span>)}</span>)}</div></div>

      <section className={app ? 'px-4 py-8' : 'px-6 lg:px-14 py-16'}>
        <SectionHead k="Merchandise · sold on its own" t="Pick your lane" />
        <div className={`grid gap-3 ${app ? 'grid-cols-2' : 'md:grid-cols-[1.4fr_1fr_1fr]'}`}>
          {[['apparel', 'Apparel', 'hoodie.jpg', 'Heavyweight, shop-tested'], ['parts', 'Machined parts', 'billet-part.jpg', 'Made to order'], ['accessories', 'Shop goods', 'merch.jpg', 'Caps, pins, tags']].map(([k, t, i, s], idx) => (
            <button key={k} data-testid={`card-collection-${k}`} onClick={() => go(k)} className={`group relative overflow-hidden rounded-sm text-left ${app ? (idx === 0 ? 'col-span-2 h-44' : 'h-36') : 'h-80'}`}>
              <img src={img(i)} alt="" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-char/90 to-transparent" />
              <div className="absolute bottom-4 left-4"><div className="font-display font-black uppercase text-2xl md:text-3xl">{t}</div><div className="text-[11px] uppercase tracking-[0.14em] text-bone/70">{s}</div></div>
            </button>
          ))}
        </div>
      </section>

      <section className={app ? 'px-4 pb-8' : 'px-6 lg:px-14 pb-16'}>
        <SectionHead k="New releases" t="Fresh off the press" action="All products" onAction={() => go('shop')} />
        <div className={`grid gap-4 ${app ? 'grid-cols-2' : 'grid-cols-2 lg:grid-cols-4'}`}>{PRODUCTS.filter((p) => p.cat === 'apparel' || p.tag).slice(0, 4).map((p) => <ProductCard key={p.id} p={p} ctx={ctx} compact={app} />)}</div>
      </section>

      <CommunitySpotlight go={go} app={app} />

      <section className={`bg-bone text-ink ${app ? 'px-4 py-10' : 'px-6 lg:px-14 py-20'} grid md:grid-cols-2 gap-10 items-center`}>
        <div className="relative"><img src={img('billet-part.jpg')} alt="Machined billet part" className="w-full aspect-[4/3] object-cover rounded-sm" /><span className="absolute -bottom-3 left-4 bg-ink text-bone font-mono text-[10px] tracking-widest uppercase px-3 py-1.5">6061-T6 · Type III anodized</span></div>
        <div>
          <div className="font-mono text-[10px] tracking-[0.25em] text-copper uppercase">Parts showcase</div>
          <h2 className="font-display font-black uppercase text-4xl md:text-6xl leading-[0.9] mt-2">Machined to your truck, not a catalogue.</h2>
          <p className="mt-4 text-ink/70">Every part page carries structured fitment data — receiver size, platform, torque spec — kept separate from apparel sizing so you never guess.</p>
          <div className="mt-6 grid grid-cols-3 gap-px bg-ink/15 border border-ink/15 text-center">{[['48 h', 'Fitment reply'], ['3', 'Finishes'], ['1:1', 'Human checked']].map(([a, b]) => <div key={b} className="bg-bone py-4"><div className="font-display font-black text-3xl">{a}</div><div className="text-[10px] uppercase tracking-wider text-ink/60">{b}</div></div>)}</div>
          <button onClick={() => go('parts')} className={`${btn} bg-ink text-bone mt-6`}>Browse parts</button>
        </div>
      </section>

      <section className={app ? 'px-4 py-10' : 'px-6 lg:px-14 py-20'}>
        <SectionHead k="Featured builds" t="From the bay" action="Build gallery" onAction={() => go('build-gallery')} />
        <div className={`grid gap-4 ${app ? '' : 'md:grid-cols-[2fr_1fr]'}`}>
          <button onClick={() => go('build-gallery')} className="relative h-80 md:h-[420px] overflow-hidden rounded-sm group text-left"><img src={img('build-detail.jpg')} alt="" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" /><div className="absolute inset-0 bg-gradient-to-t from-char to-transparent" /><div className="absolute bottom-5 left-5"><div className="font-mono text-[10px] text-copper-soft uppercase tracking-widest">Shop study 014 · design reference</div><div className="font-display font-black uppercase text-3xl md:text-5xl">The Compound Turbo Study</div></div></button>
          <div className="grid gap-4">
            <div className="border border-white/10 p-5 rounded-sm"><div className="flex items-center justify-between"><div className="font-mono text-[10px] uppercase tracking-widest text-bone/50">Customer reviews</div><DemoTag>Sample reviews</DemoTag></div>
              {[['Kyle B., Lethbridge AB', 'Hoodie survived a full winter of shop work and still looks right.'], ['Annie L., Rimouski QC', 'Hitch cap fit perfectly — they confirmed my receiver size first.']].map(([n, t]) => <div key={n} className="mt-4"><div className="flex text-copper gap-0.5">{Array.from({ length: 5 }).map((_, i) => <Star key={i} size={12} fill="currentColor" />)}</div><p className="text-sm mt-1.5">"{t}"</p><div className="text-[11px] text-bone/50 mt-1">{n}</div></div>)}
            </div>
            <div className="relative overflow-hidden rounded-sm h-40"><img src={img('merch.jpg')} alt="" className="absolute inset-0 w-full h-full object-cover opacity-60" /><div className="relative p-5"><div className="font-mono text-[10px] uppercase tracking-widest text-bone/70 flex items-center gap-2"><Instagram size={12} />@cbgarage.builds · demo handle</div><div className="font-display font-black uppercase text-2xl mt-2">Tag your build</div></div></div>
          </div>
        </div>
      </section>

      <section className={`${app ? 'mx-4 p-6' : 'mx-6 lg:mx-14 p-10'} rounded-sm bg-boreal text-bone grid md:grid-cols-[1fr_auto] gap-6 items-center`}>
        <div><div className="font-mono text-[10px] uppercase tracking-[0.25em] text-boreal-soft">Proposed · Pending approval</div><h3 className="font-display font-black uppercase text-3xl md:text-5xl mt-1">C&amp;B Marketplace</h3><p className="text-bone/80 mt-2 max-w-lg">Buy and sell trucks, parts, sleds and tools coast to coast to coast. Fixed prices, every listing admin-reviewed before it goes public, delivery costs stated up front.</p></div>
        <div className="flex gap-3"><span className={`${btn} bg-bone text-boreal`}>Coming soon</span></div>
      </section>

      <section className={`${app ? 'px-4 py-10' : 'px-6 lg:px-14 py-20'} grid md:grid-cols-2 gap-10 items-center`}>
        <div className="flex justify-center gap-4"><div className="w-40 h-80 rounded-[28px] border-4 border-graphite bg-graphite overflow-hidden relative rotate-[-6deg]"><img src={img('hoodie.jpg')} alt="" className="h-full object-cover" /></div><div className="w-40 h-80 rounded-[28px] border-4 border-graphite bg-ink overflow-hidden mt-10 rotate-[4deg] grid place-items-center"><MarkC size={80} /></div></div>
        <div><div className="font-mono text-[10px] tracking-[0.25em] text-copper uppercase">The app</div><h2 className="font-display font-black uppercase text-4xl md:text-5xl mt-1">Drop alerts in your pocket.</h2><p className="text-bone/70 mt-3">Restock pings, order tracking and saved fitment for your rig on iOS and Android.</p><div className="flex gap-3 mt-5"><span className={`${btn} border border-bone/30`}>App Store · demo</span><span className={`${btn} border border-bone/30`}>Google Play · demo</span></div></div>
      </section>

      <section className={`${app ? 'px-4 pb-10' : 'px-6 lg:px-14 pb-20'}`}>
        <form onSubmit={(e) => { e.preventDefault(); ctx.flash('Subscribed (demo only)'); }} className="border border-white/15 p-6 md:p-10 rounded-sm grid md:grid-cols-[1fr_1.2fr] gap-6 items-center blueprint-grid-dark">
          <div><h3 className="font-display font-black uppercase text-3xl">The Shop Sheet</h3><p className="text-bone/60 text-sm mt-1">One email per drop. Unsubscribe anytime. CASL-compliant consent.</p></div>
          <div className="flex gap-2"><input data-testid="input-newsletter" required type="email" placeholder="you@email.ca" className="flex-1 bg-transparent border border-white/20 h-11 px-3 rounded-sm outline-none focus:border-copper" /><button data-testid="button-newsletter" className={`${btn} bg-copper text-paper`}>Join</button></div>
        </form>
      </section>
    </div>
  );
}

function Catalogue(ctx: Ctx & { cat: 'all' | Product['cat']; searching?: boolean }) {
  const { cat, searching, app, q, setQ } = ctx;
  const [c, setC] = useState<string>(cat);
  const [sort, setSort] = useState('featured');
  const [stockOnly, setStockOnly] = useState(false);
  const [maxP, setMaxP] = useState(200);
  const [filters, setFilters] = useState(!app);
  const list = useMemo(() => {
    let l = PRODUCTS.filter((p) => (c === 'all' || p.cat === c) && p.price <= maxP && (!stockOnly || p.stock !== 'Made to order') && p.name.toLowerCase().includes(q.toLowerCase()));
    if (sort === 'low') l = [...l].sort((a, b) => a.price - b.price);
    if (sort === 'high') l = [...l].sort((a, b) => b.price - a.price);
    return l;
  }, [c, sort, stockOnly, maxP, q]);
  const title = c === 'all' ? (searching ? 'Search' : 'Shop all') : c === 'parts' ? 'Automotive parts' : c === 'accessories' ? 'Accessories & merch' : 'Apparel';
  return (
    <div className={app ? 'px-4 py-5' : 'px-6 lg:px-14 py-10'}>
      <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-bone/50">Shop / {title}</div>
      <h1 className="font-display font-black uppercase text-5xl md:text-7xl mt-1">{title}</h1>
      <div className="flex items-center gap-2 mt-5 border border-white/15 rounded-sm px-3 h-12 focus-within:border-copper transition-colors">
        <Search size={17} className="text-bone/50" /><input autoFocus={searching} data-testid="input-search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products" className="bg-transparent outline-none flex-1" />
        {q && <button onClick={() => setQ('')} aria-label="Clear"><X size={16} /></button>}
      </div>
      <div className="flex gap-2 mt-4 overflow-x-auto no-scrollbar">
        {['all', 'apparel', 'parts', 'accessories'].map((k) => <button key={k} data-testid={`chip-${k}`} onClick={() => setC(k)} className={`shrink-0 px-4 h-9 rounded-full text-[12px] uppercase tracking-wider border transition-colors ${c === k ? 'bg-copper border-copper text-paper' : 'border-white/15 text-bone/70'}`}>{k}</button>)}
        <button onClick={() => setFilters(!filters)} className="shrink-0 px-4 h-9 rounded-full text-[12px] uppercase tracking-wider border border-white/15 ml-auto">Filters</button>
      </div>
      <div className={`mt-6 grid gap-8 ${filters && !app ? 'md:grid-cols-[220px_1fr]' : ''}`}>
        {filters && (
          <aside className="space-y-5 text-sm rise border border-white/10 p-4 rounded-sm h-fit" data-testid="panel-filters">
            <div><div className="font-mono text-[10px] uppercase tracking-widest text-bone/50 mb-2">Sort</div><select data-testid="select-sort" value={sort} onChange={(e) => setSort(e.target.value)} className="w-full bg-graphite h-10 px-2 rounded-sm"><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></div>
            <div><div className="font-mono text-[10px] uppercase tracking-widest text-bone/50 mb-2">Max price · {cad(maxP)}</div><input type="range" min={20} max={200} value={maxP} onChange={(e) => setMaxP(Number(e.target.value))} className="w-full accent-[#c4622d]" /></div>
            <label className="flex items-center gap-2"><input type="checkbox" checked={stockOnly} onChange={(e) => setStockOnly(e.target.checked)} className="accent-[#c4622d]" />Ships now (hide made-to-order)</label>
            <div><div className="font-mono text-[10px] uppercase tracking-widest text-bone/50 mb-2">Fitment</div><select className="w-full bg-graphite h-10 px-2 rounded-sm"><option>Any receiver</option><option>2 in</option><option>2.5 in</option></select></div>
          </aside>
        )}
        <div>
          <div className="text-[12px] text-bone/50 mb-3" data-testid="text-result-count">{list.length} products</div>
          {list.length ? (
            <div className={`grid gap-4 ${app ? 'grid-cols-2' : 'grid-cols-2 lg:grid-cols-3'}`}>{list.map((p) => <ProductCard key={p.id} p={p} ctx={ctx} compact={app} />)}</div>
          ) : (
            <div className="border border-dashed border-white/15 rounded-sm p-10 text-center"><Wrench className="mx-auto text-copper" /><div className="font-display font-black uppercase text-2xl mt-3">Nothing on the bench</div><p className="text-bone/60 text-sm mt-1">Try a broader search or clear filters.</p><button onClick={() => { setQ(''); setC('all'); setMaxP(200); setStockOnly(false); }} className={`${btn} border border-bone/30 mt-4`}>Reset</button></div>
          )}
        </div>
      </div>
    </div>
  );
}

function ProductDetail(ctx: Ctx) {
  const p = PRODUCTS.find((x) => x.id === ctx.pid) ?? PRODUCTS[0];
  const [size, setSize] = useState(p.sizes?.[2] ?? p.sizes?.[0]);
  const [color, setColor] = useState(p.colors?.[0]);
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState(p.cat === 'parts' ? 'fitment' : 'size');
  const on = ctx.saved.includes(p.id);
  return (
    <div className={ctx.app ? '' : 'px-6 lg:px-14 py-10'}>
      <div className={`grid gap-8 ${ctx.app ? '' : 'md:grid-cols-[1.2fr_1fr]'}`}>
        <div className="grid grid-cols-2 gap-2">
          <img src={img(p.img)} alt={p.name} className="col-span-2 w-full aspect-[4/3] object-cover rounded-sm" />
          {!ctx.app && <><img src={img('build-detail.jpg')} alt="" className="aspect-square object-cover rounded-sm" /><img src={img('hero-truck.jpg')} alt="" className="aspect-square object-cover rounded-sm" /></>}
        </div>
        <div className={ctx.app ? 'px-4 pb-8' : 'md:sticky md:top-28 h-fit'}>
          <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-copper">{p.cat}{p.tag ? ` · ${p.tag}` : ''}</div>
          <h1 className="font-display font-black uppercase text-4xl md:text-5xl leading-[0.92] mt-2" data-testid="text-product-name">{p.name}</h1>
          <div className="flex items-center gap-3 mt-3"><span className="font-mono text-2xl text-copper-soft">{cad(p.price)}</span><span className={`text-[11px] uppercase tracking-wider ${p.stock === 'Low stock' ? 'text-signal' : 'text-bone/50'}`}>· {p.stock}</span></div>
          <p className="text-bone/70 mt-4">{p.desc}</p>
          {p.colors && <div className="mt-5"><div className="text-[11px] uppercase tracking-widest text-bone/50 mb-2">Colour · {color}</div><div className="flex gap-2">{p.colors.map((c) => <button key={c} onClick={() => setColor(c)} className={`px-3 h-9 border rounded-sm text-sm transition-colors ${color === c ? 'border-copper text-copper' : 'border-white/15'}`}>{c}</button>)}</div></div>}
          {p.sizes && <div className="mt-4"><div className="text-[11px] uppercase tracking-widest text-bone/50 mb-2 flex justify-between">Size<button onClick={() => setTab('size')} className="flex items-center gap-1 text-copper-soft normal-case tracking-normal"><Ruler size={12} />Size guide</button></div><div className="flex gap-2">{p.sizes.map((s) => <button key={s} data-testid={`size-${s}`} onClick={() => setSize(s)} className={`w-12 h-11 border rounded-sm font-mono text-sm transition-colors ${size === s ? 'bg-bone text-ink border-bone' : 'border-white/15'}`}>{s}</button>)}</div></div>}
          <div className="flex gap-2 mt-6">
            <div className="flex items-center border border-white/15 rounded-sm"><button aria-label="Decrease" onClick={() => setQty(Math.max(1, qty - 1))} className="w-10 h-11 grid place-items-center"><Minus size={14} /></button><span className="w-6 text-center font-mono">{qty}</span><button aria-label="Increase" onClick={() => setQty(qty + 1)} className="w-10 h-11 grid place-items-center"><Plus size={14} /></button></div>
            <button data-testid="button-add-to-cart" onClick={() => ctx.add({ id: p.id, qty, size, color })} className={`${btn} bg-copper text-paper flex-1`}>Add to cart</button>
            <button aria-label="Save" onClick={() => ctx.toggleSave(p.id)} className={`w-11 h-11 border rounded-sm grid place-items-center ${on ? 'text-copper border-copper' : 'border-white/15'}`}><Heart size={17} fill={on ? 'currentColor' : 'none'} /></button>
          </div>
          <NoEntryNote className="mt-4" />
          <div className="mt-3 text-[12px] text-bone/55 flex items-center gap-2"><Truck size={14} />Estimated delivery to T4N (Red Deer, AB): 4–6 business days · single-sourced from shipping policy</div>
          <div className="mt-6 border-t border-white/10">
            <div className="flex gap-5 text-[12px] uppercase tracking-wider">{[['size', 'Sizing'], ['fitment', 'Compatibility'], ['ship', 'Shipping']].map(([k, l]) => <button key={k} onClick={() => setTab(k)} className={`py-3 border-b-2 transition-colors ${tab === k ? 'border-copper text-bone' : 'border-transparent text-bone/50'}`}>{l}</button>)}</div>
            <div className="text-sm text-bone/70 py-3 rise" key={tab}>
              {tab === 'size' && <table className="w-full font-mono text-[12px]"><thead className="text-bone/40"><tr><td>Size</td><td>Chest cm</td><td>Length cm</td></tr></thead><tbody>{[['S', 104, 69], ['M', 112, 72], ['L', 120, 75], ['XL', 128, 78]].map((r) => <tr key={r[0]} className="border-t border-white/5"><td className="py-1.5">{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td></tr>)}</tbody></table>}
              {tab === 'fitment' && <div>{p.fit ?? 'Apparel — no vehicle fitment required.'}<div className="mt-2 flex gap-2"><input placeholder="Year / make / model" className="bg-graphite h-9 px-2 rounded-sm flex-1" /><button onClick={() => ctx.flash('Fitment request logged (demo)')} className="px-3 bg-bone text-ink text-xs uppercase font-semibold rounded-sm">Check</button></div></div>}
              {tab === 'ship' && 'Ships from Alberta. Packing 3–5 business days. Remote and northern postal codes (X0A–X1A, Y0B) show carrier-specific estimates at checkout. Returns within 30 days on unworn apparel; made-to-order parts are final sale.'}
            </div>
          </div>
        </div>
      </div>
      <section className={ctx.app ? 'px-4 pb-8' : 'pt-16'}><SectionHead k="Pairs with" t="Complete the kit" /><div className="grid grid-cols-2 md:grid-cols-4 gap-4">{PRODUCTS.filter((x) => x.id !== p.id).slice(0, 4).map((x) => <ProductCard key={x.id} p={x} ctx={ctx} compact />)}</div></section>
    </div>
  );
}

function totals(cart: Line[]) {
  const sub = cart.reduce((a, l) => a + (PRODUCTS.find((p) => p.id === l.id)?.price ?? 0) * l.qty, 0);
  const ship = sub > 150 || sub === 0 ? 0 : 14.95;
  const tax = (sub + ship) * 0.05;
  return { sub, ship, tax, total: sub + ship + tax };
}

function Cart(ctx: Ctx) {
  const t = totals(ctx.cart);
  if (!ctx.cart.length) return <div className="px-6 py-20 text-center"><ShoppingBag className="mx-auto text-copper" size={36} /><h1 className="font-display font-black uppercase text-4xl mt-4">Your cart is empty</h1><p className="text-bone/60 mt-2">The bench is clear. Go find something worth hauling home.</p><button onClick={() => ctx.go('shop')} className={`${btn} bg-copper text-paper mt-6`}>Shop now</button></div>;
  return (
    <div className={`${ctx.app ? 'px-4 py-5' : 'px-6 lg:px-14 py-10'} grid gap-8 md:grid-cols-[1.5fr_1fr]`}>
      <div>
        <h1 className="font-display font-black uppercase text-5xl">Cart</h1>
        <div className="mt-5 divide-y divide-white/10 border-y border-white/10">
          {ctx.cart.map((l, i) => { const p = PRODUCTS.find((x) => x.id === l.id)!; return (
            <div key={i} className="flex gap-4 py-4" data-testid={`row-cart-${l.id}`}>
              <img src={img(p.img)} alt="" className="w-20 h-24 object-cover rounded-sm" />
              <div className="flex-1"><div className="font-medium text-sm">{p.name}</div><div className="text-[12px] text-bone/50 mt-0.5">{[l.size, l.color].filter(Boolean).join(' · ')}</div>
                <div className="flex items-center gap-3 mt-3"><button aria-label="Decrease" onClick={() => ctx.setCart((c) => c.map((x, j) => (j === i ? { ...x, qty: Math.max(1, x.qty - 1) } : x)))}><Minus size={14} /></button><span className="font-mono">{l.qty}</span><button aria-label="Increase" onClick={() => ctx.setCart((c) => c.map((x, j) => (j === i ? { ...x, qty: x.qty + 1 } : x)))}><Plus size={14} /></button><button data-testid={`button-remove-${l.id}`} onClick={() => ctx.setCart((c) => c.filter((_, j) => j !== i))} className="ml-auto text-[11px] uppercase tracking-wider text-bone/50 hover:text-copper">Remove</button></div>
              </div>
              <div className="font-mono text-sm">{cad(p.price * l.qty)}</div>
            </div>); })}
        </div>
      </div>
      <Summary t={t}><button data-testid="button-checkout" onClick={() => ctx.go('checkout')} className={`${btn} bg-copper text-paper w-full mt-5`}><Lock size={14} />Checkout</button><p className="text-[11px] text-bone/45 mt-3">By continuing you acknowledge the demo terms. Taxes estimated at 5% GST; HST/QST/PST applied by province at checkout.</p><NoEntryNote className="mt-3" /></Summary>
    </div>
  );
}

function Summary({ t, children }: { t: ReturnType<typeof totals>; children?: ReactNode }) {
  return (
    <aside className="border border-white/10 rounded-sm p-5 h-fit bg-graphite/40">
      <div className="font-mono text-[10px] uppercase tracking-widest text-bone/50">Order summary · CAD</div>
      {[['Subtotal', t.sub], ['Shipping', t.ship], ['Est. tax', t.tax]].map(([a, b]) => <div key={a as string} className="flex justify-between text-sm mt-3"><span className="text-bone/65">{a}</span><span className="font-mono">{b === 0 && a === 'Shipping' ? 'Free' : cad(b as number)}</span></div>)}
      <div className="flex justify-between mt-4 pt-4 border-t border-white/10 font-display font-black text-2xl uppercase"><span>Total</span><span data-testid="text-total">{cad(t.total)}</span></div>
      {children}
    </aside>
  );
}

function Checkout(ctx: Ctx) {
  const [step, setStep] = useState(0);
  const t = totals(ctx.cart);
  const steps = ['Contact', 'Shipping', 'Payment'];
  const field = 'w-full bg-transparent border border-white/15 h-11 px-3 rounded-sm outline-none focus:border-copper transition-colors';
  return (
    <div className={`${ctx.app ? 'px-4 py-5' : 'px-6 lg:px-14 py-10'} grid gap-8 md:grid-cols-[1.5fr_1fr]`}>
      <div>
        <div className="flex items-center gap-2"><DemoTag>Demonstration checkout · no payment processed</DemoTag></div>
        <div className="flex gap-2 mt-4">{steps.map((s, i) => <div key={s} className="flex-1"><div className={`h-1 rounded-full transition-colors ${i <= step ? 'bg-copper' : 'bg-white/10'}`} /><div className={`text-[11px] uppercase tracking-wider mt-2 ${i === step ? 'text-bone' : 'text-bone/45'}`}>{i + 1}. {s}</div></div>)}</div>
        <form key={step} className="mt-6 grid gap-3 rise" onSubmit={(e) => { e.preventDefault(); if (step < 2) setStep(step + 1); else { ctx.setCart(() => []); ctx.go('confirmation'); } }}>
          {step === 0 && <><input required type="email" placeholder="Email" className={field} defaultValue="driver@example.ca" /><input placeholder="Phone (optional)" className={field} /><label className="text-sm flex gap-2 text-bone/70"><input type="checkbox" className="accent-[#c4622d]" />Email me drop alerts (CASL consent)</label></>}
          {step === 1 && <><div className="grid grid-cols-2 gap-3"><input placeholder="First name" className={field} defaultValue="Jordan" /><input placeholder="Last name" className={field} defaultValue="Côté" /></div><input placeholder="Street address" className={field} defaultValue="4812 Gaetz Ave" /><div className="grid grid-cols-3 gap-3"><input placeholder="City" className={field} defaultValue="Red Deer" /><select className={`${field} bg-char`} defaultValue="AB">{PROVINCES.map((p) => <option key={p.code} value={p.code}>{p.code}</option>)}</select><input placeholder="A1A 1A1" pattern="[A-Za-z]\d[A-Za-z] ?\d[A-Za-z]\d" title="Canadian postal code, e.g. T4N 1A1" className={`${field} uppercase font-mono`} defaultValue="T4N 1A1" /></div>
            {[['Canada Post Expedited', '4–6 business days', t.ship], ['Courier Priority', '2–3 business days', 24.5]].map(([a, b, c], i) => <label key={a as string} className="flex items-center gap-3 border border-white/15 rounded-sm p-3 has-[:checked]:border-copper"><input type="radio" name="ship" defaultChecked={i === 0} className="accent-[#c4622d]" /><div className="flex-1"><div className="text-sm">{a}</div><div className="text-[12px] text-bone/50">{b}</div></div><span className="font-mono text-sm">{c === 0 ? 'Free' : cad(c as number)}</span></label>)}</>}
          {step === 2 && <><input placeholder="Card number" className={`${field} font-mono`} defaultValue="4242 4242 4242 4242" /><div className="grid grid-cols-2 gap-3"><input placeholder="MM / YY" className={`${field} font-mono`} defaultValue="08 / 29" /><input placeholder="CVC" className={`${field} font-mono`} defaultValue="•••" /></div><p className="text-[12px] text-bone/50 flex items-center gap-2"><Lock size={12} />Prototype only — production would use a PCI-compliant hosted payment field.</p><NoEntryNote /></>}
          <div className="flex gap-3 mt-2">{step > 0 && <button type="button" onClick={() => setStep(step - 1)} className={`${btn} border border-bone/25`}>Back</button>}<button data-testid="button-checkout-next" className={`${btn} bg-copper text-paper flex-1`}>{step < 2 ? 'Continue' : `Place demo order · ${cad(t.total)}`}</button></div>
        </form>
      </div>
      <Summary t={t} />
    </div>
  );
}

function Confirmation({ go }: { go: (s: string) => void }) {
  return <div className="px-6 py-20 text-center max-w-lg mx-auto"><div className="w-16 h-16 rounded-full bg-copper grid place-items-center mx-auto"><Check size={30} className="text-paper" /></div><div className="font-mono text-[11px] uppercase tracking-widest text-bone/50 mt-6">Demo order CB-20461</div><h1 className="font-display font-black uppercase text-5xl mt-2">It's on the bench.</h1><p className="text-bone/65 mt-3">A confirmation would be emailed in production. Nothing was charged.</p><NoEntryNote className="mt-5 text-left" /><div className="flex gap-3 justify-center mt-6"><button onClick={() => go('tracking')} className={`${btn} bg-copper text-paper`}>Track order</button><button onClick={() => go('home')} className={`${btn} border border-bone/25`}>Keep shopping</button></div></div>;
}

function Login({ go }: { go: (s: string) => void }) {
  const [mode, setMode] = useState<'in' | 'up'>('in');
  return (
    <div className="grid md:grid-cols-2 min-h-[640px]">
      <div className="relative hidden md:block"><img src={img('build-detail.jpg')} alt="" className="absolute inset-0 w-full h-full object-cover" /><div className="absolute inset-0 bg-char/50" /><div className="absolute bottom-10 left-10 font-display font-black uppercase text-6xl leading-[0.9]">Join<br />the crew.</div></div>
      <div className="p-8 md:p-16 flex flex-col justify-center max-w-md">
        <div className="flex gap-6 text-sm uppercase tracking-wider">{(['in', 'up'] as const).map((m) => <button key={m} onClick={() => setMode(m)} className={`pb-2 border-b-2 ${mode === m ? 'border-copper' : 'border-transparent text-bone/50'}`}>{m === 'in' ? 'Sign in' : 'Create account'}</button>)}</div>
        <form key={mode} className="grid gap-3 mt-6 rise" onSubmit={(e) => { e.preventDefault(); go('account'); }}>
          {mode === 'up' && <input placeholder="Full name" className="bg-transparent border border-white/15 h-11 px-3 rounded-sm" />}
          <input type="email" placeholder="Email" className="bg-transparent border border-white/15 h-11 px-3 rounded-sm" defaultValue="driver@example.ca" />
          <input type="password" placeholder="Password" className="bg-transparent border border-white/15 h-11 px-3 rounded-sm" defaultValue="demo-pass" />
          <button data-testid="button-login" className={`${btn} bg-copper text-paper mt-2`}>{mode === 'in' ? 'Sign in' : 'Create account'}</button>
          <p className="text-[11px] text-bone/45">Simulated authentication. Language: English · <button type="button" className="underline">Français</button></p>
        </form>
      </div>
    </div>
  );
}

function Account({ go }: { go: (s: string) => void }) {
  return (
    <div className="px-5 md:px-14 py-8 max-w-4xl">
      <div className="flex items-center gap-4"><div className="w-14 h-14 rounded-full bg-copper grid place-items-center font-display font-black text-2xl text-paper">JC</div><div><h1 className="font-display font-black uppercase text-3xl">Jordan Côté</h1><div className="text-[12px] text-bone/50">Member since 2026 · Red Deer, AB · <DemoTag>Sample account</DemoTag></div></div></div>
      <div className="grid grid-cols-3 gap-px bg-white/10 mt-6 border border-white/10">{[['3', 'Orders'], ['2', 'Saved rigs'], ['$412.80', 'Lifetime']].map(([a, b]) => <div key={b} className="bg-char p-4"><div className="font-display font-black text-2xl">{a}</div><div className="text-[10px] uppercase tracking-wider text-bone/50">{b}</div></div>)}</div>
      <div className="mt-6 divide-y divide-white/10 border-y border-white/10">
        {[['orders', 'Order history', Package], ['free-entry', 'Free-entry demo (separate from orders)', Wrench], ['build-gallery', 'Build gallery', Star], ['tracking', 'Track an order', Truck], ['saved', 'Saved products', Heart], ['notifications', 'Notifications', Bell], ['support', 'Customer support', MessageSquare], ['shipping', 'Shipping & returns', MapPin], ['legal', 'Privacy & legal', Lock], ['login', 'Sign out', User]].map(([k, l, I]) => { const Icon = I as typeof Home; return <button key={k as string} data-testid={`link-account-${k}`} onClick={() => go(k as string)} className="w-full flex items-center gap-3 py-4 hover:text-copper transition-colors"><Icon size={18} /><span className="flex-1 text-left">{l as string}</span><ChevronRight size={16} className="text-bone/40" /></button>; })}
      </div>
    </div>
  );
}

const ORDERS = [['CB-20461', 'Dec 1, 2026', 'In transit', 89.5], ['CB-19877', 'Nov 12, 2026', 'Delivered', 206.4], ['CB-18802', 'Oct 3, 2026', 'Delivered', 116.9]] as const;
function Orders({ go }: { go: (s: string) => void }) {
  return <div className="px-5 md:px-14 py-8 max-w-4xl"><h1 className="font-display font-black uppercase text-5xl">Orders</h1><DemoTag className="mt-2">Sample orders</DemoTag><div className="mt-5 grid gap-3">{ORDERS.map(([id, d, s, t]) => <button key={id} onClick={() => go('tracking')} data-testid={`row-order-${id}`} className="flex items-center gap-4 border border-white/10 rounded-sm p-4 hover:border-copper transition-colors text-left"><Package className="text-copper" /><div className="flex-1"><div className="font-mono text-sm">{id}</div><div className="text-[12px] text-bone/50">{d}</div></div><span className={`text-[11px] uppercase tracking-wider px-2 py-1 rounded-sm ${s === 'In transit' ? 'bg-copper/20 text-copper-soft' : 'bg-white/5 text-bone/60'}`}>{s}</span><span className="font-mono text-sm w-20 text-right">{cad(t)}</span></button>)}</div></div>;
}

function Tracking() {
  const steps = [['Order placed', 'Dec 1 · 10:42'], ['Packed in Red Deer, AB', 'Dec 3 · 14:10'], ['In transit — Calgary hub', 'Dec 4 · 07:55'], ['Out for delivery', 'Est. Dec 6'], ['Delivered', '—']];
  return <div className="px-5 md:px-14 py-8 max-w-3xl"><div className="font-mono text-[11px] uppercase tracking-widest text-bone/50">CB-20461 · Canada Post · demo tracking</div><h1 className="font-display font-black uppercase text-5xl mt-1">Arriving Dec 6</h1><div className="h-2 bg-white/10 rounded-full mt-6 overflow-hidden"><div className="h-full w-[58%] bg-copper rounded-full" /></div><ol className="mt-8 relative border-l border-white/15 ml-2">{steps.map(([a, b], i) => <li key={a} className="pl-6 pb-6 relative"><span className={`absolute -left-[7px] top-1 w-3.5 h-3.5 rounded-full border-2 ${i < 3 ? 'bg-copper border-copper' : 'bg-char border-white/30'}`} /><div className={i < 3 ? '' : 'text-bone/45'}>{a}</div><div className="text-[12px] font-mono text-bone/45">{b}</div></li>)}</ol></div>;
}

function Saved(ctx: Ctx) {
  const l = PRODUCTS.filter((p) => ctx.saved.includes(p.id));
  return <div className={ctx.app ? 'px-4 py-5' : 'px-6 lg:px-14 py-10'}><h1 className="font-display font-black uppercase text-5xl">Saved</h1>{l.length ? <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">{l.map((p) => <ProductCard key={p.id} p={p} ctx={ctx} compact />)}</div> : <div className="border border-dashed border-white/15 rounded-sm p-10 text-center mt-6"><Heart className="mx-auto text-copper" /><p className="mt-3 text-bone/60">Nothing saved yet. Tap the heart on anything you want to come back to.</p></div>}</div>;
}

function Notifications({ go }: { go: (s: string) => void }) {
  return <div className="px-5 md:px-14 py-8 max-w-2xl"><h1 className="font-display font-black uppercase text-4xl">Notifications</h1><div className="mt-5 divide-y divide-white/10">{[['Your order is out of the Calgary hub', '2 h', 'tracking'], ['Boost Gauge Hoodie back in XL', 'Yesterday', 'product'], ['Drop 03 goes live Friday 7 PM MT', '3 d', 'shop']].map(([t, d, k]) => <button key={t} onClick={() => go(k)} className="w-full flex gap-3 py-4 text-left"><span className="w-2 h-2 rounded-full bg-copper mt-2" /><div className="flex-1"><div className="text-sm">{t}</div><div className="text-[11px] text-bone/45">{d}</div></div></button>)}</div></div>;
}

function About() {
  return <div><div className="relative h-80"><img src={img('build-detail.jpg')} alt="" className="absolute inset-0 w-full h-full object-cover" /><div className="absolute inset-0 bg-char/60" /><h1 className="absolute bottom-6 left-6 md:left-14 font-display font-black uppercase text-6xl md:text-8xl">Est. 2026</h1></div><div className="px-6 md:px-14 py-12 grid md:grid-cols-2 gap-10"><p className="font-serif italic text-3xl leading-snug">"We started with two bays, a borrowed lift and a list of builds nobody else would take on."</p><div className="text-bone/70 space-y-4"><p>C&amp;B Garage Custom Builds is a working shop first. The apparel, parts and goods come out of what we actually use and make on the floor.</p><p>Founder story and team photography are placeholders pending client content.</p></div></div></div>;
}

function Journal() {
  return <div className="px-6 md:px-14 py-10"><h1 className="font-display font-black uppercase text-6xl">Build journal</h1><p className="text-bone/60 mt-2">Community builds, how-tos and shop notes.</p><div className="grid md:grid-cols-3 gap-6 mt-8">{[['Build 014', 'Compound turbo Ram, start to dyno', 'build-detail.jpg'], ['Field notes', 'Winterizing a sled trailer in Prince George', 'market-rural.jpg'], ['How-to', 'Measuring your receiver before ordering', 'billet-part.jpg']].map(([k, t, i]) => <article key={t} className="group"><div className="overflow-hidden rounded-sm aspect-[4/3]"><img src={img(i)} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" /></div><div className="font-mono text-[10px] uppercase tracking-widest text-copper mt-3">{k}</div><h3 className="font-display font-black uppercase text-2xl leading-tight mt-1">{t}</h3></article>)}</div></div>;
}

function Support({ flash }: { flash: (t: string) => void }) {
  return <div className="px-6 md:px-14 py-10 grid md:grid-cols-2 gap-10"><div><h1 className="font-display font-black uppercase text-6xl">Talk to the shop</h1><p className="text-bone/60 mt-3">Real people, Mon–Fri 8–5 MT. Fitment questions answered within 2 business days.</p><div className="mt-6 space-y-2 text-sm"><div>help@cbgarage.ca (placeholder)</div><div>Red Deer, AB (placeholder)</div></div><div className="flex gap-3 mt-4 text-bone/60"><Instagram size={18} /><Youtube size={18} /></div></div><form onSubmit={(e) => { e.preventDefault(); flash('Message sent (demo)'); }} className="grid gap-3"><select className="bg-graphite h-11 px-3 rounded-sm"><option>Order question</option><option>Fitment question</option><option>Returns</option></select><input placeholder="Order # (optional)" className="bg-transparent border border-white/15 h-11 px-3 rounded-sm" /><textarea rows={5} placeholder="How can we help?" className="bg-transparent border border-white/15 p-3 rounded-sm" /><button data-testid="button-support-send" className={`${btn} bg-copper text-paper`}>Send</button></form></div>;
}

function Faq() {
  const [o, setO] = useState(0);
  const qs = [['How do I confirm parts fitment?', 'Use the compatibility tab on any part, or send your year/make/model through support. A person checks it.'], ['Do you ship to the territories?', 'Yes — all 13 provinces and territories. Northern and remote postal codes show carrier-specific estimates.'], ['What is your return policy?', '30 days on unworn apparel. Made-to-order parts are final sale unless defective.'], ['Is the site available in French?', 'The platform is built French-ready; translated content is planned for launch phase two.']];
  return <div className="px-6 md:px-14 py-10 max-w-3xl"><h1 className="font-display font-black uppercase text-6xl">FAQ</h1><div className="mt-6 border-t border-white/10">{qs.map(([q, a], i) => <div key={q} className="border-b border-white/10"><button onClick={() => setO(o === i ? -1 : i)} className="w-full flex justify-between py-5 text-left font-medium">{q}<Plus size={18} className={`transition-transform ${o === i ? 'rotate-45 text-copper' : ''}`} /></button>{o === i && <p className="pb-5 text-bone/65 rise">{a}</p>}</div>)}</div></div>;
}

function Policy({ kind }: { kind: 'shipping' | 'legal' }) {
  const s = kind === 'shipping'
    ? [['Processing', 'Orders pack in 3–5 business days. This single value feeds every product page to prevent conflicting timelines.'], ['Rates', 'Free over $150 CAD. Flat $14.95 Expedited otherwise. Courier options at checkout.'], ['Remote & northern', 'Carrier-specific estimates for NT, NU, YT and rural routes.'], ['Returns', '30 days, unworn apparel. Made-to-order parts final sale.']]
    : [['Privacy', 'Designed for PIPEDA and Quebec Law 25 obligations. Requires legal review before launch.'], ['Cookies', 'Consent banner with granular choices.'], ['Terms', 'Placeholder terms of sale pending counsel.'], ['Accessibility', 'Targeting WCAG 2.2 AA.']];
  return <div className="px-6 md:px-14 py-10 max-w-3xl"><DemoTag>Placeholder policy content</DemoTag><h1 className="font-display font-black uppercase text-6xl mt-2">{kind === 'shipping' ? 'Shipping & returns' : 'Privacy & legal'}</h1><dl className="mt-6 grid gap-6">{s.map(([a, b]) => <div key={a} className="grid md:grid-cols-[180px_1fr] gap-2 border-t border-white/10 pt-4"><dt className="font-mono text-[11px] uppercase tracking-widest text-copper">{a}</dt><dd className="text-bone/75">{b}</dd></div>)}</dl></div>;
}

function Splash({ go }: { go: (s: string) => void }) {
  return <button onClick={() => go('onboarding')} data-testid="button-splash" className="h-full min-h-[700px] w-full grid place-items-center bg-char"><div className="text-center rise"><MarkC size={110} bg="#c4622d" fg="#f6f2ea" accent="#141518" /><div className="font-display font-black uppercase text-3xl mt-5">C&amp;B Garage</div><div className="font-mono text-[10px] tracking-[0.3em] text-bone/50 mt-1">TAP TO START</div></div></button>;
}

function Onboarding({ go }: { go: (s: string) => void }) {
  const [i, setI] = useState(0);
  const s = [['Built in the bay', 'Apparel and parts from a real working garage.', 'hero-truck.jpg'], ['Fitment, checked', 'Save your rig. We confirm parts fit before they ship.', 'billet-part.jpg'], ['Never miss a drop', 'Restock and release alerts, straight to your phone.', 'hoodie.jpg']];
  return <div className="relative h-full min-h-[700px]"><img key={i} src={img(s[i][2])} alt="" className="absolute inset-0 w-full h-full object-cover rise" /><div className="absolute inset-0 bg-gradient-to-t from-char via-char/60 to-transparent" /><div className="absolute bottom-0 p-6 pb-10 w-full"><div className="flex gap-1.5 mb-6">{s.map((_, j) => <span key={j} className={`h-1 rounded-full transition-all ${j === i ? 'w-8 bg-copper' : 'w-3 bg-white/30'}`} />)}</div><h1 className="font-display font-black uppercase text-5xl leading-[0.9]">{s[i][0]}</h1><p className="text-bone/70 mt-3">{s[i][1]}</p><div className="flex gap-3 mt-6"><button onClick={() => go('home')} className={`${btn} border border-bone/30`}>Skip</button><button data-testid="button-onboard-next" onClick={() => (i < 2 ? setI(i + 1) : go('home'))} className={`${btn} bg-copper text-paper flex-1`}>{i < 2 ? 'Next' : 'Start shopping'}</button></div></div></div>;
}

function Footer({ go }: { go: (s: string) => void }) {
  return (
    <footer className="border-t border-white/10 px-6 lg:px-14 pt-14 pb-24 md:pb-10 mt-10">
      <div className="grid md:grid-cols-[1.5fr_1fr_1fr_1fr_1fr] gap-10">
        <div><Wordmark dark /><p className="text-bone/50 text-sm mt-4 max-w-xs">A working Canadian garage and custom-vehicle community. Merchandise is sold independently; the free-entry build concept never requires or rewards a purchase.</p></div>
        {[['Shop', ['shop', 'apparel', 'parts', 'accessories']], ['Community', ['build-gallery', 'giveaway', 'free-entry', 'giveaway-info']], ['Help', ['support', 'faq', 'shipping', 'tracking']], ['Company', ['about', 'journal', 'legal', 'account']]].map(([h, ks]) => <div key={h as string}><div className="font-mono text-[10px] uppercase tracking-widest text-bone/40 mb-3">{h as string}</div>{(ks as string[]).map((k) => <button key={k} onClick={() => go(k)} className="block text-sm text-bone/75 hover:text-copper capitalize py-1">{({ journal: 'Journal', 'build-gallery': 'Build gallery', giveaway: 'Giveaway concept', 'free-entry': 'Free entry (demo)', 'giveaway-info': 'Proposed rules' } as Record<string, string>)[k] ?? k}</button>)}</div>)}
      </div>
      <div className="mt-12 pt-6 border-t border-white/10 flex flex-wrap justify-between gap-3 text-[11px] text-bone/40 font-mono uppercase tracking-wider"><span>© 2026 C&amp;B Garage Custom Builds · Prototype</span><span>CAD · EN / FR-ready · Ships to 13 provinces &amp; territories</span></div>
    </footer>
  );
}
