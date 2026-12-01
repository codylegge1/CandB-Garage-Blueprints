import Link from "next/link";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { PageHero } from "@/components/ui-bits";
import { money } from "@/lib/utils";
import { btnCls } from "@/lib/styles";

export default async function AdminProductsPage() {
  const session = await requireAdmin();
  if (!session) redirect("/account/login");
  const products = await prisma.product.findMany({ orderBy: { name: "asc" } });

  return (
    <>
      <PageHero eyebrow="Admin" title="Products" sub="Entry values, inventory, pricing" />
      <div className="mx-auto max-w-7xl px-5 py-12">
        <Link href="/admin" className={btnCls("ghost")}>
          ← Admin home
        </Link>
        <div className="mt-8 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              <tr>
                <th className="py-2">Name</th>
                <th>Price</th>
                <th>Entries</th>
                <th>Inv</th>
                <th>Flags</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id} className="border-t border-border">
                  <td className="py-3">
                    <Link href={`/products/${p.slug}`} className="hover:text-ember">
                      {p.name}
                    </Link>
                  </td>
                  <td className="font-mono">{money(p.priceCents)}</td>
                  <td className="font-mono text-ember">{p.entryValue}</td>
                  <td className="font-mono">{p.inventory}</td>
                  <td className="font-mono text-xs">
                    {p.isQuickEntry ? "QE " : ""}
                    {p.isMembership ? "MEM " : ""}
                    {!p.active ? "OFF" : ""}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
