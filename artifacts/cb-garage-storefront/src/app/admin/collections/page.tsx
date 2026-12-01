import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { AdminTitle, Card, Flash, LinkBtn, Pill, Table } from "@/components/admin/ui";

export const metadata = { title: "Collections" };

export default async function CollectionsAdmin({ searchParams }: { searchParams: Promise<{ ok?: string; err?: string }> }) {
  const sp = await searchParams;
  const cols = await prisma.collection.findMany({ orderBy: [{ sortOrder: "asc" }, { title: "asc" }], include: { _count: { select: { products: true } } } });
  return (
    <>
      <AdminTitle title="Collections" sub="Groups of products that appear in the Shop menu, on the homepage rails and at /collections/…" actions={<LinkBtn href="/admin/collections/new" variant="ember">+ New collection</LinkBtn>} />
      <Flash ok={sp.ok} err={sp.err} />
      <Card>
        <Table head={["Title", "Address", "Group", "Products", "Order", ""]} empty={cols.length === 0 ? "No collections." : undefined}>
          {cols.map((c) => (
            <tr key={c.id} className={c.active ? "" : "opacity-50"}>
              <td className="px-2 py-3"><Link href={`/admin/collections/${c.id}`} className="font-semibold hover:text-ember">{c.title}</Link></td>
              <td className="px-2 py-3 font-mono text-xs">/collections/{c.slug}</td>
              <td className="px-2 py-3">{c.groupName}</td>
              <td className="px-2 py-3 font-mono">{c._count.products}</td>
              <td className="px-2 py-3 font-mono">{c.sortOrder}</td>
              <td className="px-2 py-3 text-right">{!c.active && <Pill tone="amber">Hidden</Pill>}</td>
            </tr>
          ))}
        </Table>
      </Card>
    </>
  );
}
