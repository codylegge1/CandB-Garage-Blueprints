import Link from "next/link";
import Image from "@/components/photo";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { money } from "@/lib/utils";
import { bulkProducts, toggleProduct } from "../actions/catalog";
import { SelectAll, Submit } from "@/components/admin/controls";
import { AdminTitle, Card, Field, Flash, LinkBtn, Pill, Table, adminInput } from "@/components/admin/ui";

export const metadata = { title: "Products" };

type SP = { q?: string; status?: string; collection?: string; stock?: string; ok?: string; err?: string };

export default async function AdminProductsPage({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const q = (sp.q ?? "").trim();
  const and: Prisma.ProductWhereInput[] = [];
  if (q) and.push({ OR: [{ name: { contains: q, mode: "insensitive" } }, { slug: { contains: q, mode: "insensitive" } }, { type: { contains: q, mode: "insensitive" } }] });
  if (sp.status === "live") and.push({ active: true });
  if (sp.status === "hidden") and.push({ active: false });
  if (sp.collection) and.push({ collections: { some: { collectionId: sp.collection } } });
  if (sp.stock === "low") and.push({ inventory: { lte: 10 }, isMembership: false, isQuickEntry: false });
  const [products, collections] = await Promise.all([
    prisma.product.findMany({ where: { AND: and }, orderBy: [{ isMembership: "asc" }, { isQuickEntry: "asc" }, { sortOrder: "asc" }, { name: "asc" }], include: { collections: { include: { collection: true } } } }),
    prisma.collection.findMany({ orderBy: { sortOrder: "asc" } }),
  ]);
  const qs = new URLSearchParams();
  for (const k of ["q", "status", "collection", "stock"] as const) if (sp[k]) qs.set(k, sp[k]!);
  const here = `/admin/products${qs.toString() ? `?${qs}` : ""}`;

  return (
    <>
      <AdminTitle
        title="Products"
        sub="Pricing, entry value, stock, imagery and visibility. Entry value is the base number of ledger entries per unit sold."
        actions={<LinkBtn href="/admin/products/new" variant="ember">+ New product</LinkBtn>}
      />
      <Flash ok={sp.ok} err={sp.err} />
      <form className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr_auto] lg:items-end">
        <Field label="Search"><input name="q" defaultValue={q} placeholder="Name, type or address" className={adminInput} /></Field>
        <Field label="Status">
          <select name="status" defaultValue={sp.status ?? ""} className={adminInput}>
            <option value="">All</option><option value="live">Live</option><option value="hidden">Hidden</option>
          </select>
        </Field>
        <Field label="Collection">
          <select name="collection" defaultValue={sp.collection ?? ""} className={adminInput}>
            <option value="">Any</option>
            {collections.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
          </select>
        </Field>
        <Field label="Stock">
          <select name="stock" defaultValue={sp.stock ?? ""} className={adminInput}>
            <option value="">Any</option><option value="low">Low (10 or fewer)</option>
          </select>
        </Field>
        <button className="border border-border px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] hover:border-ember hover:text-ember">Filter</button>
      </form>

      <form id="bulk" action={bulkProducts} className="mb-4 flex flex-wrap items-end gap-3 border border-border bg-card p-4">
        <input type="hidden" name="returnTo" value={here} />
        <Field label="With selected products" className="min-w-[220px] flex-1">
          <select name="action" className={adminInput} defaultValue="">
            <option value="" disabled>Choose an action…</option>
            <option value="show">Make live</option>
            <option value="hide">Hide from shop</option>
            <option value="price">Change price by %…</option>
            {collections.map((c) => <option key={`a${c.id}`} value={`addto:${c.id}`}>Add to “{c.title}”</option>)}
            {collections.map((c) => <option key={`r${c.id}`} value={`removefrom:${c.id}`}>Remove from “{c.title}”</option>)}
          </select>
        </Field>
        <Field label="Percent (for price)" className="w-36"><input name="percent" type="number" step="0.5" placeholder="-10 or 15" className={adminInput} /></Field>
        <Submit variant="ghost">Apply</Submit>
      </form>

      <Card>
        <Table head={["", "", "Name", "Price", "Entries", "Stock", "Flags", ""]} empty={products.length === 0 ? "No products match." : undefined}>
          {products.map((p) => (
            <tr key={p.id} className={p.active ? "" : "opacity-50"}>
              <td className="w-8 px-2 py-2"><input type="checkbox" form="bulk" name="ids" value={p.id} aria-label={`Select ${p.name}`} /></td>
              <td className="w-14 px-2 py-2"><div className="relative h-12 w-12 overflow-hidden bg-ink"><Image src={p.image} alt="" fill sizes="48px" className="object-cover" /></div></td>
              <td className="px-2 py-3"><Link className="font-semibold hover:text-ember" href={`/admin/products/${p.id}`}>{p.name}</Link><span className="block font-mono text-[11px] text-muted-foreground">{p.type}{p.collections.length ? ` · ${p.collections.map((c) => c.collection.title).slice(0, 3).join(", ")}` : ""}</span></td>
              <td className="px-2 py-3 font-mono">{money(p.priceCents)}</td>
              <td className="px-2 py-3 font-mono text-ember">+{p.entryValue}</td>
              <td className={`px-2 py-3 font-mono ${p.inventory <= 10 && !p.isMembership && !p.isQuickEntry ? "text-amber-300" : ""}`}>{p.inventory}</td>
              <td className="px-2 py-3"><span className="flex flex-wrap gap-1">{p.isQuickEntry && <Pill tone="ember">Quick</Pill>}{p.isMembership && <Pill tone="ember">{p.membershipTier ?? "Member"}</Pill>}{!p.active && <Pill tone="amber">Hidden</Pill>}</span></td>
              <td className="px-2 py-3 text-right">
                <form action={toggleProduct}><input type="hidden" name="id" value={p.id} /><input type="hidden" name="returnTo" value={here} /><Submit variant="ghost">{p.active ? "Hide" : "Show"}</Submit></form>
              </td>
            </tr>
          ))}
        </Table>
        {products.length > 0 && <div className="flex items-center gap-2 px-2 pt-3 text-xs text-muted-foreground"><SelectAll form="bulk" name="ids" /> Select all {products.length} shown</div>}
      </Card>
    </>
  );
}
