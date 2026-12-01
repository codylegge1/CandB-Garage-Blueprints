import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { ledgerTotals } from "@/lib/entries";
import { deleteGiveaway, duplicateGiveaway, setGiveawayStatus } from "../actions/catalog";
import { Submit } from "@/components/admin/controls";
import { AdminTitle, Card, Flash, LinkBtn, Pill, fmtDate } from "@/components/admin/ui";

export const metadata = { title: "Giveaways" };

export default async function AdminGiveawaysPage({ searchParams }: { searchParams: Promise<{ ok?: string; err?: string }> }) {
  const sp = await searchParams;
  const giveaways = await prisma.giveaway.findMany({ orderBy: { startsAt: "desc" } });
  const stats = await Promise.all(giveaways.map((g) => ledgerTotals(g.id)));

  return (
    <>
      <AdminTitle
        title="Giveaways"
        sub="Windows, multipliers, free-entry limits and the Official Rules text. Only one giveaway can be ACTIVE; drawing a winner marks it DRAWN."
        actions={<LinkBtn href="/admin/giveaways/new" variant="ember">+ New giveaway</LinkBtn>}
      />
      <Flash ok={sp.ok} err={sp.err} />
      <div className="space-y-4">
        {giveaways.map((g, i) => (
          <Card key={g.id}>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <Pill tone={g.status === "ACTIVE" ? "green" : g.status === "DRAWN" ? "ember" : g.status === "DRAFT" ? "amber" : "grey"}>{g.status}</Pill>
                  <span className="font-mono text-xs text-muted-foreground">{g.code}</span>
                </div>
                <h2 className="font-display mt-2 text-3xl">{g.title}</h2>
                <p className="text-sm text-muted-foreground">{g.vehicle}</p>
                <p className="mt-3 font-mono text-xs text-muted-foreground">
                  {fmtDate(g.startsAt)} → {fmtDate(g.endsAt)} · {g.multiplier}X{g.multiplierLabel ? ` ${g.multiplierLabel}` : ""} · {g.amoeLimitPerEmail} free/person
                </p>
                <p className="mt-1 font-mono text-xs">
                  {stats[i].total.toLocaleString()} live units ({stats[i].paid.toLocaleString()} paid · {stats[i].free.toLocaleString()} free) · {stats[i].participants} participants
                  {g.winnerName ? ` · winner ${g.winnerName}` : ""}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <LinkBtn href={`/admin/giveaways/${g.id}`}>Edit</LinkBtn>
                <LinkBtn href={`/admin/entries?g=${g.id}`}>Entries</LinkBtn>
                {g.status !== "DRAFT" && <LinkBtn href={`/admin/draw?g=${g.id}`}>Draw</LinkBtn>}
                {g.status !== "DRAWN" && (
                  <form action={setGiveawayStatus} className="flex gap-2">
                    <input type="hidden" name="id" value={g.id} />
                    <input type="hidden" name="returnTo" value="/admin/giveaways" />
                    {g.status !== "ACTIVE" && <button name="status" value="ACTIVE" className="border border-emerald-500/60 px-3 py-2.5 font-mono text-[11px] uppercase tracking-widest text-emerald-300 hover:bg-emerald-500 hover:text-white">Activate</button>}
                    {g.status === "ACTIVE" && <button name="status" value="CLOSED" className="border border-amber-500/60 px-3 py-2.5 font-mono text-[11px] uppercase tracking-widest text-amber-300 hover:bg-amber-500 hover:text-ink">Close entries</button>}
                  </form>
                )}
              </div>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <Link href="/giveaway" className="text-xs text-ember underline">View public page</Link>
              <form action={duplicateGiveaway}><input type="hidden" name="id" value={g.id} /><input type="hidden" name="returnTo" value="/admin/giveaways" /><Submit variant="ghost" className="!py-1.5">Duplicate</Submit></form>
              {g.status === "DRAFT" && <form action={deleteGiveaway}><input type="hidden" name="id" value={g.id} /><input type="hidden" name="returnTo" value="/admin/giveaways" /><Submit variant="danger" className="!py-1.5" confirm={`Delete draft ${g.code}?`}>Delete draft</Submit></form>}
            </div>
          </Card>
        ))}
        {giveaways.length === 0 && <p className="text-muted-foreground">No giveaways yet.</p>}
      </div>
    </>
  );
}
