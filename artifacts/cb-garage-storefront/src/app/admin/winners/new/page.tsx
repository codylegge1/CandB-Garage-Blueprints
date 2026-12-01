import { prisma } from "@/lib/prisma";
import { AdminTitle, Flash, LinkBtn } from "@/components/admin/ui";
import { WinnerForm } from "@/components/admin/winner-form";

export default async function NewWinner({ searchParams }: { searchParams: Promise<{ g?: string; ok?: string; err?: string }> }) {
  const sp = await searchParams;
  const g = sp.g ? await prisma.giveaway.findUnique({ where: { id: sp.g } }) : null;
  const when = g?.drawAt.toLocaleDateString("en-CA", { month: "long", year: "numeric", timeZone: "America/St_Johns" });
  return (
    <>
      <AdminTitle title="Add winner" actions={<LinkBtn href="/admin/winners">← Winners</LinkBtn>} />
      <Flash ok={sp.ok} err={sp.err} />
      <WinnerForm
        returnTo="/admin/winners/new"
        prefill={g ? { code: g.code, title: g.title, vehicle: g.vehicle, winnerName: g.winnerName ?? "", town: g.winnerTown ?? "", drawnAt: when, image: g.image, giveawayId: g.id } : undefined}
      />
    </>
  );
}
