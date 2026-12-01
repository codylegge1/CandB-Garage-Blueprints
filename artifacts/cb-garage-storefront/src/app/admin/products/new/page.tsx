import { prisma } from "@/lib/prisma";
import { AdminTitle, Flash, LinkBtn } from "@/components/admin/ui";
import { ProductForm } from "@/components/admin/product-form";

export const metadata = { title: "New product" };

export default async function NewProduct({ searchParams }: { searchParams: Promise<{ ok?: string; err?: string }> }) {
  const sp = await searchParams;
  const collections = await prisma.collection.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <>
      <AdminTitle title="New product" actions={<LinkBtn href="/admin/products">← Products</LinkBtn>} />
      <Flash ok={sp.ok} err={sp.err} />
      <ProductForm collections={collections} selected={[]} returnTo="/admin/products/new" />
    </>
  );
}
