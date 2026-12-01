import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { deleteCollection } from "../../actions/collections";
import { Submit } from "@/components/admin/controls";
import { AdminTitle, Card, Flash, LinkBtn } from "@/components/admin/ui";
import { CollectionForm } from "@/components/admin/collection-form";

export default async function EditCollection({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ ok?: string; err?: string }> }) {
  const [{ id }, sp] = await Promise.all([params, searchParams]);
  const [c, products] = await Promise.all([
    prisma.collection.findUnique({ where: { id }, include: { products: true } }),
    prisma.product.findMany({ orderBy: { name: "asc" }, select: { id: true, name: true, active: true } }),
  ]);
  if (!c) notFound();
  return (
    <>
      <AdminTitle title={c.title} actions={<><LinkBtn href="/admin/collections">← Collections</LinkBtn><LinkBtn href={`/collections/${c.slug}`}>View in shop</LinkBtn></>} />
      <Flash ok={sp.ok} err={sp.err} />
      <CollectionForm c={c} products={products} selected={c.products.map((p) => p.productId)} returnTo={`/admin/collections/${c.id}`} />
      {c.slug !== "all-products" && (
        <Card title="Danger zone" className="mt-6">
          <form action={deleteCollection}><input type="hidden" name="id" value={c.id} /><input type="hidden" name="returnTo" value="/admin/collections" /><Submit variant="danger" confirm={`Delete ${c.title}? Products stay in the shop.`}>Delete collection</Submit></form>
        </Card>
      )}
    </>
  );
}
