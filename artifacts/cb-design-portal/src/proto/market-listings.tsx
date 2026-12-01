import { useState } from 'react';
import { Camera, Eye, Pencil, Trash2, Check, X, Send, AlertTriangle, Clock, Truck, MapPin, RotateCcw, ShieldCheck, Ban } from 'lucide-react';
import { MARKET_CATS, PROVINCES, cad, img } from '@/data/content';
import { DemoTag } from '@/components/brand';
import { useDemoListings, updateListings, validateListing, breakdown, resetDemoMarket, STATUS_LABEL, now, PRICE_RE, POSTAL_RE, type DemoListing, type DeliveryMode, type Transport, type ListingStatus } from './demo-state';

const btn = 'inline-flex items-center justify-center gap-2 font-semibold text-[13px] px-5 h-11 rounded-lg transition-all duration-200 active:scale-[0.98]';
type Go = (s: string, id?: string) => void;

export type Draft = { title: string; price: string; cat: string; city: string; prov: string; postal: string; desc: string; delivery: DeliveryMode | ''; deliveryCost: string; areas: string; transport: Transport | ''; photos: number };
export const EMPTY_DRAFT: Draft = { title: 'Snow tires on rims, 275/65R18', price: '780', cat: 'Auto Parts', city: 'Thunder Bay', prov: 'ON', postal: 'P7B 5E1', desc: 'Two seasons on them. Pickup or ship within Ontario.', delivery: '', deliveryCost: '', areas: '', transport: '', photos: 2 };

export function draftToListing(d: Draft) {
  return { title: d.title, price: PRICE_RE.test(d.price) ? Number(d.price) : null, prov: d.prov, postal: d.postal.toUpperCase(), city: d.city, delivery: (d.delivery || null) as DeliveryMode | null, deliveryCost: d.delivery === 'pickup' ? 0 : d.delivery === 'fixed' && PRICE_RE.test(d.deliveryCost) ? Number(d.deliveryCost) : null, areas: d.delivery === 'pickup' ? `Pickup in ${d.city}, ${d.prov}` : d.areas, transport: (d.delivery === 'pickup' ? 'buyer' : d.transport || null) as Transport | null };
}
export function listingToDraft(l: DemoListing): Draft {
  return { title: l.title, price: l.price === null ? '' : String(l.price), cat: l.cat, city: l.city, prov: l.prov, postal: l.postal, desc: l.desc, delivery: l.delivery ?? '', deliveryCost: l.deliveryCost === null ? '' : String(l.deliveryCost), areas: l.areas, transport: l.transport ?? '', photos: l.photos };
}

export function StatusPill({ s }: { s: ListingStatus }) {
  const c = { draft: 'bg-ink/10 text-ink/70', pending: 'bg-signal/30 text-ink', approved: 'bg-boreal-soft text-boreal', rejected: 'bg-destructive/15 text-destructive', sold: 'bg-ink text-frost' }[s];
  return <span data-testid={`status-${s}`} className={`inline-flex items-center gap-1 text-[10px] uppercase tracking-wider px-2 py-0.5 rounded ${c}`}>{s === 'pending' && <Clock size={10} />}{STATUS_LABEL[s]}</span>;
}

export function DeliveryBreakdown({ l, compact = false }: { l: Pick<DemoListing, 'price' | 'delivery' | 'deliveryCost' | 'areas' | 'transport'>; compact?: boolean }) {
  const b = breakdown(l);
  return (
    <div data-testid="panel-delivery-breakdown" className={`border rounded-xl bg-white/60 ${b.known ? 'border-boreal/30' : 'border-signal/50'} ${compact ? 'p-3' : 'p-4'}`}>
      <div className="font-mono text-[10px] uppercase tracking-widest text-boreal flex items-center gap-1.5"><Truck size={12} />Price & delivery breakdown</div>
      <div className="mt-2 space-y-1 text-sm">{b.lines.map(([a, v]) => <div key={a} className="flex justify-between"><span className="text-ink/60">{a}</span><span className="font-mono">{v}</span></div>)}</div>
      <div className="flex justify-between items-baseline mt-2 pt-2 border-t border-ink/10"><span className="text-[12px] font-semibold">{b.label}</span><span data-testid="text-known-total" className="font-display font-black text-2xl text-boreal">{b.total === null ? 'Ask seller' : cad(b.total)}</span></div>
      {!compact && <div className="mt-2 text-[12px] text-ink/60 space-y-0.5"><div>Covered areas: {l.areas || 'Not stated'}</div><div>Transport responsibility: <strong>{l.transport === 'seller' ? 'Seller ships or delivers' : l.transport === 'buyer' ? 'Buyer collects or arranges transport' : 'Not stated'}</strong></div>{!b.known && <div className="text-ink/70">Transport is unquoted, so no fixed delivered total is shown. Agree any cost in writing before paying.</div>}<div>Taxes, if any, are not included.</div></div>}
    </div>
  );
}

