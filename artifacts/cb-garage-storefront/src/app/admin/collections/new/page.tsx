import { prisma } from "@/lib/prisma";
import { AdminTitle, Flash, LinkBtn } from "@/components/admin/ui";
import { CollectionForm } from "@/components/admin/collection-form";

export default async function NewCollection({ searchParams }: { searchParams: Promise<{ ok?: string; err?: string }> }) {
  const sp = await searchParams;
  const products = await prisma.product.findMany({ where: { isMembership: false, isQuickEntry: false }, orderBy: { name: "asc" }, select: { id: true, name: true, active: true } });
  return (
    <>
      <AdminTitle title="New collection" actions={<LinkBtn href="/admin/collections">← Collections</LinkBtn>} />
      <Flash ok={sp.ok} err={sp.err} />
      <CollectionForm products={products} selected={[]} returnTo="/admin/collections/new" />
    </>
  );
}
