import Link from "next/link";
import { EntrySource, Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { SOURCE_LABELS, isFreeSource, ledgerTotals } from "@/lib/entries";
import { adjustEntries, restoreEntry, voidEntry } from "../actions/entries";
import { Submit } from "@/components/admin/controls";
import { AdminTitle, Card, Field, Flash, LinkBtn, Pill, Stat, Table, adminInput, fmtDate } from "@/components/admin/ui";

export const metadata = { title: "Entries ledger" };
const PAGE = 40;

type SP = { g?: string; source?: string; q?: string; status?: string; view?: string; page?: string; ok?: string; err?: string };

export default async function EntriesPage({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const giveaways = await prisma.giveaway.findMany({ orderBy: { startsAt: "desc" } });
  const giveaway =
    giveaways.find((g) => g.id === sp.g) ?? giveaways.find((g) => g.status === "ACTIVE") ?? giveaways[0];

  if (!giveaway) {
    return (
      <>
        <AdminTitle title="Entries ledger" />
        <p className="text-muted-foreground">Create a giveaway first.</p>
      </>
    );
  }

  const view = sp.view === "participants" ? "participants" : "ledger";
  const status = sp.status === "voided" || sp.status === "all" ? sp.status : "live";
  const source = sp.source && sp.source in EntrySource ? (sp.source as EntrySource) : undefined;
  const q = (sp.q ?? "").trim();
  const page = Math.max(1, Number.parseInt(sp.page ?? "1", 10) || 1);

  const where: Prisma.EntryWhereInput = {
    giveawayId: giveaway.id,
    ...(status === "live" ? { voidedAt: null } : status === "voided" ? { voidedAt: { not: null } } : {}),
    ...(source ? { source } : {}),
    ...(q ? { OR: [{ email: { contains: q, mode: "insensitive" } }, { fullName: { contains: q, mode: "insensitive" } }, { note: { contains: q, mode: "insensitive" } }] } : {}),
  };

  const [totals, voided, frozenDraw, count] = await Promise.all([
    ledgerTotals(giveaway.id),
    prisma.entry.aggregate({ where: { giveawayId: giveaway.id, voidedAt: { not: null } }, _sum: { quantity: true } }),
    prisma.draw.findFirst({ where: { giveawayId: giveaway.id, status: "COMPLETED" } }),
    prisma.entry.count({ where }),
  ]);

  const rows =
    view === "ledger"
      ? await prisma.entry.findMany({ where, orderBy: [{ createdAt: "desc" }, { id: "desc" }], skip: (page - 1) * PAGE, take: PAGE })
      : [];

  const people =
    view === "participants"
      ? await prisma.entry.groupBy({
          by: ["email"],
          where: { ...where, voidedAt: null },
          _sum: { quantity: true },
          _count: true,
          orderBy: { _sum: { quantity: "desc" } },
          take: 100,
        })
      : [];
  const freeByEmail = new Map<string, number>();
  if (view === "participants") {
    const free = await prisma.entry.groupBy({
      by: ["email"],
      where: { giveawayId: giveaway.id, voidedAt: null, source: { in: ["AMOE_FORM", "AMOE_MAIL"] } },
      _sum: { quantity: true },
    });
    for (const f of free) freeByEmail.set(f.email, f._sum.quantity ?? 0);
  }

  const base = new URLSearchParams();
  base.set("g", giveaway.id);
  if (source) base.set("source", source);
  if (q) base.set("q", q);
  if (status !== "live") base.set("status", status);
  base.set("view", view);
  const returnTo = `/admin/entries?${base.toString()}${page > 1 ? `&page=${page}` : ""}`;
  const pages = Math.max(1, Math.ceil(count / PAGE));
  const link = (p: number) => `/admin/entries?${base.toString()}&page=${p}`;

  return (
    <>
      <AdminTitle
        title="Entries ledger"
        sub="Paid purchases, quick packs, memberships, free AMOE and manual adjustments all live in one ledger. Everything here feeds the draw."
        actions={
          <>
            <LinkBtn download href={`/api/admin/export-entries?giveawayId=${giveaway.id}`}>Export tickets CSV</LinkBtn>
            <LinkBtn download href={`/api/admin/export-entries?giveawayId=${giveaway.id}&format=ledger`}>Export ledger CSV</LinkBtn>
          </>
        }
      />
      <Flash ok={sp.ok} err={sp.err} />

      <form className="mb-6 flex flex-wrap items-end gap-3" method="get">
        <Field label="Giveaway">
          <select name="g" defaultValue={giveaway.id} className={adminInput}>
            {giveaways.map((g) => <option key={g.id} value={g.id}>{g.code} · {g.status}</option>)}
          </select>
        </Field>
        <Field label="Source">
          <select name="source" defaultValue={source ?? ""} className={adminInput}>
            <option value="">All sources</option>
            {Object.entries(SOURCE_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
        </Field>
        <Field label="Status">
          <select name="status" defaultValue={status} className={adminInput}>
            <option value="live">Live</option>
            <option value="voided">Voided</option>
            <option value="all">All</option>
          </select>
        </Field>
        <Field label="Search" className="min-w-[200px] flex-1">
          <input name="q" defaultValue={q} placeholder="email, name or note" className={adminInput} />
        </Field>
        <input type="hidden" name="view" value={view} />
        <button className="border border-border px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] hover:border-ember hover:text-ember">Filter</button>
      </form>

      {frozenDraw && (
        <p className="mb-6 border-l-2 border-ember bg-ember/10 px-4 py-3 text-sm">
          Ledger is <strong>frozen</strong> — a draw is on record for {giveaway.code}. Void the draw to edit entries.
        </p>
      )}

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        <Stat label="Live units" value={totals.total.toLocaleString()} accent />
        <Stat label="Paid" value={totals.paid.toLocaleString()} />
        <Stat label="Free AMOE" value={totals.free.toLocaleString()} />
        <Stat label="Participants" value={totals.participants} />
        <Stat label="Voided" value={(voided._sum.quantity ?? 0).toLocaleString()} />
      </div>

      {!frozenDraw && (
        <details className="mt-6 border border-border bg-card">
          <summary className="cursor-pointer px-5 py-3 font-mono text-[11px] uppercase tracking-[0.2em] text-ember">+ Add manual entries (comps, make-goods, corrections)</summary>
          <form action={adjustEntries} className="grid gap-3 border-t border-border p-5 md:grid-cols-5">
            <input type="hidden" name="giveawayId" value={giveaway.id} />
            <input type="hidden" name="returnTo" value={returnTo} />
            <Field label="E-mail"><input name="email" type="email" required className={adminInput} /></Field>
            <Field label="Full name"><input name="fullName" className={adminInput} /></Field>
            <Field label="Entries"><input name="quantity" type="number" min={1} max={100000} defaultValue={1} required className={adminInput} /></Field>
            <Field label="Reason (audited)"><input name="note" required minLength={3} className={adminInput} /></Field>
            <div className="flex items-end"><Submit>Add entries</Submit></div>
          </form>
        </details>
      )}

      <div className="mt-6 flex gap-2">
        <Link href={`/admin/entries?${new URLSearchParams({ g: giveaway.id, view: "ledger" })}`} className={`border px-3 py-1.5 font-mono text-[11px] uppercase tracking-widest ${view === "ledger" ? "border-ember text-ember" : "border-border text-muted-foreground"}`}>Ledger</Link>
        <Link href={`/admin/entries?${new URLSearchParams({ g: giveaway.id, view: "participants" })}`} className={`border px-3 py-1.5 font-mono text-[11px] uppercase tracking-widest ${view === "participants" ? "border-ember text-ember" : "border-border text-muted-foreground"}`}>Participants &amp; odds</Link>
      </div>

      <Card className="mt-3">
        {view === "ledger" ? (
          <>
            <Table head={["When (NST)", "Entrant", "Source", "Units", "Detail", ""]} empty={rows.length === 0 ? "No ledger rows match." : undefined}>
              {rows.map((e) => (
                <tr key={e.id} className={e.voidedAt ? "opacity-50" : ""}>
                  <td className="whitespace-nowrap px-2 py-3 font-mono text-xs">{fmtDate(e.createdAt)}</td>
                  <td className="px-2 py-3"><span className="block">{e.fullName || "—"}</span><span className="font-mono text-xs text-muted-foreground">{e.email}</span></td>
                  <td className="px-2 py-3"><Pill tone={isFreeSource(e.source) ? "green" : e.source === "ADMIN_ADJUST" ? "amber" : "ember"}>{SOURCE_LABELS[e.source]}</Pill></td>
                  <td className="px-2 py-3 font-mono">{e.quantity.toLocaleString()}</td>
                  <td className="max-w-[320px] px-2 py-3 text-xs text-muted-foreground">
                    {e.note}
                    {e.orderId && <> · <Link className="text-ember underline" href={`/admin/orders?q=${e.orderId}`}>order {e.orderId.slice(-6)}</Link></>}
                    {e.voidedAt && <span className="block text-red-300">VOIDED {fmtDate(e.voidedAt)}: {e.voidReason}</span>}
                  </td>
                  <td className="px-2 py-3 text-right">
                    {!frozenDraw && (e.voidedAt ? (
                      <form action={restoreEntry}><input type="hidden" name="id" value={e.id} /><input type="hidden" name="returnTo" value={returnTo} /><Submit variant="ghost">Restore</Submit></form>
                    ) : (
                      <form action={voidEntry} className="flex items-center justify-end gap-2">
                        <input type="hidden" name="id" value={e.id} /><input type="hidden" name="returnTo" value={returnTo} />
                        <input name="reason" required minLength={3} placeholder="reason" aria-label="Void reason" className={`${adminInput} w-28`} />
                        <Submit variant="danger" confirm="Void these entries? They will be excluded from the draw.">Void</Submit>
                      </form>
                    ))}
                  </td>
                </tr>
              ))}
            </Table>
            <div className="mt-4 flex items-center justify-between font-mono text-xs text-muted-foreground">
              <span>{count.toLocaleString()} row(s) · page {page}/{pages}</span>
              <span className="flex gap-3">
                {page > 1 && <Link className="text-ember" href={link(page - 1)}>← Prev</Link>}
                {page < pages && <Link className="text-ember" href={link(page + 1)}>Next →</Link>}
              </span>
            </div>
          </>
        ) : (
          <Table head={["#", "Entrant", "Total units", "Free units", "Win chance"]} empty={people.length === 0 ? "No participants." : undefined}>
            {people.map((p, i) => {
              const units = p._sum.quantity ?? 0;
              return (
                <tr key={p.email}>
                  <td className="px-2 py-3 font-mono text-xs">{i + 1}</td>
                  <td className="px-2 py-3 font-mono text-xs">{p.email}</td>
                  <td className="px-2 py-3 font-mono">{units.toLocaleString()}</td>
                  <td className="px-2 py-3 font-mono">{(freeByEmail.get(p.email) ?? 0).toLocaleString()}</td>
                  <td className="px-2 py-3 font-mono">{totals.total ? ((units / totals.total) * 100).toFixed(2) : "0"}%</td>
                </tr>
              );
            })}
          </Table>
        )}
      </Card>
    </>
  );
}
