import { PRODUCT_ROLES, SCOPE, INTENDED_MODEL, type Product } from '@/data/product-roles';
import { StatusBadge } from '@/components/brand';

/** Compact, professional scope line. Replaces the former oversized warning banner. */
export function ModelScopeNotice({ compact = false }: { compact?: boolean }) {
  return <aside data-testid="notice-model-scope" className={`flex flex-wrap items-center gap-x-3 gap-y-1 border-y border-ink/10 bg-paper/70 text-ink/70 ${compact ? 'px-3 py-1.5 text-[11px]' : 'px-5 lg:px-10 py-2.5 text-[12px]'}`}>
    <span className="font-mono uppercase tracking-[0.16em] text-[10px] text-ink">Design prototype</span>
    {!compact && <span>Proposed features and implementation status are listed in the</span>}
    <a href={`${import.meta.env.BASE_URL.replace(/\/$/, '')}/research#scope`} target={compact ? '_blank' : undefined} rel={compact ? 'noopener noreferrer' : undefined} className="underline underline-offset-2 decoration-copper hover:text-copper">scope notes</a>
    <span className="ml-auto hidden md:flex gap-1.5">{(['Proposed', 'Designed', 'Local demo', 'Out of scope'] as const).map((s) => <StatusBadge key={s} s={s} />)}</span>
  </aside>;
}

export function ScopeLedger({ product, id }: { product: Product; id?: string }) {
  const m = INTENDED_MODEL[product];
  return <section id={id} data-testid={`scope-ledger-${product}`} className="border border-ink/15 bg-paper rounded-sm overflow-hidden scroll-mt-24">
    <div className={`p-6 ${product === 'store' ? 'bg-char text-bone' : 'bg-boreal text-frost'}`}>
      <div className="font-mono text-[10px] uppercase tracking-[0.24em] opacity-70">{m.name}</div>
      <h3 className="font-display font-black uppercase text-2xl md:text-3xl mt-1 leading-none">Intended model</h3>
      <p className="text-sm mt-3 opacity-85 max-w-2xl">{m.summary}</p>
    </div>
    <div className="divide-y divide-ink/10">{SCOPE[product].map((r) => <div key={r.item} className="grid sm:grid-cols-[112px_1fr] gap-x-4 gap-y-1 px-6 py-3.5">
      <div><StatusBadge s={r.status} /></div>
      <div><div className="text-sm font-medium">{r.item}</div><div className="text-[12px] text-ink/60 mt-0.5">{r.note}</div></div>
    </div>)}</div>
    <p className="px-6 py-3 border-t border-ink/10 text-[11px] text-ink/55">Regulated features are documented, not built. Independent legal review is required before any regulated functionality is designed.</p>
  </section>;
}

export function ProductRoleMatrix({ product }: { product: Product }) {
  return <section data-testid={`role-matrix-${product}`} className="border border-ink/15 bg-paper rounded-sm overflow-hidden">
    <div className="p-5 border-b border-ink/15 flex items-start gap-4">
      <span className={`w-1.5 self-stretch rounded-full ${product === 'store' ? 'bg-copper' : 'bg-boreal'}`} />
      <div><h2 className="font-display font-black uppercase text-2xl">{product === 'store' ? 'Automotive: one company seller' : 'Marketplace: buyers, independent sellers, admins'}</h2>
      <p className="text-sm text-ink/65 mt-2">{product === 'store' ? 'C&B Garage Custom Builds owns the catalogue and customer relationship. Staff are internal operators; there are no independent sellers.' : 'Sellers own their submissions; platform administrators control publication. A buyer may also act as a seller, but ownership and approval permissions remain distinct.'}</p></div>
    </div>
    <div className="divide-y divide-ink/10">{PRODUCT_ROLES[product].map((row, i) => <article key={row.role} className="p-5 grid md:grid-cols-[200px_1fr] gap-3">
      <h3 className="font-semibold text-sm flex gap-2"><span className="font-mono text-[11px] text-copper">0{i + 1}</span>{row.role}</h3>
      <div><p className="text-sm">{row.responsibility}</p><p className="mt-2 text-xs text-ink/60">{row.boundary}</p></div>
    </article>)}</div>
    <p className="p-5 border-t border-ink/15 text-xs text-ink/65">Role architecture, not production security. Accounts, server-side ownership checks, authorization and audit history are design requirements, not implemented here.</p>
  </section>;
}
