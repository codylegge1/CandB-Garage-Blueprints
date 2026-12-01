export const dynamic = "force-dynamic";

import Image from "@/components/photo";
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
          <div>
            <div className="relative aspect-video overflow-hidden bg-ink">
              <Image src={giveaway.image} alt={giveaway.vehicle} fill priority className="object-cover" sizes="(max-width:1024px) 100vw, 50vw" />
            </div>
            {giveaway.gallery.length > 0 && (
              <ul className="mt-3 grid grid-cols-3 gap-3">
                {giveaway.gallery.map((g, i) => (
                  <li key={g + i} className="relative aspect-video overflow-hidden bg-ink">
                    <Image src={g} alt={`${giveaway.vehicle} — photo ${i + 2}`} fill className="object-cover" sizes="(max-width:1024px) 33vw, 17vw" />
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div>
            <Eyebrow>Prize vehicle</Eyebrow>
            <h2 className="font-display mt-2 text-4xl sm:text-5xl">{giveaway.vehicle}</h2>
            {giveaway.prizeValue && <p className="mt-2 font-mono text-sm uppercase tracking-widest text-brass">Prize value {giveaway.prizeValue}</p>}
            <p className="mt-4 whitespace-pre-line text-muted-foreground">{giveaway.description}</p>
            {giveaway.highlights.length > 0 && (
              <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-3">
                {giveaway.highlights.map((h) => {
                  const i = h.indexOf(":");
                  const k = i > 0 ? h.slice(0, i).trim() : "";
                  const v = i > 0 ? h.slice(i + 1).trim() : h;
                  return (
                    <div key={h} className="border-t border-border pt-2">
                      {k && <dt className="font-mono text-[10px] uppercase tracking-widest text-ember">{k}</dt>}
                      <dd className="text-sm">{v}</dd>
                    </div>
                  );
                })}
              </dl>
            )}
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
            <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap">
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
