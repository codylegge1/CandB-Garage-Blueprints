import type { ReactNode } from 'react';
import { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Search, Bell, Check, X, Flag, ShieldCheck, Plus, Menu } from 'lucide-react';
import { STORE_ADMIN, MARKET_ADMIN, PRODUCTS, LISTINGS, PROVINCES, MARKET_CATS, cad } from '@/data/content';
import { MarkC, DemoTag } from '@/components/brand';
import { ModerationQueue } from './market-listings';

const series = ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'].map((m, i) => ({ m, a: [8420, 9710, 11280, 10340, 13915, 16480][i], b: [212, 268, 341, 309, 402, 487][i] }));

export const slug = (s: string) => s.toLowerCase().replace(/[^a-z]+/g, '-').replace(/-$/, '');

export function AdminApp({ business, initial = 'overview' }: { business: 'store' | 'market'; initial?: string }) {
  const mods = business === 'store' ? STORE_ADMIN : MARKET_ADMIN;
  const [mod, setMod] = useState(mods.find((m) => slug(m) === initial) ?? mods[0]);
  const [nav, setNav] = useState(false);
  const accent = business === 'store' ? '#c4622d' : '#1e5e5b';
  return (
    <div className="min-h-[100dvh] h-full flex bg-[#ebe6dc] text-ink font-sans" data-testid={`proto-admin-${business}`}>
      <aside className={`${nav ? 'flex' : 'hidden'} lg:flex fixed lg:static z-40 inset-y-0 w-60 shrink-0 flex-col bg-ink text-bone`}>
        <div className="flex items-center gap-2 px-4 h-14 border-b border-white/10"><MarkC size={26} bg={accent} /><div className="leading-none"><div className="font-display font-black uppercase">{business === 'store' ? 'C&B Store' : 'C&B Marketplace'}</div><div className="font-mono text-[9px] text-bone/50 tracking-widest uppercase">Admin · demo</div></div></div>
        <nav className="flex-1 overflow-y-auto no-scrollbar py-2">{mods.map((m) => <button key={m} data-testid={`admin-nav-${slug(m)}`} onClick={() => { setMod(m); setNav(false); }} className={`w-full text-left px-4 py-2 text-[13px] flex items-center gap-2 transition-colors ${mod === m ? 'bg-white/10 text-bone' : 'text-bone/60 hover:text-bone'}`}><span className="w-1 h-4 rounded-full" style={{ background: mod === m ? accent : 'transparent' }} />{m}</button>)}</nav>
        <div className="p-4 text-[11px] text-bone/40 border-t border-white/10">Signed in as Owner (simulated)</div>
      </aside>
      <main className="flex-1 min-w-0 flex flex-col">
        <header className="h-14 flex items-center gap-3 px-4 md:px-6 border-b border-ink/10 bg-paper/70 backdrop-blur sticky top-0 z-30">
          <button className="lg:hidden" aria-label="Menu" onClick={() => setNav(!nav)}><Menu size={19} /></button>
          <h1 className="font-display font-black uppercase text-2xl">{mod}</h1>
          <DemoTag className="hidden sm:inline-flex">Illustrative demonstration data</DemoTag>
          <div className="ml-auto flex items-center gap-3"><div className="hidden md:flex items-center gap-2 h-9 px-3 rounded-md border border-ink/15 bg-paper"><Search size={14} className="text-ink/40" /><input placeholder="Search…" className="bg-transparent outline-none text-sm w-40" /></div><Bell size={18} /><span className="w-8 h-8 rounded-full grid place-items-center text-paper text-xs font-semibold" style={{ background: accent }}>CB</span></div>
        </header>
        <div data-testid="admin-role-boundary" className="px-4 md:px-6 py-3 text-[12px] border-b border-ink/15 bg-paper">
          <strong>{business === 'store' ? 'Company-only administration' : 'Marketplace platform administration'}</strong>
          {' · '}{business === 'store' ? 'C&B is the sole merchant. Internal staff manage catalogue, inventory and orders; no external seller accounts.' : 'Buyers and independent sellers have separate responsibilities. Administrators review listings; sellers cannot approve their own posts.'}
          <span className="block text-ink/60 mt-1">Local dashboard concept, not a connected backend. Paid-entry/spot purchase and winner-selection systems are not implemented.</span>
        </div>
        <div key={mod} className="p-4 md:p-6 rise flex-1">{business === 'store' ? <StoreModule mod={mod} accent={accent} /> : <MarketModule mod={mod} accent={accent} />}</div>
      </main>
    </div>
  );
}

