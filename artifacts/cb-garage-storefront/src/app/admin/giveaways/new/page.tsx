import { AdminTitle, Flash } from "@/components/admin/ui";
import { GiveawayForm } from "@/components/admin/giveaway-form";

export const metadata = { title: "New giveaway" };

export default async function NewGiveaway({ searchParams }: { searchParams: Promise<{ ok?: string; err?: string }> }) {
  const sp = await searchParams;
  return (
    <>
      <AdminTitle title="New giveaway" sub="Created as a DRAFT — activate it from the giveaways list when ready." />
      <Flash ok={sp.ok} err={sp.err} />
      <GiveawayForm returnTo="/admin/giveaways/new" />
    </>
  );
}
