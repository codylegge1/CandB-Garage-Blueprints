/**
 * Shared LOCAL-ONLY demo state for the C&B prototypes.
 * Everything lives in this browser's localStorage. Nothing is sent to a server.
 * Storage events keep iframes (seller app, public feed, admin queue) in sync.
 */
import { useEffect, useState } from 'react';
import { LISTINGS, PROVINCES } from '@/data/content';

export type DeliveryMode = 'pickup' | 'fixed' | 'quote';
export type Transport = 'buyer' | 'seller';
export type ListingStatus = 'draft' | 'pending' | 'approved' | 'rejected' | 'sold';

export type DemoListing = {
  id: string; title: string; price: number | null; cat: string; city: string; prov: string; postal: string; desc: string; img: string;
  delivery: DeliveryMode | null; deliveryCost: number | null; areas: string; transport: Transport | null;
  status: ListingStatus; reason?: string; history: { at: string; note: string }[];
  owner: 'me' | 'community'; seller: string; posted: string; cond: string; km?: number; year?: number; vin?: string; photos: number;
};

const KEY = 'cb-demo-market-v1';
const EVT = 'cb-demo-market-change';
const stamp = () => new Date().toLocaleString('en-CA', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });

function seed(): DemoListing[] {
  const community: DemoListing[] = LISTINGS.map((l) => {
    const ship = l.pickup.includes('hipping');
    return {
      id: l.id, title: l.title, price: l.price, cat: l.cat, city: l.city, prov: l.prov, postal: ({ AB: 'T4N', BC: 'V2L', QC: 'H7N', NB: 'E1C', YT: 'Y1A', NS: 'B3H', SK: 'S7K', ON: 'P3A' } as Record<string, string>)[l.prov] ?? 'A1A',
      desc: l.desc, img: l.img, km: l.km, year: l.year, vin: l.vin, seller: l.seller, posted: l.posted, cond: l.cond, photos: 4, owner: 'community',
      delivery: l.id === 'l2' ? 'quote' : ship ? 'fixed' : 'pickup',
      deliveryCost: ship ? (l.id === 'l3' ? 38.75 : l.id === 'l4' ? 24.5 : 21.35) : l.id === 'l2' ? null : 0,
      areas: ship ? 'Canada Post tracked, all provinces (territories quoted separately)' : l.id === 'l2' ? 'Buyer arranges trailer transport from Prince George' : `Pickup in ${l.city}, ${l.prov}`,
      transport: l.id === 'l2' ? 'buyer' : ship ? 'seller' : 'buyer',
      status: 'approved', history: [{ at: 'Seed', note: 'Demo example treated as admin-approved' }],
    };
  });
  const mine: DemoListing[] = [
    { id: 'm1', title: 'Roof rack crossbars, fits 2019+ Silverado', price: 220, cat: 'Auto Parts', city: 'Thunder Bay', prov: 'ON', postal: 'P7B', desc: 'Pair of aluminum crossbars with locks and two keys.', img: 'billet-part.jpg', delivery: 'fixed', deliveryCost: 31.4, areas: 'Ontario and Manitoba, tracked parcel', transport: 'seller', status: 'approved', history: [{ at: 'Seed', note: 'Approved demo example' }], owner: 'me', seller: 'You (demo seller)', posted: '3 d ago', cond: 'Used — good', photos: 3 },
    { id: 'm2', title: 'Shop compressor 60 gal', price: 640, cat: 'Tools & Equipment', city: 'Thunder Bay', prov: 'ON', postal: 'P7B', desc: 'Single-phase, recently serviced.', img: 'merch.jpg', delivery: 'pickup', deliveryCost: 0, areas: 'Pickup in Thunder Bay, ON', transport: 'buyer', status: 'sold', history: [{ at: 'Seed', note: 'Approved, later marked sold by seller (demo)' }], owner: 'me', seller: 'You (demo seller)', posted: '2 w ago', cond: 'Used — good', photos: 2 },
    { id: 'm3', title: 'Winch bumper, needs refinish', price: 485, cat: 'Auto Parts', city: 'Thunder Bay', prov: 'ON', postal: 'P7B', desc: 'Steel bumper with mount plate. Surface rust.', img: 'build-detail.jpg', delivery: 'quote', deliveryCost: null, areas: 'Freight within Ontario, quoted after contact', transport: 'buyer', status: 'rejected', reason: 'Sample reason: describe who pays freight and the expected quote range before resubmitting.', history: [{ at: 'Seed', note: 'Rejected with reason (sample)' }], owner: 'me', seller: 'You (demo seller)', posted: '—', cond: 'Used — fair', photos: 2 },
    { id: 'm4', title: 'Winter wheels 275/65R18 — review sample', price: 780, cat: 'Auto Parts', city: 'Thunder Bay', prov: 'ON', postal: 'P7B 5E1', desc: 'Illustrative review submission: two seasons of use. Sample photos only.', img: 'billet-part.jpg', delivery: 'fixed', deliveryCost: 45, areas: 'Ontario and Manitoba', transport: 'seller', status: 'pending', history: [{ at: 'Seed', note: 'Sample submission awaiting administrator review' }], owner: 'me', seller: 'You (demo seller)', posted: 'Demo', cond: 'Used — good', photos: 2 },
    { id: 'm5', title: 'Workshop storage cabinet — incomplete sample', price: null, cat: 'Tools & Equipment', city: 'Thunder Bay', prov: 'ON', postal: 'P7B 5E1', desc: 'Deliberately incomplete example so reviewers can inspect validation blockers.', img: 'cb-tool-cabinet-v3.jpg', delivery: 'fixed', deliveryCost: null, areas: '', transport: null, status: 'pending', history: [{ at: 'Seed', note: 'Incomplete demo example; approval must remain blocked' }], owner: 'me', seller: 'You (demo seller)', posted: 'Demo', cond: 'Used — fair', photos: 1 },
  ];
  return [...mine, ...community];
}

