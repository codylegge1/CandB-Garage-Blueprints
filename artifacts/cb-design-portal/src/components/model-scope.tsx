import { PRODUCT_ROLES, type Product } from '@/data/product-roles';

export function ModelScopeNotice({ compact = false }: { compact?: boolean }) {
  return <aside data-testid="notice-model-scope" className={`border-y border-copper/35 bg-[#fff3dc] text-[#382518] ${compact ? 'px-3 py-2 text-[11px]' : 'px-5 lg:px-10 py-4 text-sm'}`}>
    <strong>Reference review ≠ implemented business model.</strong>{' '}
    {compact
      ? 'Alternative demo screens; paid-entry/spot purchasing and winner selection are not implemented.'
      : 'The requested purchase-linked giveaway and paid-spot marketplace models are documented as reference observations only. Existing free-entry and fixed-price screens remain alternative mockups—not a representation that the requested raffle systems were built.'}
  </aside>;
}

export function ProductRoleMatrix({ product }: { product: Product }) {
  return <section data-testid={`role-matrix-${product}`} className="border border-ink/15 bg-paper rounded-sm overflow-hidden">
    <div className="p-5 border-b border-ink/15">
      <h2 className="font-display font-black uppercase text-2xl">{product === 'store' ? 'Automotive: one company seller' : 'Marketplace: buyers, independent sellers, admins'}</h2>
      <p className="text-sm text-ink/65 mt-2">{product === 'store' ? 'C&B Garage Custom Builds owns the catalogue and customer relationship. Staff are internal operators, not marketplace sellers.' : 'Sellers own their submissions; administrators control publication. A buyer may also act as a seller, but ownership and approval permissions remain distinct.'}</p>
    </div>
    <div className="divide-y divide-ink/10">{PRODUCT_ROLES[product].map(row=><article key={row.role} className="p-5 grid md:grid-cols-[200px_1fr] gap-3">
      <h3 className="font-semibold text-sm">{row.role}</h3>
      <div><p className="text-sm">{row.responsibility}</p><p className="mt-2 text-xs text-ink/60">{row.boundary}</p></div>
    </article>)}</div>
    <p className="p-5 border-t border-ink/15 text-xs text-ink/65">Role architecture, not production security. Real accounts, server-side ownership checks, authorization, audit history and access-control tests are not implemented in this design portal.</p>
  </section>;
}
