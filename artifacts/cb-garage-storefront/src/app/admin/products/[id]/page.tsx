import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { AdminTitle, Card, Flash, LinkBtn } from "@/components/admin/ui";
import { Submit } from "@/components/admin/controls";
import { deleteProduct, duplicateProduct } from "../../actions/catalog";
import { ProductForm } from "@/components/admin/product-form";

export default async function EditProduct({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ ok?: string; err?: string }>;
}) {
  const [{ id }, sp] = await Promise.all([params, searchParams]);
  const [p, collections] = await Promise.all([
    prisma.product.findUnique({ where: { id }, include: { collections: true } }),
    prisma.collection.findMany({ orderBy: { sortOrder: "asc" } }),
  ]);
  if (!p) notFound();
  return (
    <>
      <AdminTitle title={p.name} actions={<><LinkBtn href="/admin/products">← Products</LinkBtn><LinkBtn href={`/products/${p.slug}`}>View in shop</LinkBtn></>} />
      <Flash ok={sp.ok} err={sp.err} />
      <Card title="Quick actions" className="mb-6">
        <div className="flex flex-wrap gap-3">
          <form action={duplicateProduct}><input type="hidden" name="id" value={p.id} /><input type="hidden" name="returnTo" value={`/admin/products/${p.id}`} /><Submit variant="ghost">Duplicate as draft</Submit></form>
          <form action={deleteProduct}><input type="hidden" name="id" value={p.id} /><input type="hidden" name="returnTo" value={`/admin/products/${p.id}`} /><Submit variant="danger" confirm={`Delete ${p.name} permanently? Products on past orders cannot be deleted — hide them instead.`}>Delete product</Submit></form>
        </div>
      </Card>
      <ProductForm p={p} collections={collections} selected={p.collections.map((c) => c.collectionId)} returnTo={`/admin/products/${p.id}`} />
    </>
  );
}
