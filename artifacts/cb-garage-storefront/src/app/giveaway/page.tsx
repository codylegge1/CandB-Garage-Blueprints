export const dynamic = "force-dynamic";

import Image from "next/image";
import Link from "next/link";
import { getActiveGiveaway } from "@/lib/catalog";
import { prisma } from "@/lib/prisma";
import { ComplianceNote, Countdown, Eyebrow, PageHero } from "@/components/ui-bits";
import { money } from "@/lib/utils";
import { btnCls } from "@/lib/styles";

export default async function GiveawayPage() {
  const giveaway = await getActiveGiveaway();
  if (!giveaway) {
    const drawn = await prisma.giveaway.findFirst({
      where: { status: "DRAWN", winnerName: { not: null } },
      orderBy: { drawAt: "desc" },
    });
    return (
      <>
        <PageHero
          eyebrow="Giveaway"
          title={drawn ? `${drawn.code} winner announced` : "No active giveaway"}
          sub={drawn ? `${drawn.winnerName}${drawn.winnerTown ? ` · ${drawn.winnerTown}` : ""} — ${drawn.vehicle}` : "Check back soon."}
          image={drawn?.image}
        />
        <div className="mx-auto max-w-3xl px-5 py-12">
          <ComplianceNote />
          <Link href="/winners" className={`${btnCls("ghost")} mt-8`}>
            Past winners
          </Link>
        </div>
      </>
    );
  }

  const [entryAgg, products] = await Promise.all([
    prisma.entry.aggregate({ where: { giveawayId: giveaway.id, voidedAt: null }, _sum: { quantity: true }, _count: true }),
    prisma.product.findMany({
      where: { active: true, isQuickEntry: false, isMembership: false },
      take: 6,
      orderBy: { entryValue: "desc" },
    }),
  ]);

  return (
    <>
      <PageHero
        eyebrow={`${giveaway.code} · Official Giveaway`}
        title={giveaway.title}
        sub={giveaway.subtitle ?? undefined}
        image={giveaway.image}
      />
      <div className="mx-auto max-w-7xl px-5 py-12">
        <ComplianceNote className="mb-10" />
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="relative aspect-video overflow-hidden bg-ink">
            <Image src={giveaway.image} alt={giveaway.vehicle} fill className="object-cover" sizes="50vw" />
          </div>
          <div>
            <Eyebrow>Prize vehicle</Eyebrow>
            <h2 className="font-display mt-2 text-5xl">{giveaway.vehicle}</h2>
            <p className="mt-4 text-muted-foreground">{giveaway.description}</p>
            <div className="mt-8">
              <p className="mb-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Draw countdown</p>
              <Countdown endsAt={giveaway.drawAt} />
            </div>
            {giveaway.multiplier > 1 && (
              <p className="mt-6 font-display text-4xl text-ember">
                {giveaway.multiplier}X{" "}
                <span className="text-lg font-sans normal-case tracking-normal text-foreground">
                  {giveaway.multiplierLabel}
                </span>
              </p>
            )}
            <p className="mt-4 font-mono text-xs text-muted-foreground">
              {entryAgg._sum.quantity ?? 0} total entry units · {entryAgg._count} ledger rows (paid + free)
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/collections/all-products" className={btnCls("ember")}>
                Shop to enter
              </Link>
              <Link href="/amoe" className={btnCls("ghost")}>
                Free entry (AMOE)
              </Link>
              <Link href="/rules" className={btnCls("ghost")}>
                Official Rules
              </Link>
            </div>
          </div>
        </div>

        <section className="mt-20">
          <Eyebrow>High-entry gear</Eyebrow>
          <h3 className="font-display mt-2 text-4xl">Stack entries on the rack</h3>
          <ul className="mt-8 divide-y divide-border">
            {products.map((p) => (
              <li key={p.id} className="flex items-center justify-between gap-4 py-4">
                <Link href={`/products/${p.slug}`} className="font-semibold hover:text-ember">
                  {p.name}
                </Link>
                <span className="font-mono text-sm">
                  {money(p.priceCents)} · +{p.entryValue}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
