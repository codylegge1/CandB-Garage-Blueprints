import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { deleteWinner } from "../../actions/winners";
import { Submit } from "@/components/admin/controls";
import { AdminTitle, Card, Flash, LinkBtn } from "@/components/admin/ui";
import { WinnerForm } from "@/components/admin/winner-form";

export default async function EditWinner({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ ok?: string; err?: string }> }) {
  const [{ id }, sp] = await Promise.all([params, searchParams]);
  const w = await prisma.pastWinner.findUnique({ where: { id } });
  if (!w) notFound();
  return (
    <>
      <AdminTitle title={w.title} actions={<><LinkBtn href="/admin/winners">← Winners</LinkBtn><LinkBtn href={`/winners/${w.slug}`}>View page</LinkBtn></>} />
      <Flash ok={sp.ok} err={sp.err} />
      <WinnerForm w={w} returnTo={`/admin/winners/${w.id}`} />
      <Card title="Danger zone" className="mt-6">
        <form action={deleteWinner}><input type="hidden" name="id" value={w.id} /><input type="hidden" name="returnTo" value="/admin/winners" /><Submit variant="danger" confirm={`Remove ${w.title} from the gallery?`}>Remove from gallery</Submit></form>
      </Card>
    </>
  );
}
