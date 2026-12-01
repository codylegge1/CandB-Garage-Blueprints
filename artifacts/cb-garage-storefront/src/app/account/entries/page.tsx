import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getActiveGiveaway } from "@/lib/catalog";
import { ComplianceNote, PageHero } from "@/components/ui-bits";
import { btnCls } from "@/lib/styles";

export default async function MyEntriesPage() {
  const session = await auth();
  if (!session?.user) redirect("/account/login?callbackUrl=/account/entries");

  const giveaway = await getActiveGiveaway();
  const entries = await prisma.entry.findMany({
    where: {
      OR: [{ userId: session.user.id }, { email: session.user.email }],
      ...(giveaway ? { giveawayId: giveaway.id } : {}),
    },
    orderBy: { createdAt: "desc" },
    include: { giveaway: true },
  });
  const live = entries.filter((e) => !e.voidedAt);
  const total = live.reduce((s, e) => s + e.quantity, 0);
  const free = live.filter((e) => e.source === "AMOE_FORM" || e.source === "AMOE_MAIL");
  const paid = live.filter((e) => !free.includes(e));

  return (
    <>
      <PageHero
        eyebrow="My Entries"
        title={`${total.toLocaleString()} entries`}
        sub={giveaway ? `Toward ${giveaway.code} — paid and free share the same ledger.` : "No active giveaway."}
      />
      <div className="mx-auto max-w-7xl px-5 py-12">
        <ComplianceNote className="mb-8" />
        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          <div className="border border-border bg-card p-5">
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Total</p>
            <p className="font-display text-4xl">{total}</p>
          </div>
          <div className="border border-border bg-card p-5">
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Paid sources</p>
            <p className="font-display text-4xl">{paid.reduce((s, e) => s + e.quantity, 0)}</p>
          </div>
          <div className="border border-border bg-card p-5">
            <p className="font-mono text-[10px] uppercase tracking-widest text-ember">Free AMOE</p>
            <p className="font-display text-4xl text-ember">{free.reduce((s, e) => s + e.quantity, 0)}</p>
          </div>
        </div>
        <div className="mb-6 flex flex-wrap gap-3">
          <Link href="/amoe" className={btnCls("ember")}>
            Add free entry
          </Link>
          <Link href="/rules" className={btnCls("ghost")}>
            Official Rules
          </Link>
          <Link href="/giveaway" className={btnCls("ghost")}>
            Current Giveaway
          </Link>
        </div>
        <ul className="divide-y divide-border">
          {entries.map((e) => (
            <li
              key={e.id}
              className={`flex flex-wrap items-center justify-between gap-3 py-4 ${e.voidedAt ? "opacity-50" : ""}`}
            >
              <div>
                <p className="font-semibold">
                  +{e.quantity} · {e.source}
                </p>
                <p className="font-mono text-xs text-muted-foreground">
                  {e.giveaway.code} ·{" "}
                  {e.createdAt.toLocaleString("en-CA", { timeZone: "America/St_Johns" })} NST
                  {e.note ? ` · ${e.note}` : ""}
                  {e.voidedAt ? ` · VOIDED${e.voidReason ? `: ${e.voidReason}` : ""}` : ""}
                </p>
              </div>
              {(e.source === "AMOE_FORM" || e.source === "AMOE_MAIL") && (
                <span className="font-mono text-[10px] uppercase tracking-widest text-ember">Free · equal dignity</span>
              )}
            </li>
          ))}
          {entries.length === 0 && (
            <li className="py-6 text-muted-foreground">
              No entries yet.{" "}
              <Link href="/amoe" className="text-ember underline">
                Enter free
              </Link>{" "}
              or{" "}
              <Link href="/collections/all-products" className="text-ember underline">
                shop to enter
              </Link>
              .
            </li>
          )}
        </ul>
      </div>
    </>
  );
}