const f = 'w-full h-11 px-3 rounded-lg border border-ink/15 bg-white/60 outline-none focus:border-boreal transition-colors';

export function SellForm({ draft, setDraft, editingId, go, app }: { draft: Draft; setDraft: (d: Draft) => void; editingId: string | null; go: Go; app: boolean }) {
  const [step, setStep] = useState(0);
  const [touched, setTouched] = useState(false);
  const list = useDemoListings();
  const editing = list.find((x) => x.id === editingId);
  const errs = validateListing(draftToListing(draft), true);
  const priceErr = !PRICE_RE.test(draft.price) || Number(draft.price) <= 0;
  const postalErr = !POSTAL_RE.test(draft.postal);
  const steps = ['Photos', 'Details', 'Location', 'Delivery'];
  const set = (p: Partial<Draft>) => setDraft({ ...draft, ...p });
  const err = (show: boolean, t: string) => touched && show ? <p className="text-[12px] text-destructive flex items-center gap-1"><AlertTriangle size={12} />{t}</p> : null;
  return (
    <div className={`${app ? 'px-4 py-5' : 'px-6 lg:px-10 py-10'} max-w-3xl`}>
      <DemoTag>Local demo · stored in this browser only</DemoTag>
      <h1 className="font-display font-black uppercase text-5xl mt-2">{editing ? 'Edit listing' : 'Create a listing'}</h1>
      {editing?.status === 'approved' && <div className="mt-3 text-sm rounded-lg bg-signal/20 border border-signal/40 p-3">Editing an approved listing returns it to <strong>Pending review</strong> and removes it from the public feed until an admin approves again.</div>}
      {editing?.status === 'rejected' && editing.reason && <div className="mt-3 text-sm rounded-lg bg-destructive/10 border border-destructive/30 p-3"><strong>Admin reason:</strong> {editing.reason}</div>}
      <div className="flex gap-2 mt-4">{steps.map((s, i) => <button key={s} onClick={() => setStep(i)} className="flex-1 text-left"><div className={`h-1 rounded-full transition-colors duration-500 ${i <= step ? 'bg-boreal' : 'bg-ink/10'}`} /><div className={`text-[11px] mt-1.5 ${i === step ? 'font-semibold' : 'text-ink/50'}`}>{s}</div></button>)}</div>
      <div key={step} className="mt-6 grid gap-3 rise">
        {step === 0 && <><div className="grid grid-cols-3 gap-2">{Array.from({ length: 6 }).map((_, i) => i < draft.photos ? <div key={i} className="relative aspect-square rounded-lg overflow-hidden"><img src={img(['market-rural.jpg', 'billet-part.jpg', 'hero-truck.jpg', 'build-detail.jpg', 'merch.jpg', 'hoodie.jpg'][i])} alt="" className="w-full h-full object-cover" />{i === 0 && <span className="absolute bottom-1 left-1 text-[10px] bg-ink text-frost px-1.5 rounded">Cover</span>}</div> : <button key={i} data-testid={`button-add-photo-${i}`} onClick={() => set({ photos: Math.min(6, draft.photos + 1) })} className="aspect-square rounded-lg border-2 border-dashed border-ink/20 grid place-items-center text-ink/40 hover:border-boreal hover:text-boreal transition-colors"><Camera /></button>)}</div><p className="text-[12px] text-ink/55">Photo upload demonstration. Tap a slot to simulate adding a photo.</p></>}
        {step === 1 && <>
          <select aria-label="Listing category" className={f} value={draft.cat} onChange={(e) => set({ cat: e.target.value })}>{MARKET_CATS.map((c) => <option key={c}>{c}</option>)}</select>
          <input aria-label="Listing title" className={f} value={draft.title} onChange={(e) => set({ title: e.target.value })} placeholder="Title" data-testid="input-listing-title" />
          <div className="flex items-center gap-2"><span className="font-mono text-ink/50">CA$</span><input aria-label="Fixed item price in CAD" inputMode="decimal" className={`${f} font-mono ${touched && priceErr ? 'border-destructive' : ''}`} value={draft.price} onChange={(e) => set({ price: e.target.value.replace(/[^\d.]/g, '') })} placeholder="Fixed price" data-testid="input-listing-price" /></div>
          {err(priceErr, 'Enter a fixed price above $0, up to two decimals')}
          <textarea aria-label="Item description" rows={4} className={`${f} h-auto py-2`} value={draft.desc} onChange={(e) => set({ desc: e.target.value })} />
          <p className="text-[12px] text-ink/50">Fixed price only. No offers-as-entries, raffles, paid draws or sellout conditions.</p>
        </>}
        {step === 2 && <>
          <div className="grid grid-cols-2 gap-3"><input className={f} value={draft.city} onChange={(e) => set({ city: e.target.value })} placeholder="City" data-testid="input-listing-city" /><select data-testid="select-listing-prov" className={f} value={draft.prov} onChange={(e) => set({ prov: e.target.value })}><option value="">Province / territory</option>{PROVINCES.map((p) => <option key={p.code} value={p.code}>{p.name}</option>)}</select></div>
          <input data-testid="input-listing-postal" className={`${f} font-mono uppercase ${touched && postalErr ? 'border-destructive' : ''}`} value={draft.postal} onChange={(e) => set({ postal: e.target.value.toUpperCase() })} placeholder="A1A 1A1" />
          {err(postalErr, 'Use a Canadian postal code like P7B 5E1')}
          <p className="text-[12px] text-ink/50">Only the city and first three postal characters are shown publicly. Use a sample code, not your real one.</p>
        </>}
        {step === 3 && <>
          <div className="grid sm:grid-cols-3 gap-2">{([['pickup', 'Local pickup', '$0 delivery'], ['fixed', 'Fixed delivery cost', 'You state the cost'], ['quote', 'Transport to arrange', 'Unquoted']] as const).map(([k, t, s]) => <button key={k} type="button" data-testid={`button-delivery-${k}`} onClick={() => set({ delivery: k, transport: k === 'pickup' ? 'buyer' : draft.transport })} className={`p-3 text-left rounded-lg border transition-colors ${draft.delivery === k ? 'border-boreal bg-boreal-soft' : 'border-ink/15 bg-white/50'}`}><div className="text-sm font-semibold">{t}</div><div className="text-[11px] text-ink/55">{s}</div></button>)}</div>
          {err(!draft.delivery, 'Choose a delivery option')}
          {draft.delivery === 'fixed' && <div className="flex items-center gap-2"><span className="font-mono text-ink/50">CA$</span><input data-testid="input-delivery-cost" inputMode="decimal" className={`${f} font-mono`} value={draft.deliveryCost} onChange={(e) => set({ deliveryCost: e.target.value.replace(/[^\d.]/g, '') })} placeholder="Delivery cost" /></div>}
          {draft.delivery === 'fixed' && err(!PRICE_RE.test(draft.deliveryCost), 'State the delivery cost')}
          {draft.delivery && draft.delivery !== 'pickup' && <><input data-testid="input-delivery-areas" className={f} value={draft.areas} onChange={(e) => set({ areas: e.target.value })} placeholder="Covered areas, e.g. Ontario and Manitoba" />
            <div className="grid grid-cols-2 gap-2">{([['seller', 'Seller ships / delivers'], ['buyer', 'Buyer arranges transport']] as const).map(([k, t]) => <button key={k} type="button" data-testid={`button-transport-${k}`} onClick={() => set({ transport: k })} className={`h-11 rounded-lg border text-sm transition-colors ${draft.transport === k ? 'border-boreal bg-boreal-soft' : 'border-ink/15'}`}>{t}</button>)}</div></>}
          {draft.delivery && <DeliveryBreakdown l={draftToListing(draft)} compact />}
        </>}
        {touched && errs.length > 0 && <ul data-testid="list-form-errors" className="text-[12px] text-destructive bg-destructive/5 border border-destructive/20 rounded-lg p-3 space-y-0.5">{errs.map((e) => <li key={e}>{e}</li>)}</ul>}
        <div className="flex gap-2 mt-2">{step > 0 && <button onClick={() => setStep(step - 1)} className={`${btn} border border-ink/20`}>Back</button>}{step < 3 ? <button data-testid="button-sell-next" onClick={() => setStep(step + 1)} className={`${btn} bg-boreal text-frost flex-1`}>Continue</button> : <button data-testid="button-preview-listing" onClick={() => { setTouched(true); if (!errs.length) go('preview'); }} className={`${btn} bg-copper text-paper flex-1`}><Eye size={16} />Preview listing</button>}</div>
      </div>
    </div>
  );
}

