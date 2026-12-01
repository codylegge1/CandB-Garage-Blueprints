import { useParams, useSearch } from 'wouter';
import { StoreApp, type AppMode } from '@/proto/store';
import { MarketApp } from '@/proto/market';
import { AdminApp } from '@/proto/admin';
import { ModelScopeNotice } from '@/components/model-scope';

/** Full-screen prototype route: /preview/:business/:screen?device=ios|android */
export default function Preview() {
  const { business = 'store', screen = 'home' } = useParams();
  const search = new URLSearchParams(useSearch());
  const d = search.get('device');
  const mode: AppMode = d === 'ios' || d === 'android' ? d : 'web';
  const k = `${business}-${screen}-${mode}`;
  const content = business === 'store-admin' ? <AdminApp key={k} business="store" initial={screen} />
    : business === 'market-admin' ? <AdminApp key={k} business="market" initial={screen} />
    : business === 'market' ? <MarketApp key={k} initial={screen} mode={mode} listingId={search.get('id') ?? undefined} />
    : <StoreApp key={k} initial={screen} mode={mode} />;
  return <div className="h-[100dvh] flex flex-col"><ModelScopeNotice compact /><div className="min-h-0 flex-1 overflow-auto [&>div]:min-h-0 [&>div]:h-full">{content}</div></div>;
}
