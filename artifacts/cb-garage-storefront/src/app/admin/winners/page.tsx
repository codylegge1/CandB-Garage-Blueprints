import Link from "next/link";
import Image from "@/components/photo";
import { prisma } from "@/lib/prisma";
import { AdminTitle, Card, Flash, LinkBtn } from "@/components/admin/ui";

export const metadata = { title: "Winners gallery" };

export default async function WinnersAdmin({ searchParams }: { searchParams: Promise<{ ok?: string; err?: string }> }) {
  const sp = await searchParams;
  const [winners, drawn] = await Promise.all([
    prisma.pastWinner.findMany({ orderBy: [{ sortOrder: "asc" }, { code: "desc" }] }),
    prisma.giveaway.findMany({ where: { status: "DRAWN", winnerName: { not: null } }, orderBy: { drawAt: "desc" } }),
  ]);
  const published = new Set(winners.map((w) => w.giveawayId).filter(Boolean));
  const waiting = drawn.filter((g) => !published.has(g.id));
  return (
    <>
      <AdminTitle title="Winners gallery" sub="Past winners shown at /winners and in the homepage ticker." actions={<LinkBtn href="/admin/winners/new" variant="ember">+ Add winner</LinkBtn>} />
      <Flash ok={sp.ok} err={sp.err} />
      {waiting.length > 0 && (
        <Card title="Confirmed winners not yet in the gallery" className="mb-6">
          <ul className="divide-y divide-border text-sm">
            {waiting.map((g) => (
              <li key={g.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                <span>{g.code} · {g.winnerName}{g.winnerTown ? `, ${g.winnerTown}` : ""}</span>
                <LinkBtn href={`/admin/winners/new?g=${g.id}`} variant="ember">Publish to gallery</LinkBtn>
              </li>
            ))}
          </ul>
        </Card>
      )}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {winners.map((w) => (
          <Link key={w.id} href={`/admin/winners/${w.id}`} className="group block border border-border bg-card">
            <div className="relative aspect-[4/3] bg-ink"><Image src={w.image} alt="" fill sizes="33vw" className="object-cover" /></div>
            <div className="p-4">
              <p className="font-mono text-[10px] uppercase tracking-widest text-ember">{w.code}</p>
              <p className="font-display text-2xl group-hover:text-ember">{w.title}</p>
              <p className="text-sm text-muted-foreground">{w.winnerName} · {w.town}</p>
            </div>
          </Link>
        ))}
      </div>
      {winners.length === 0 && <p className="text-muted-foreground">No winners published yet.</p>}
    </>
  );
}
