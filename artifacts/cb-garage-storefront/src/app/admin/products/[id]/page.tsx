import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { AdminTitle, Flash, LinkBtn } from "@/components/admin/ui";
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
      <ProductForm p={p} collections={collections} selected={p.collections.map((c) => c.collectionId)} returnTo={`/admin/products/${p.id}`} />
    </>
  );
}
