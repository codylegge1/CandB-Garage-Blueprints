import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { AdminTitle, Flash, LinkBtn } from "@/components/admin/ui";
import { GiveawayForm } from "@/components/admin/giveaway-form";

export default async function EditGiveaway({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ ok?: string; err?: string }>;
}) {
  const [{ id }, sp] = await Promise.all([params, searchParams]);
  const g = await prisma.giveaway.findUnique({ where: { id } });
  if (!g) notFound();
  return (
    <>
      <AdminTitle title={`Edit ${g.code}`} sub={`Status: ${g.status}`} actions={<LinkBtn href="/admin/giveaways">← All giveaways</LinkBtn>} />
      <Flash ok={sp.ok} err={sp.err} />
      <GiveawayForm g={g} returnTo={`/admin/giveaways/${g.id}`} />
    </>
  );
}
