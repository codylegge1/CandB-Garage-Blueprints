import { useParams, useSearch } from 'wouter';
import { StoreApp, type AppMode } from '@/proto/store';
import { MarketApp } from '@/proto/market';
import { AdminApp } from '@/proto/admin';

/** Full-screen prototype route: /preview/:business/:screen?device=ios|android */
export default function Preview() {
  const { business = 'store', screen = 'home' } = useParams();
  const search = new URLSearchParams(useSearch());
  const d = search.get('device');
  const mode: AppMode = d === 'ios' || d === 'android' ? d : 'web';
  const k = `${business}-${screen}-${mode}`;
  if (business === 'store-admin') return <AdminApp key={k} business="store" initial={screen} />;
  if (business === 'market-admin') return <AdminApp key={k} business="market" initial={screen} />;
  if (business === 'market') return <div className="h-[100dvh]"><MarketApp key={k} initial={screen} mode={mode} listingId={search.get('id') ?? undefined} /></div>;
  return <div className="h-[100dvh]"><StoreApp key={k} initial={screen} mode={mode} /></div>;
}