export function PreviewSubmit({ draft, editingId, go, flash, onDone }: { draft: Draft; editingId: string | null; go: Go; flash: (t: string) => void; onDone: () => void }) {
  const l = draftToListing(draft);
  const errs = validateListing(l, true);
  const persist = (status: 'draft' | 'pending') => {
    const id = editingId ?? 'm' + Date.now().toString(36);
    if (status === 'pending' && errs.length) { flash(`Cannot submit: ${errs[0]}`); return; }
    const rec: DemoListing = { id, title: draft.title, price: l.price, cat: draft.cat, city: draft.city, prov: draft.prov, postal: draft.postal.toUpperCase(), desc: draft.desc, img: 'market-rural.jpg', delivery: l.delivery, deliveryCost: l.deliveryCost, areas: l.areas, transport: l.transport, status, history: [], owner: 'me', seller: 'You (demo seller)', posted: 'Just now', cond: 'Used — good', photos: draft.photos };
    updateListings((all) => {
      const prev = all.find((x) => x.id === id);
      const note = status === 'draft' ? 'Saved as draft' : prev?.status === 'approved' ? 'Edited after approval, returned to review' : prev?.status === 'rejected' ? 'Revised and resubmitted' : 'Submitted for admin review';
      const next = { ...rec, reason: undefined, history: [...(prev?.history ?? []), { at: now(), note }] };
      return prev ? all.map((x) => (x.id === id ? next : x)) : [next, ...all];
    });
    flash(status === 'draft' ? 'Draft saved locally' : 'Submitted. Pending admin review (local demo)');
    onDone(); go('manage');
  };
  return (
    <div className="px-4 md:px-10 py-6 max-w-3xl" data-testid="screen-preview-submit">
      <div className="rounded-lg bg-signal/20 border border-signal/40 px-3 py-2 text-sm flex items-center gap-2"><Eye size={15} />Preview. Buyers will only see this after an administrator approves it.</div>
      <img src={img('market-rural.jpg')} alt="" className="w-full aspect-[16/9] object-cover rounded-xl mt-4" />
      <h1 className="font-display font-black uppercase text-4xl mt-4">{draft.title || 'Untitled'}</h1>
      <div className="font-display font-black text-3xl text-boreal">{l.price === null ? 'Price missing' : cad(l.price)}</div>
      <div className="text-sm text-ink/60 flex items-center gap-1 mt-1"><MapPin size={14} />{draft.city}, {draft.prov} {draft.postal.slice(0, 3)}</div>
      <p className="mt-3 text-ink/75">{draft.desc}</p>
      <div className="mt-4"><DeliveryBreakdown l={l} /></div>
      {errs.length > 0 && <ul className="mt-4 text-[12px] text-destructive bg-destructive/5 border border-destructive/20 rounded-lg p-3">{errs.map((e) => <li key={e}>{e}</li>)}</ul>}
      <div className="flex flex-wrap gap-2 mt-6"><button onClick={() => go('sell')} className={`${btn} border border-ink/20`}><Pencil size={15} />Edit</button><button data-testid="button-save-draft" onClick={() => persist('draft')} className={`${btn} border border-ink/20`}>Save draft</button><button data-testid="button-submit-review" disabled={errs.length > 0} onClick={() => persist('pending')} className={`${btn} bg-copper text-paper flex-1 disabled:opacity-40`}><Send size={15} />Submit for admin review</button></div>
      <p className="text-[12px] text-ink/50 mt-3">Pending listings cannot be messaged, bought or marked sold. Everything stays in this browser.</p>
    </div>
  );
}

