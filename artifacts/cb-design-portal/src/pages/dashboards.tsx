import { useState } from 'react';
import { PortalShell, PageHead, OpenLink } from '@/components/portal';
import { AdminApp } from '@/proto/admin';

export default function Dashboards() {
  const [b, setB] = useState<'store' | 'market'>('store');
  return (
    <PortalShell>
      <PageHead k="Administration dashboard concepts" title={<>Run the <span className="text-copper">shop.</span><br />Run the market.</>} lede="Two operating consoles sharing one design language. Every figure is illustrative demonstration data. Try advancing order status, approving moderation items, verifying sellers and toggling settings.">
        <div className="flex flex-wrap gap-4 mt-6"><OpenLink href="/preview/store-admin/overview">Store admin full screen</OpenLink><OpenLink href="/preview/market-admin/overview">Marketplace admin full screen</OpenLink></div>
      </PageHead>
      <section className="px-5 lg:px-10 py-10">
        <div className="flex gap-2 mb-4">{(['store', 'market'] as const).map((x) => <button key={x} data-testid={`dash-tab-${x}`} onClick={() => setB(x)} className={`px-4 h-10 rounded-sm font-display font-black uppercase text-lg transition-colors ${b === x ? (x === 'store' ? 'bg-copper text-paper' : 'bg-boreal text-paper') : 'border border-ink/20'}`}>{x === 'store' ? 'Store admin · 14 modules' : 'Marketplace admin · 15 modules'}</button>)}</div>
        <div key={b} className="rise border border-ink/15 rounded-sm overflow-hidden h-[820px] [&>div]:min-h-0 [&>div]:h-full"><AdminApp business={b} /></div>
      </section>
    </PortalShell>
  );
}
