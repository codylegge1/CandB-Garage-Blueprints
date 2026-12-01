import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { SOURCE_LABELS, isFreeSource, isGiveawayOpen, ledgerTotals } from "@/lib/entries";
import { stripeConfigured } from "@/lib/stripe";
import { money } from "@/lib/utils";
import { AdminTitle, Card, Flash, LinkBtn, Pill, Stat, fmtDate } from "@/components/admin/ui";

export const metadata = { title: "Admin overview" };

export default async function AdminOverview({ searchParams }: { searchParams: Promise<{ ok?: string; err?: string }> }) {
  const sp = await searchParams;
  const giveaway =
    (await prisma.giveaway.findFirst({ where: { status: "ACTIVE" }, orderBy: { endsAt: "asc" } })) ??
    (await prisma.giveaway.findFirst({ orderBy: { startsAt: "desc" } }));

  const [revenue, orderCount, productCount, lowStock, pendingAmoe, members, customers, recentOrders, audit, mailAddr] =
    await Promise.all([
      prisma.order.aggregate({ where: { status: { in: ["PAID", "FULFILLED"] } }, _sum: { totalCents: true }, _count: true }),
      prisma.order.count(),
      prisma.product.count({ where: { active: true } }),
      prisma.product.findMany({ where: { active: true, isMembership: false, isQuickEntry: false, inventory: { lte: 10 } }, take: 5 }),
      prisma.amoeRequest.count({ where: { status: "pending" } }),
      prisma.membership.count({ where: { status: "active" } }),
      prisma.user.count({ where: { role: "CUSTOMER" } }),
      prisma.order.findMany({ orderBy: { createdAt: "desc" }, take: 6, include: { items: true } }),
      prisma.auditLog.findMany({ orderBy: { createdAt: "desc" }, take: 6 }),
      prisma.siteSetting.findUnique({ where: { key: "amoe_mail_address" } }),
    ]);

  const totals = giveaway ? await ledgerTotals(giveaway.id) : null;
  const voided = giveaway
    ? await prisma.entry.aggregate({ where: { giveawayId: giveaway.id, voidedAt: { not: null } }, _sum: { quantity: true } })
    : null;
  const draw = giveaway ? await prisma.draw.findFirst({ where: { giveawayId: giveaway.id, status: "COMPLETED" }, include: { winners: true } }) : null;
  const top = giveaway
    ? await prisma.entry.groupBy({
        by: ["email"],
        where: { giveawayId: giveaway.id, voidedAt: null },
        _sum: { quantity: true },
        orderBy: { _sum: { quantity: "desc" } },
        take: 5,
      })
    : [];

  const open = giveaway ? isGiveawayOpen(giveaway) : false;
  const checks: { label: string; ok: boolean; note: string }[] = [
    { label: "Giveaway accepting entries", ok: open, note: giveaway ? `${giveaway.code} is ${giveaway.status}${open ? "" : " / outside entry window"}` : "No giveaway exists" },
    { label: "Official Rules published", ok: !!giveaway && giveaway.officialRules.length > 200, note: "Rules text on /rules" },
    { label: "Free entry (AMOE) mail address", ok: !!mailAddr, note: mailAddr ? "Configured" : "Set it under Settings" },
    { label: "Payments", ok: stripeConfigured(), note: stripeConfigured() ? "Stripe live" : "Demo checkout (no Stripe keys) — entries still credit" },
    { label: "Winner draw", ok: !!draw || !giveaway, note: draw ? `Completed ${fmtDate(draw.drawnAt)}` : "Not run yet" },
  ];

  return (
    <>
      <AdminTitle
        title="Overview"
        sub="Everything that feeds the draw — sales, the unified entry ledger, free entries and the winner — in one place."
        actions={
          <>
            <LinkBtn href="/admin/draw" variant="ember">Winner draw</LinkBtn>
            <LinkBtn href="/admin/entries">Entries ledger</LinkBtn>
          </>
        }
      />
      <Flash ok={sp.ok} err={sp.err} />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Revenue (paid)" value={money(revenue._sum.totalCents ?? 0)} hint={`${revenue._count} paid orders · ${orderCount} total`} />
        <Stat label="Entry units (live)" value={(totals?.total ?? 0).toLocaleString()} hint={giveaway ? `${giveaway.code} ledger` : "No giveaway"} accent />
        <Stat label="Participants" value={totals?.participants ?? 0} hint={`${customers} customer accounts`} />
        <Stat label="Pending free entries" value={pendingAmoe} hint="Mail-in AMOE awaiting review" />
        <Stat label="Paid sources" value={(totals?.paid ?? 0).toLocaleString()} hint="Purchases, packs, memberships, adjustments" />
        <Stat label="Free AMOE" value={(totals?.free ?? 0).toLocaleString()} hint="Equal dignity with paid" />
        <Stat label="Voided units" value={(voided?._sum.quantity ?? 0).toLocaleString()} hint="Refunds / fraud — excluded from draw" />
        <Stat label="Active members" value={members} hint={`${productCount} live products`} />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-3">
        <Card title="Active giveaway" className="xl:col-span-2">
          {giveaway ? (
            <>
              <div className="flex flex-wrap items-center gap-2">
                <Pill tone={giveaway.status === "ACTIVE" ? "green" : giveaway.status === "DRAWN" ? "ember" : "grey"}>{giveaway.status}</Pill>
                <span className="font-mono text-xs text-muted-foreground">{giveaway.code}</span>
              </div>
              <p className="font-display mt-2 text-3xl">{giveaway.title}</p>
              <p className="text-sm text-muted-foreground">{giveaway.vehicle}</p>
              <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-3">
                <div><dt className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Entry window</dt><dd>{fmtDate(giveaway.startsAt)} → {fmtDate(giveaway.endsAt)}</dd></div>
                <div><dt className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Multiplier</dt><dd>{giveaway.multiplier}X{giveaway.multiplierEndsAt ? ` until ${fmtDate(giveaway.multiplierEndsAt)}` : ""}</dd></div>
                <div><dt className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Draw</dt><dd>{draw ? "Completed" : fmtDate(giveaway.drawAt)}</dd></div>
              </dl>
              {totals && totals.total > 0 && (
                <div className="mt-5 space-y-2">
                  {Array.from(totals.bySource.entries()).sort((a, b) => b[1].units - a[1].units).map(([src, v]) => (
                    <div key={src} className="grid grid-cols-[110px_1fr_56px] sm:grid-cols-[150px_1fr_80px] items-center gap-3 text-xs">
                      <span className="font-mono uppercase tracking-wider text-muted-foreground">{SOURCE_LABELS[src]}</span>
                      <div className="h-2 bg-muted"><div className={isFreeSource(src) ? "h-2 bg-emerald-500" : "h-2 bg-ember"} style={{ width: `${Math.max(2, (v.units / totals.total) * 100)}%` }} /></div>
                      <span className="text-right font-mono">{v.units.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              )}
              {draw && (
                <p className="mt-5 border-l-2 border-ember bg-ember/10 px-3 py-2 text-sm">
                  Draw on record · {draw.totalTickets.toLocaleString()} tickets · winner ticket #{draw.winners.find((w) => w.rank === 0)?.ticketNumber}.{" "}
                  <Link href="/admin/draw" className="underline">View results</Link>
                </p>
              )}
            </>
          ) : (
            <p className="text-muted-foreground">No giveaways yet. <Link href="/admin/giveaways/new" className="text-ember underline">Create one</Link>.</p>
          )}
        </Card>

        <Card title="System checks">
          <ul className="space-y-3">
            {checks.map((c) => (
              <li key={c.label} className="flex items-start gap-3 text-sm">
                <span aria-hidden className={c.ok ? "mt-1 h-2 w-2 shrink-0 rounded-full bg-emerald-500" : "mt-1 h-2 w-2 shrink-0 rounded-full bg-amber-500"} />
                <span><span className="font-semibold">{c.label}</span><br /><span className="text-xs text-muted-foreground">{c.note}</span></span>
              </li>
            ))}
          </ul>
        </Card>

        <Card title="Top entrants" right={<Link href="/admin/entries" className="font-mono text-[10px] uppercase tracking-widest text-ember">All →</Link>}>
          {top.length === 0 ? <p className="text-sm text-muted-foreground">No entries yet.</p> : (
            <ol className="space-y-2 text-sm">
              {top.map((t, i) => {
                const units = t._sum.quantity ?? 0;
                return (
                  <li key={t.email} className="flex justify-between gap-3">
                    <span className="truncate">{i + 1}. {t.email}</span>
                    <span className="font-mono">{units.toLocaleString()} <span className="text-muted-foreground">({totals?.total ? ((units / totals.total) * 100).toFixed(1) : 0}%)</span></span>
                  </li>
                );
              })}
            </ol>
          )}
        </Card>

        <Card title="Recent orders" right={<Link href="/admin/orders" className="font-mono text-[10px] uppercase tracking-widest text-ember">All →</Link>}>
          <ul className="space-y-2 text-sm">
            {recentOrders.map((o) => (
              <li key={o.id} className="flex justify-between gap-3">
                <span className="truncate"><Pill tone={o.status === "PAID" || o.status === "FULFILLED" ? "green" : o.status === "PENDING" ? "amber" : "red"}>{o.status}</Pill> {o.email}</span>
                <span className="font-mono">{money(o.totalCents)}</span>
              </li>
            ))}
            {recentOrders.length === 0 && <li className="text-muted-foreground">No orders yet.</li>}
          </ul>
        </Card>

        <Card title="Stock & activity">
          <p className="mb-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Low stock (≤10)</p>
          {lowStock.length === 0 ? <p className="mb-4 text-sm text-muted-foreground">All stocked.</p> : (
            <ul className="mb-4 space-y-1 text-sm">{lowStock.map((p) => <li key={p.id}><Link className="hover:text-ember" href={`/admin/products/${p.id}`}>{p.name}</Link> — {p.inventory}</li>)}</ul>
          )}
          <p className="mb-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Recent admin activity</p>
          <ul className="space-y-1 text-xs text-muted-foreground">
            {audit.map((a) => <li key={a.id}><span className="text-foreground">{a.action}</span> · {a.actorEmail.split("@")[0]} · {fmtDate(a.createdAt)}</li>)}
            {audit.length === 0 && <li>Nothing yet.</li>}
          </ul>
        </Card>
      </div>
    </>
  );
}