export function ManageListings({ go, flash, edit }: { go: Go; flash: (t: string) => void; edit: (l: DemoListing | null) => void }) {
  const list = useDemoListings().filter((x) => x.owner === 'me');
  const [confirm, setConfirm] = useState<string | null>(null);
  const set = (id: string, patch: Partial<DemoListing>, note: string) => updateListings((all) => all.map((x) => (x.id === id ? { ...x, ...patch, history: [...x.history, { at: now(), note }] } : x)));
  return (
    <div className="px-4 md:px-10 py-6 max-w-3xl" data-testid="screen-manage">
      <div className="flex items-center justify-between gap-3"><div><DemoTag>Local demo listings</DemoTag><h1 className="font-display font-black uppercase text-4xl mt-1">My listings</h1></div><button data-testid="button-new-listing" onClick={() => { edit(null); go('sell'); }} className={`${btn} bg-copper text-paper h-9`}>New</button></div>
      <div className="mt-4 grid grid-cols-4 text-center text-[11px] border border-ink/10 rounded-xl overflow-hidden bg-white/40">{(['draft', 'pending', 'approved', 'rejected'] as const).map((s) => <div key={s} className="py-2 border-r last:border-r-0 border-ink/10"><div className="font-display font-black text-2xl">{list.filter((x) => x.status === s).length}</div>{STATUS_LABEL[s].split(' ·')[0]}</div>)}</div>
      <div className="mt-5 grid gap-3">
        {list.length === 0 && <div className="border border-dashed border-ink/20 rounded-xl p-10 text-center text-ink/60">No listings yet. Start one and submit it for review.</div>}
        {list.map((m) => (
          <div key={m.id} data-testid={`row-mine-${m.id}`} className="border border-ink/10 rounded-xl p-3 bg-white/50 rise">
            <div className="flex items-center gap-3">
              <img src={img(m.img)} alt="" className="w-16 h-16 rounded-lg object-cover" />
              <div className="flex-1 min-w-0"><div className="font-medium truncate">{m.title}</div><div className="text-[12px] text-ink/55 font-mono">{m.price === null ? 'No price' : cad(m.price)} · {breakdown(m).known ? `Known total ${cad(breakdown(m).total ?? 0)}` : 'Transport unquoted'}</div><div className="mt-1"><StatusPill s={m.status} /></div></div>
            </div>
            {m.status === 'rejected' && m.reason && <div className="mt-2 text-[12px] bg-destructive/10 rounded-lg p-2"><strong>Reason:</strong> {m.reason}</div>}
            {m.status === 'pending' && <div className="mt-2 text-[12px] text-ink/60 flex items-center gap-1"><Clock size={12} />Waiting for admin review. Not visible publicly; contact and purchase disabled.</div>}
            <div className="flex flex-wrap gap-1.5 mt-3 text-[12px]">
              {m.status === 'approved' && <button data-testid={`button-view-${m.id}`} onClick={() => go('listing', m.id)} className="px-2.5 h-8 rounded-md border border-ink/15 flex items-center gap-1"><Eye size={13} />View public</button>}
              {m.status !== 'sold' && <button data-testid={`button-edit-${m.id}`} onClick={() => { edit(m); go('sell'); }} className="px-2.5 h-8 rounded-md border border-ink/15 flex items-center gap-1"><Pencil size={13} />{m.status === 'rejected' ? 'Revise' : 'Edit'}</button>}
              {(m.status === 'draft' || m.status === 'rejected') && <button data-testid={`button-resubmit-${m.id}`} onClick={() => { const e = validateListing(m); if (e.length) { flash('Fix: ' + e[0]); edit(m); go('sell'); return; } set(m.id, { status: 'pending', reason: undefined }, m.status === 'rejected' ? 'Resubmitted' : 'Submitted for admin review'); flash('Submitted. Pending admin review'); }} className="px-2.5 h-8 rounded-md bg-boreal text-frost flex items-center gap-1"><Send size={13} />Submit for review</button>}
              <button data-testid={`button-sold-${m.id}`} disabled={m.status !== 'approved'} title={m.status !== 'approved' ? 'Only approved listings can be marked sold' : ''} onClick={() => { set(m.id, { status: 'sold' }, 'Marked sold by seller'); flash('Marked as sold (local)'); }} className="px-2.5 h-8 rounded-md border border-ink/15 flex items-center gap-1 disabled:opacity-35"><Check size={13} />Mark sold</button>
              {confirm === m.id ? <><button onClick={() => { updateListings((a) => a.filter((y) => y.id !== m.id)); setConfirm(null); flash('Listing deleted locally'); }} className="px-2.5 h-8 rounded-md bg-destructive text-paper">Confirm delete</button><button onClick={() => setConfirm(null)} className="px-2.5 h-8 rounded-md border border-ink/15">Cancel</button></> : <button aria-label="Delete" data-testid={`button-delete-${m.id}`} onClick={() => setConfirm(m.id)} className="px-2.5 h-8 rounded-md border border-ink/15 hover:text-destructive"><Trash2 size={13} /></button>}
            </div>
          </div>
        ))}
      </div>
      <button data-testid="button-reset-demo" onClick={() => { resetDemoMarket(); flash('Local demo data reset'); }} className="mt-6 text-[12px] text-ink/50 flex items-center gap-1 hover:text-boreal"><RotateCcw size={12} />Reset local demo data</button>
    </div>
  );
}

