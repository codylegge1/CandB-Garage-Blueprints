import Link from "next/link";
import Image from "next/image";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { money } from "@/lib/utils";
import { toggleProduct } from "../actions/catalog";
import { Submit } from "@/components/admin/controls";
import { AdminTitle, Card, Field, Flash, LinkBtn, Pill, Table, adminInput } from "@/components/admin/ui";

export const metadata = { title: "Products" };

export default async function AdminProductsPage({ searchParams }: { searchParams: Promise<{ q?: string; ok?: string; err?: string }> }) {
  const sp = await searchParams;
  const q = (sp.q ?? "").trim();
  const where: Prisma.ProductWhereInput = q ? { OR: [{ name: { contains: q, mode: "insensitive" } }, { slug: { contains: q, mode: "insensitive" } }] } : {};
  const products = await prisma.product.findMany({ where, orderBy: [{ isMembership: "asc" }, { isQuickEntry: "asc" }, { name: "asc" }] });

  return (
    <>
      <AdminTitle
        title="Products"
        sub="Pricing, entry value, stock and visibility. Entry value is the base number of ledger entries per unit sold."
        actions={<LinkBtn href="/admin/products/new" variant="ember">+ New product</LinkBtn>}
      />
      <Flash ok={sp.ok} err={sp.err} />
      <form className="mb-6 flex items-end gap-3">
        <Field label="Search" className="min-w-[260px]"><input name="q" defaultValue={q} className={adminInput} /></Field>
        <button className="border border-border px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] hover:border-ember hover:text-ember">Search</button>
      </form>
      <Card>
        <Table head={["", "Name", "Price", "Entries", "Stock", "Flags", ""]} empty={products.length === 0 ? "No products." : undefined}>
          {products.map((p) => (
            <tr key={p.id} className={p.active ? "" : "opacity-50"}>
              <td className="w-14 px-2 py-2"><div className="relative h-12 w-12 overflow-hidden bg-ink"><Image src={p.image} alt="" fill sizes="48px" className="object-cover" /></div></td>
              <td className="px-2 py-3"><Link className="font-semibold hover:text-ember" href={`/admin/products/${p.id}`}>{p.name}</Link><span className="block font-mono text-[11px] text-muted-foreground">{p.type}</span></td>
              <td className="px-2 py-3 font-mono">{money(p.priceCents)}</td>
              <td className="px-2 py-3 font-mono text-ember">+{p.entryValue}</td>
              <td className={`px-2 py-3 font-mono ${p.inventory <= 10 && !p.isMembership && !p.isQuickEntry ? "text-amber-300" : ""}`}>{p.inventory}</td>
              <td className="px-2 py-3"><span className="flex flex-wrap gap-1">{p.isQuickEntry && <Pill tone="ember">Quick</Pill>}{p.isMembership && <Pill tone="ember">{p.membershipTier ?? "Member"}</Pill>}{!p.active && <Pill tone="red">Hidden</Pill>}</span></td>
              <td className="px-2 py-3 text-right">
                <form action={toggleProduct}><input type="hidden" name="id" value={p.id} /><input type="hidden" name="returnTo" value="/admin/products" /><Submit variant="ghost">{p.active ? "Hide" : "Show"}</Submit></form>
              </td>
            </tr>
          ))}
        </Table>
      </Card>
    </>
  );
}
