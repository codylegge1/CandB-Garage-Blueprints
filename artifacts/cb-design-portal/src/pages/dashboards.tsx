import { useState } from 'react';
import { PortalShell, PageHead, OpenLink } from '@/components/portal';
import { AdminApp } from '@/proto/admin';
import { ProductRoleMatrix } from '@/components/model-scope';

export default function Dashboards() {
  const [b, setB] = useState<'store' | 'market'>('store');
  return (
    <PortalShell>
      <PageHead k="Role architecture & administration concepts" title={<>One company seller.<br /><span className="text-copper">Separate</span> marketplace roles.</>} lede="Automotive customers buy from C&B itself; only the marketplace has independent seller accounts. Both consoles use illustrative local data, not a working backend or production access control.">
        <div className="flex flex-wrap gap-4 mt-6"><OpenLink href="/preview/store-admin/overview">Store admin full screen</OpenLink><OpenLink href="/preview/market-admin/overview">Marketplace admin full screen</OpenLink></div>
      </PageHead>
      <section className="px-5 lg:px-10 py-10">
        <div className="flex gap-2 mb-4">{(['store', 'market'] as const).map((x) => <button key={x} data-testid={`dash-tab-${x}`} onClick={() => setB(x)} className={`px-4 h-10 rounded-sm font-display font-black uppercase text-lg transition-colors ${b === x ? (x === 'store' ? 'bg-copper text-paper' : 'bg-boreal text-paper') : 'border border-ink/20'}`}>{x === 'store' ? 'Store admin · 14 modules' : 'Marketplace admin · 15 modules'}</button>)}</div>
        <div className="mb-6"><ProductRoleMatrix product={b} /></div>
        <div key={b} className="rise border border-ink/15 rounded-sm overflow-hidden h-[820px] [&>div]:min-h-0 [&>div]:h-full"><AdminApp business={b} /></div>
      </section>
    </PortalShell>
  );
}