/* ---------------- Admin moderation queue (shares the same local source) ---------------- */
const REASONS = ['Delivery cost or covered areas unclear', 'Price missing or not fixed', 'Prohibited item or paid-draw wording', 'Photos do not match description', 'Other (see note)'];

export function ModerationQueue({ accent }: { accent: string }) {
  const all = useDemoListings();
  const [tab, setTab] = useState<ListingStatus | 'all'>('pending');
  const [rej, setRej] = useState<string | null>(null);
  const [reason, setReason] = useState(REASONS[0]);
  const [note, setNote] = useState('');
  const [msg, setMsg] = useState('');
  const rows = all.filter((x) => tab === 'all' || x.status === tab);
  const act = (id: string, patch: Partial<DemoListing>, n: string, m: string) => { updateListings((a) => a.map((x) => (x.id === id ? { ...x, ...patch, history: [...x.history, { at: now(), note: n }] } : x))); setMsg(m); setTimeout(() => setMsg(''), 2400); };
  return (
    <section className="bg-paper border border-ink/10 rounded-md" data-testid="panel-moderation">
      <div className="flex flex-wrap items-center gap-2 px-4 py-3 border-b border-ink/10">
        <div className="text-[12px] uppercase tracking-wider font-semibold mr-auto">Pre-publication review · local demo source</div>
        {(['pending', 'approved', 'rejected', 'draft', 'sold', 'all'] as const).map((t) => <button key={t} data-testid={`tab-mod-${t}`} onClick={() => setTab(t)} className={`px-2.5 h-7 rounded text-[11px] uppercase tracking-wider transition-colors ${tab === t ? 'text-paper' : 'bg-ink/5'}`} style={tab === t ? { background: accent } : undefined}>{t} · {t === 'all' ? all.length : all.filter((x) => x.status === t).length}</button>)}
      </div>
      {msg && <div data-testid="text-mod-confirm" className="mx-4 mt-3 text-sm bg-boreal-soft text-boreal rounded px-3 py-2 flex items-center gap-2 rise"><Check size={14} />{msg}</div>}
      <div className="p-4 grid gap-3">
        {rows.length === 0 && <div className="border border-dashed border-ink/20 rounded-md p-8 text-center text-sm text-ink/55">Queue clear. Submit a listing from <span className="font-mono">/preview/market/sell</span> to see it here.</div>}
        {rows.map((l) => { const blockers = validateListing(l); return (
          <div key={l.id} data-testid={`row-mod-${l.id}`} className="border border-ink/10 rounded-md p-3 grid md:grid-cols-[1fr_260px] gap-4 rise">
            <div className="flex gap-3 min-w-0"><img src={img(l.img)} alt="" className="w-20 h-20 rounded object-cover shrink-0" /><div className="min-w-0"><div className="flex flex-wrap gap-2 items-center"><span className="font-medium">{l.title}</span><StatusPill s={l.status} /></div><div className="text-[12px] text-ink/55">{l.seller} · {l.city}, {l.prov} {l.postal.slice(0, 3)} · {l.cat}</div><div className="text-[12px] mt-1 font-mono">{l.price === null ? 'Price missing' : cad(l.price)} · {l.delivery ?? 'no delivery option'}{l.delivery === 'fixed' && l.deliveryCost !== null ? ` ${cad(l.deliveryCost)}` : ''} · {l.transport ? `${l.transport} transports` : 'transport not stated'}</div>
              {blockers.length > 0 && <div className="mt-1.5 text-[11px] text-destructive flex items-start gap-1"><Ban size={12} className="mt-0.5 shrink-0" />Cannot approve: {blockers.join('; ')}</div>}
              {l.reason && <div className="mt-1.5 text-[11px] text-ink/70">Reason on file: {l.reason}</div>}
              <div className="mt-1.5 text-[10.5px] text-ink/45">{l.history.slice(-2).map((h) => `${h.at}: ${h.note}`).join(' · ')}</div></div></div>
            <div className="flex flex-col gap-2">
              <DeliveryBreakdown l={l} compact />
              {(l.status === 'pending' || l.status === 'rejected') && rej !== l.id && <div className="flex gap-2"><button data-testid={`button-approve-${l.id}`} disabled={blockers.length > 0} onClick={() => act(l.id, { status: 'approved', reason: undefined, posted: 'Just now' }, 'Approved by admin (demo)', `Approved "${l.title}". Now visible in the public feed.`)} className="flex-1 h-8 rounded text-[12px] bg-boreal text-paper flex items-center justify-center gap-1 disabled:opacity-35"><ShieldCheck size={13} />Approve</button>{l.status === 'pending' && <button data-testid={`button-reject-${l.id}`} onClick={() => { setRej(l.id); setNote(''); }} className="flex-1 h-8 rounded text-[12px] border border-destructive/40 text-destructive flex items-center justify-center gap-1"><X size={13} />Reject</button>}</div>}
              {l.status === 'approved' && <button data-testid={`button-unpublish-${l.id}`} onClick={() => act(l.id, { status: 'pending' }, 'Returned to review by admin', `"${l.title}" returned to review and hidden.`)} className="h-8 rounded text-[12px] border border-ink/20">Return to review</button>}
              {rej === l.id && <div className="grid gap-1.5 rise"><select data-testid="select-reject-reason" value={reason} onChange={(e) => setReason(e.target.value)} className="h-8 text-[12px] border border-ink/15 rounded px-1 bg-paper">{REASONS.map((r) => <option key={r}>{r}</option>)}</select><input data-testid="input-reject-note" value={note} onChange={(e) => setNote(e.target.value)} placeholder="Note to seller (optional)" className="h-8 text-[12px] border border-ink/15 rounded px-2 bg-paper" /><div className="flex gap-2"><button data-testid="button-confirm-reject" onClick={() => { act(l.id, { status: 'rejected', reason: note ? `${reason}: ${note}` : reason }, 'Rejected by admin (demo)', `Rejected "${l.title}". Seller sees the reason.`); setRej(null); }} className="flex-1 h-8 rounded text-[12px] bg-destructive text-paper">Confirm reject</button><button onClick={() => setRej(null)} className="h-8 px-2 rounded text-[12px] border border-ink/15">Cancel</button></div></div>}
            </div>
          </div>); })}
      </div>
      <div className="px-4 pb-4 flex justify-between text-[11px] text-ink/45"><span>Changes sync to the seller and public prototypes through this browser's local storage.</span><button data-testid="button-admin-reset" onClick={() => { resetDemoMarket(); setMsg('Local demo data reset'); }} className="flex items-center gap-1 hover:text-ink"><RotateCcw size={11} />Reset demo</button></div>
    </section>
  );
}