export function loadListings(): DemoListing[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const parsed: unknown = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.every(l => l && typeof l.id === 'string' && typeof l.title === 'string' && Array.isArray(l.history) && ['draft','pending','approved','rejected','sold'].includes(l.status))) return parsed as DemoListing[];
      console.warn('C&B local demo records were invalid. Showing labelled sample records instead.');
    }
  } catch { /* No stored records are required for this local-only demonstration. */ }
  return seed();
}
function save(list: DemoListing[]) {
  try { localStorage.setItem(KEY, JSON.stringify(list)); } catch { /* ignore */ }
  window.dispatchEvent(new Event(EVT));
}
export function updateListings(fn: (l: DemoListing[]) => DemoListing[]) { save(fn(loadListings())); }
export function resetDemoMarket() { try { localStorage.removeItem(KEY); } catch { /* ignore */ } window.dispatchEvent(new Event(EVT)); }

export function useDemoListings() {
  const [list, setList] = useState<DemoListing[]>(loadListings);
  useEffect(() => {
    const sync = () => setList(loadListings());
    const onStorage = (e: StorageEvent) => { if (e.key === KEY || e.key === null) sync(); };
    window.addEventListener('storage', onStorage);
    window.addEventListener(EVT, sync);
    return () => { window.removeEventListener('storage', onStorage); window.removeEventListener(EVT, sync); };
  }, []);
  return list;
}

export const POSTAL_RE = /^[ABCEGHJ-NPRSTVXY]\d[ABCEGHJ-NPRSTV-Z] ?\d[ABCEGHJ-NPRSTV-Z]\d$/i;
export const PRICE_RE = /^\d{1,7}(\.\d{1,2})?$/;

/** Returns human-readable blockers. Empty array = ready for review / approval. */
export function validateListing(l: Pick<DemoListing, 'title' | 'price' | 'prov' | 'postal' | 'delivery' | 'deliveryCost' | 'areas' | 'transport' | 'city'>, fullPostal = false): string[] {
  const e: string[] = [];
  if (!l.title || l.title.trim().length < 6) e.push('Title needs at least 6 characters');
  if (l.price === null || !Number.isFinite(l.price) || !PRICE_RE.test(String(l.price)) || !(l.price > 0)) e.push('Seller-stated value above $0 is required');
  if (!PROVINCES.some((p) => p.code === l.prov)) e.push('Province or territory is required');
  if (!l.city?.trim()) e.push('City is required');
  if (fullPostal ? !POSTAL_RE.test(l.postal) : !(/^[ABCEGHJ-NPRSTVXY]\d[ABCEGHJ-NPRSTV-Z]$/i.test(l.postal) || POSTAL_RE.test(l.postal))) e.push('Valid Canadian postal code (A1A 1A1) is required');
  if (!l.delivery || !['pickup', 'fixed', 'quote'].includes(l.delivery)) e.push('Choose a delivery option');
  if (l.delivery === 'fixed' && (l.deliveryCost === null || !Number.isFinite(l.deliveryCost) || !PRICE_RE.test(String(l.deliveryCost)) || l.deliveryCost < 0)) e.push('Stated delivery cost with at most two decimals is required for fixed delivery');
  if ((l.delivery === 'fixed' || l.delivery === 'quote') && !l.areas.trim()) e.push('Describe covered delivery areas');
  if (!l.transport || !['buyer', 'seller'].includes(l.transport)) e.push('State who is responsible for transport');
  return e;
}

export type Breakdown = { known: boolean; lines: [string, string][]; total: number | null; label: string };
export function breakdown(l: Pick<DemoListing, 'price' | 'delivery' | 'deliveryCost'>): Breakdown {
  if (l.price === null || !Number.isFinite(l.price) || l.price <= 0) return { known: false, lines: [['Stated value', 'Not stated'], ['Delivery', 'Not confirmed']], total: null, label: 'No fixed total yet' };
  const price = l.price;
  if (l.delivery === 'pickup') return { known: true, lines: [['Stated value', fmt(price)], ['Local pickup', fmt(0)]], total: price, label: 'Known total before tax' };
  if (l.delivery === 'fixed' && l.deliveryCost !== null && Number.isFinite(l.deliveryCost) && l.deliveryCost >= 0) return { known: true, lines: [['Stated value', fmt(price)], ['Stated delivery', fmt(l.deliveryCost)]], total: Math.round((price + l.deliveryCost) * 100) / 100, label: 'Known total before tax' };
  return { known: false, lines: [['Stated value', fmt(price)], ['Transport', 'Not quoted']], total: null, label: 'Not a fixed delivered total' };
}
const fmt = (n: number) => n.toLocaleString('en-CA', { style: 'currency', currency: 'CAD' });

export const STATUS_LABEL: Record<ListingStatus, string> = { draft: 'Draft · not submitted', pending: 'Pending review', approved: 'Approved · public', rejected: 'Rejected · revise', sold: 'Closed · archived' };
export const now = stamp;

/* ---------- Free-entry acknowledgement (automotive, local only) ---------- */
const EKEY = 'cb-demo-free-entry-v1';
export type EntryAck = { ref: string; at: string; marketing: boolean };
export function loadAck(): EntryAck | null { try { const r = localStorage.getItem(EKEY); return r ? (JSON.parse(r) as EntryAck) : null; } catch { return null; } }
export function saveAck(a: EntryAck | null) { try { if (a) localStorage.setItem(EKEY, JSON.stringify(a)); else localStorage.removeItem(EKEY); } catch { /* ignore */ } }
