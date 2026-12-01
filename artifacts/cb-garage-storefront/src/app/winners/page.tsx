export const dynamic = "force-dynamic";

import Image from "@/components/photo";
import Link from "next/link";
import { getPastWinners } from "@/lib/catalog";
import { PageHero } from "@/components/ui-bits";
import { getContent } from "@/lib/content";

export default async function WinnersPage() {
  const [winners, c] = await Promise.all([getPastWinners(), getContent()]);
  return (
    <>
      <PageHero eyebrow="Gallery" title={c.winners_title} sub={c.winners_sub} image={c.winners_image} />
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 sm:grid-cols-2 lg:grid-cols-3">
        {winners.map((w) => (
          <Link key={w.slug} href={`/winners/${w.slug}`} className="group block">
            <div className="relative aspect-[4/3] overflow-hidden bg-ink">
              <Image src={w.image} alt={w.vehicle} fill className="object-cover transition duration-700 group-hover:scale-105" sizes="33vw" />
            </div>
            <p className="mt-3 font-mono text-[10px] uppercase tracking-widest text-ember">{w.code}</p>
            <h2 className="font-display text-3xl group-hover:text-ember">{w.title}</h2>
            <p className="text-sm text-muted-foreground">
              {w.winnerName} · {w.town} · {w.drawnAt}
            </p>
          </Link>
        ))}
      </div>
    </>
  );
}