function Kpis({ items, accent }: { items: [string, string, string][]; accent: string }) {
  return <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">{items.map(([a, b, c]) => <div key={a} className="bg-paper border border-ink/10 rounded-md p-4"><div className="text-[11px] uppercase tracking-wider text-ink/50">{a}</div><div className="font-display font-black text-3xl mt-1">{b}</div><div className="text-[11px] font-mono mt-1" style={{ color: accent }}>{c}</div></div>)}</div>;
}

function Panel({ title, children, action }: { title: string; children: ReactNode; action?: ReactNode }) {
  return <section className="bg-paper border border-ink/10 rounded-md"><div className="flex items-center justify-between px-4 h-11 border-b border-ink/10"><div className="text-[12px] uppercase tracking-wider font-semibold">{title}</div>{action}</div><div className="p-4">{children}</div></section>;
}

function Chart({ accent }: { accent: string }) {
  return <div className="h-56"><ResponsiveContainer><AreaChart data={series}><defs><linearGradient id={`g${accent}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={accent} stopOpacity={0.35} /><stop offset="1" stopColor={accent} stopOpacity={0} /></linearGradient></defs><XAxis dataKey="m" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} /><YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} width={44} /><Tooltip /><Area dataKey="a" stroke={accent} strokeWidth={2} fill={`url(#g${accent})`} /></AreaChart></ResponsiveContainer></div>;
}

function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return <div className="overflow-x-auto"><table className="w-full text-sm"><thead><tr className="text-left text-[11px] uppercase tracking-wider text-ink/50">{head.map((h) => <th key={h} className="py-2 pr-4 font-medium">{h}</th>)}</tr></thead><tbody>{rows.map((r, i) => <tr key={i} className="border-t border-ink/8 hover:bg-ink/[0.03] transition-colors">{r.map((c, j) => <td key={j} className="py-2.5 pr-4">{c}</td>)}</tr>)}</tbody></table></div>;
}

function Pill({ t, tone = 'n' }: { t: string; tone?: 'ok' | 'warn' | 'bad' | 'n' }) {
  const c = { ok: 'bg-boreal-soft text-boreal', warn: 'bg-signal/25 text-ink', bad: 'bg-destructive/15 text-destructive', n: 'bg-ink/8 text-ink/70' }[tone];
  return <span className={`text-[10px] uppercase tracking-wider px-2 py-0.5 rounded ${c}`}>{t}</span>;
}

function Toggles({ items }: { items: string[] }) {
  const [on, setOn] = useState<Record<string, boolean>>(Object.fromEntries(items.map((x, i) => [x, i % 3 !== 2])));
  return <div className="divide-y divide-ink/10">{items.map((x) => <label key={x} className="flex justify-between items-center py-3 text-sm">{x}<button role="switch" aria-checked={on[x]} onClick={() => setOn({ ...on, [x]: !on[x] })} className={`w-10 h-5.5 h-[22px] rounded-full relative transition-colors ${on[x] ? 'bg-boreal' : 'bg-ink/20'}`}><span className={`absolute top-[3px] w-4 h-4 rounded-full bg-paper transition-transform ${on[x] ? 'translate-x-5' : 'translate-x-1'}`} /></button></label>)}</div>;
}

function StoreModule({ mod, accent }: { mod: string; accent: string }) {
  const [orders, setOrders] = useState([['CB-20461', 'Jordan C.', 'AB', 89.5, 'Paid'], ['CB-20460', 'Priya S.', 'ON', 206.4, 'Packed'], ['CB-20459', 'Luc B.', 'QC', 64, 'Shipped'], ['CB-20458', 'Sam O.', 'NU', 129, 'Paid'], ['CB-20457', 'Erin M.', 'NS', 42.75, 'Shipped']] as [string, string, string, number, string][]);
  const [coupons, setCoupons] = useState([['DROP03', '15%', 'Active', 41], ['NORTH25', '$25 off $150+', 'Scheduled', 0]]);
  const next: Record<string, string> = { Paid: 'Packed', Packed: 'Shipped', Shipped: 'Delivered', Delivered: 'Delivered' };
  switch (mod) {
    case 'Overview': case 'Sales analytics': case 'Reports':
      return <div className="grid gap-4"><Kpis accent={accent} items={[['Revenue (30 d)', cad(16480.35), '+18.4% vs prior'], ['Orders', '487', '+21.2%'], ['Avg order', cad(33.84), '-2.6%'], ['Returning', '38.7%', '+4.1 pts']]} /><div className="grid lg:grid-cols-[2fr_1fr] gap-4"><Panel title="Revenue trend · CAD"><Chart accent={accent} /></Panel><Panel title="Sales by category">{[['Apparel', 58], ['Parts', 29], ['Accessories', 13]].map(([a, b]) => <div key={a} className="mb-3"><div className="flex justify-between text-sm"><span>{a}</span><span className="font-mono">{b}%</span></div><div className="h-2 bg-ink/10 rounded-full mt-1"><div className="h-full rounded-full" style={{ width: `${b}%`, background: accent }} /></div></div>)}</Panel></div>{mod === 'Reports' && <Panel title="Scheduled exports"><Table head={['Report', 'Frequency', 'Format']} rows={[['Sales by province', 'Weekly', 'CSV'], ['Tax summary (GST/HST/QST/PST)', 'Monthly', 'PDF'], ['Inventory valuation', 'Monthly', 'XLSX']]} /></Panel>}</div>;
    case 'Products': case 'Inventory':
      return <Panel title={mod === 'Products' ? 'Catalogue' : 'Stock levels'} action={<button className="text-[12px] flex items-center gap-1" style={{ color: accent }}><Plus size={13} />Add product</button>}><Table head={['Product', 'Category', 'Price', 'Stock', 'Status']} rows={PRODUCTS.map((p, i) => [<span key="n" className="font-medium">{p.name}</span>, p.cat, <span key="p" className="font-mono">{cad(p.price)}</span>, <span key="s" className="font-mono">{[42, 0, 6, 88, 0, 120, 3, 17][i]}{p.stock === 'Made to order' ? ' (MTO)' : ''}</span>, <Pill key="t" t={p.stock} tone={p.stock === 'Low stock' ? 'warn' : 'ok'} />])} /></Panel>;
    case 'Orders':
      return <Panel title="Orders · click status to advance"><Table head={['Order', 'Customer', 'Prov.', 'Total', 'Status']} rows={orders.map((o, i) => [<span key="o" className="font-mono">{o[0]}</span>, o[1], o[2], <span key="t" className="font-mono">{cad(o[3])}</span>, <button key="b" data-testid={`button-advance-${o[0]}`} onClick={() => setOrders(orders.map((x, j) => (j === i ? [x[0], x[1], x[2], x[3], next[x[4]]] : x)))}><Pill t={o[4]} tone={o[4] === 'Delivered' || o[4] === 'Shipped' ? 'ok' : 'warn'} /></button>])} /></Panel>;
    case 'Customers':
      return <Panel title="Customers"><Table head={['Name', 'Province', 'Orders', 'Lifetime', 'Consent']} rows={[['Jordan Côté', 'AB', 3, cad(412.8), 'Email'], ['Priya Singh', 'ON', 5, cad(688.15), 'Email + SMS'], ['Luc Bélanger', 'QC', 1, cad(64), 'None'], ['Sam Okpik', 'NU', 2, cad(171.75), 'Email']].map((r) => r.map((c) => String(c)))} /></Panel>;
    case 'Discounts':
      return <Panel title="Discount codes" action={<button onClick={() => setCoupons([...coupons, ['NEW' + coupons.length, '10%', 'Draft', 0]])} className="text-[12px] flex items-center gap-1" style={{ color: accent }}><Plus size={13} />New code</button>}><Table head={['Code', 'Value', 'Status', 'Uses']} rows={coupons.map((c) => [<span key="c" className="font-mono">{c[0]}</span>, c[1], <Pill key="s" t={String(c[2])} tone={c[2] === 'Active' ? 'ok' : 'n'} />, c[3]])} /><p className="text-[11px] text-ink/50 mt-3">Discounts never attach to giveaway entries. Paid or purchase-linked entries are out of scope; the free-entry build concept is separate and pending professional review.</p></Panel>;
    case 'Homepage CMS': case 'App content':
      return <div className="grid lg:grid-cols-2 gap-4"><Panel title="Sections · drag to reorder (visual)">{['Hero — Drop 03', 'Collections', 'New releases', 'Parts showcase', 'Community build concept (free entry)', 'Featured builds', 'Marketplace teaser', 'App promo', 'Newsletter'].map((s, i) => <div key={s} className="flex items-center gap-3 py-2 border-b border-ink/8 text-sm"><span className="font-mono text-ink/40 w-5">{i + 1}</span>{s}<span className="ml-auto"><Pill t={i === 4 ? 'Concept' : i === 6 ? 'Hidden' : 'Live'} tone={i === 4 || i === 6 ? 'n' : 'ok'} /></span></div>)}</Panel><Panel title={mod === 'App content' ? 'Push & in-app banners' : 'Hero editor'}><input defaultValue="Built in the bay. Worn outside it." className="w-full h-10 px-3 border border-ink/15 rounded-md bg-paper" /><textarea rows={3} defaultValue="Apparel, machined parts and shop goods from a working Canadian garage." className="w-full mt-2 p-3 border border-ink/15 rounded-md bg-paper text-sm" /><div className="flex gap-2 mt-2 text-sm"><span className="px-2 py-1 rounded bg-ink/8">EN</span><span className="px-2 py-1 rounded border border-dashed border-ink/20">FR · needs translation</span></div></Panel></div>;
    case 'Shipping':
      return <Panel title="Shipping zones"><Table head={['Zone', 'Provinces / territories', 'Rate', 'ETA']} rows={[['West', 'BC, AB, SK, MB', cad(14.95), '3–6 d'], ['Central', 'ON, QC', cad(14.95), '4–7 d'], ['Atlantic', 'NB, NS, PE, NL', cad(18.5), '5–8 d'], ['North', 'YT, NT, NU', cad(32.75), '7–14 d']]} /><p className="text-[11px] text-ink/50 mt-3">Packing time single-sourced to policy page (3–5 business days).</p></Panel>;
    case 'Support':
      return <Panel title="Support inbox"><Table head={['Ticket', 'Subject', 'Channel', 'Status']} rows={[['#1042', 'Will the hitch cap fit 2018 F-250?', 'Fitment form', <Pill key="1" t="Open" tone="warn" />], ['#1041', 'Exchange hoodie M → L', 'Email', <Pill key="2" t="Pending" />], ['#1039', 'Iqaluit delivery estimate', 'Chat', <Pill key="3" t="Solved" tone="ok" />]]} /></Panel>;
    case 'Permissions':
      return <Panel title="Roles"><Table head={['Role', 'Catalogue', 'Orders', 'Customers', 'Settings']} rows={[['Owner', '✓', '✓', '✓', '✓'], ['Shop manager', '✓', '✓', '✓', '—'], ['Fulfilment', '—', '✓', '—', '—'], ['Content editor', 'Read', '—', '—', '—']].map((r) => r.map((c) => (c === '✓' ? <Check key="c" size={15} className="text-boreal" /> : c)))} /></Panel>;
    default:
      return <Panel title="Business settings"><Toggles items={['Prices displayed in CAD', 'Automatic GST/HST/QST/PST by province', 'French-language storefront (phase 2)', 'Guest checkout', 'Low-stock alerts at 5 units', 'Two-factor admin sign-in']} /></Panel>;
  }
}

function MarketModule({ mod, accent }: { mod: string; accent: string }) {
  const [queue, setQueue] = useState(LISTINGS.slice(0, 5).map((l, i) => ({ ...l, reason: 'Sample report: ' + ['price far below market', 'new seller, vehicle', 'keyword "raffle"', 'duplicate photos', 'possible scam'][i], state: 'Pending' })));
  const [verif, setVerif] = useState([['Aurora P.', 'YT', 'ID + phone', 'Pending'], ['Garage Lavoie', 'QC', 'Business number', 'Pending'], ['Bea M.', 'NS', 'Phone', 'Pending']]);
  switch (mod) {
    case 'Overview': case 'Analytics':
      return <div className="grid gap-4"><Kpis accent={accent} items={[['Active listings', '12,847', '+9.3% w/w'], ['Registered users', '41,206', '+1,184 this month'], ['Reports open', '37', 'Median 3.4 h to action'], ['Verified sellers', '62.8%', '+3.1 pts']]} /><div className="grid lg:grid-cols-[2fr_1fr] gap-4"><Panel title="New listings per week"><div className="h-56"><ResponsiveContainer><BarChart data={series}><XAxis dataKey="m" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} /><YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} width={36} /><Tooltip /><Bar dataKey="b" fill={accent} radius={[3, 3, 0, 0]} /></BarChart></ResponsiveContainer></div></Panel><Panel title="Top categories">{MARKET_CATS.slice(0, 5).map((c, i) => <div key={c} className="flex justify-between text-sm py-1.5 border-b border-ink/8"><span>{c}</span><span className="font-mono">{[3412, 2871, 1209, 988, 761][i].toLocaleString('en-CA')}</span></div>)}</Panel></div></div>;
    case 'Geography':
      return <Panel title="Listings by province / territory">{PROVINCES.map((p, i) => { const v = [1980, 2210, 610, 420, 230, 540, 48, 19, 4120, 112, 2010, 590, 37][i]; return <div key={p.code} className="flex items-center gap-3 py-1.5 text-sm"><span className="w-8 font-mono">{p.code}</span><span className="w-48 hidden md:block text-ink/60">{p.name}</span><div className="flex-1 h-2.5 bg-ink/10 rounded-full"><div className="h-full rounded-full transition-all" style={{ width: `${(v / 4120) * 100}%`, background: accent }} /></div><span className="w-14 text-right font-mono">{v.toLocaleString('en-CA')}</span></div>; })}</Panel>;
    case 'Moderation queue': case 'Listings':
      return <ModerationQueue accent={accent} />;
    case 'Reported':
      return <Panel title={`${mod} · approve or remove`}><div className="grid gap-2">{queue.map((l, i) => <div key={l.id} className="flex items-center gap-3 border border-ink/10 rounded-md p-3" data-testid={`row-mod-${l.id}`}><Flag size={15} className="text-destructive shrink-0" /><div className="flex-1 min-w-0"><div className="text-sm font-medium truncate">{l.title}</div><div className="text-[11px] text-ink/55">{l.city}, {l.prov} · {l.reason}</div></div>{l.state === 'Pending' ? <><button data-testid={`button-approve-${l.id}`} onClick={() => setQueue(queue.map((x, j) => (j === i ? { ...x, state: 'Approved' } : x)))} className="p-1.5 rounded bg-boreal-soft text-boreal" aria-label="Approve"><Check size={15} /></button><button data-testid={`button-remove-${l.id}`} onClick={() => setQueue(queue.map((x, j) => (j === i ? { ...x, state: 'Removed' } : x)))} className="p-1.5 rounded bg-destructive/15 text-destructive" aria-label="Remove"><X size={15} /></button></> : <Pill t={l.state} tone={l.state === 'Approved' ? 'ok' : 'bad'} />}</div>)}</div></Panel>;
    case 'Verification':
      return <Panel title="Verification requests"><Table head={['User', 'Prov.', 'Method', 'Action']} rows={verif.map((v, i) => [v[0], v[1], v[2], v[3] === 'Pending' ? <div key="a" className="flex gap-2"><button onClick={() => setVerif(verif.map((x, j) => (j === i ? [x[0], x[1], x[2], 'Verified'] : x)))} className="text-[12px] px-2 py-1 rounded bg-boreal text-paper flex items-center gap-1"><ShieldCheck size={12} />Verify</button><button onClick={() => setVerif(verif.map((x, j) => (j === i ? [x[0], x[1], x[2], 'Declined'] : x)))} className="text-[12px] px-2 py-1 rounded border border-ink/20">Decline</button></div> : <Pill key="p" t={v[3]} tone={v[3] === 'Verified' ? 'ok' : 'bad'} />])} /></Panel>;
    case 'Users': case 'Sellers':
      return <Panel title={mod}><Table head={['Name', 'Location', 'Listings', 'Verified', 'Status']} rows={LISTINGS.map((l) => [l.seller, `${l.city}, ${l.prov}`, String((l.price % 7) + 1), l.verified ? <ShieldCheck key="v" size={15} className="text-boreal" /> : '—', <Pill key="s" t="Active" tone="ok" />])} /></Panel>;
    case 'Categories':
      return <Panel title="Category tree"><div className="grid md:grid-cols-2 gap-2">{MARKET_CATS.map((c) => <div key={c} className="flex justify-between border border-ink/10 rounded-md px-3 py-2 text-sm">{c}<span className="text-[11px] text-ink/50">EN / FR</span></div>)}<div className="flex justify-between border border-dashed border-destructive/40 rounded-md px-3 py-2 text-sm text-destructive">Raffles / paid draws<span className="text-[11px]">Blocked</span></div></div></Panel>;
    case 'Disputes': case 'Support tickets':
      return <Panel title={mod}><Table head={['Case', 'Parties', 'Type', 'SLA', 'Status']} rows={[['D-311', 'Dev K. / Ian R.', 'Item not as described', '18 h left', <Pill key="1" t="Open" tone="warn" />], ['D-309', 'Tom W. / Aurora P.', 'No-show at pickup', '2 d left', <Pill key="2" t="Mediating" />], ['D-302', 'Bea M. / Marlene T.', 'Shipping damage', 'Closed', <Pill key="3" t="Resolved" tone="ok" />]]} /></Panel>;
    case 'Content':
      return <Panel title="Safety & help content"><Table head={['Article', 'Languages', 'Updated']} rows={[['Meet in public', 'EN · FR', 'Nov 28'], ['Vehicle inspection checklist', 'EN', 'Nov 20'], ['Prohibited items', 'EN · FR', 'Nov 14']]} /></Panel>;
    case 'Permissions':
      return <Panel title="Roles"><Table head={['Role', 'Moderate', 'Verify', 'Disputes', 'Config']} rows={[['Super admin', 'Yes', 'Yes', 'Yes', 'Yes'], ['Trust & safety', 'Yes', 'Yes', 'Yes', '—'], ['Support agent', 'Read', '—', 'Yes', '—'], ['Analyst', '—', '—', '—', '—']]} /></Panel>;
    default:
      return <Panel title="Platform configuration"><Toggles items={['Fixed-price transactions only', 'Auto-flag keywords (raffle, draw, ticket)', 'Require admin approval before any listing is public', 'Block approval when price or delivery is missing', 'Show safety tips in messages', 'French interface toggle', 'Postal code partial masking (first 3 chars)']} /></Panel>;
  }
}
