import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { SOURCE_LABELS, isGiveawayOpen } from "@/lib/entries";
import { MAX_ALTERNATES, activeWinner, eligibleLedger, publicName } from "@/lib/draw";
import { confirmWinner, executeDraw, forfeitWinner, voidDraw } from "../actions/draw";
import { Submit } from "@/components/admin/controls";
import { AdminTitle, Card, Field, Flash, LinkBtn, Pill, Stat, adminInput, fmtDate } from "@/components/admin/ui";

export const metadata = { title: "Winner draw" };

type SP = { g?: string; ok?: string; err?: string };

export default async function DrawPage({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const giveaways = await prisma.giveaway.findMany({ where: { status: { not: "DRAFT" } }, orderBy: { startsAt: "desc" } });
  const giveaway = giveaways.find((g) => g.id === sp.g) ?? giveaways.find((g) => g.status === "ACTIVE") ?? giveaways[0];
  if (!giveaway) {
    return (
      <>
        <AdminTitle title="Winner draw" />
        <p className="text-muted-foreground">Activate a giveaway first (drafts cannot be drawn).</p>
      </>
    );
  }

  const [draw, history, pendingAmoe, preview] = await Promise.all([
    prisma.draw.findFirst({ where: { giveawayId: giveaway.id, status: "COMPLETED" }, include: { winners: { orderBy: { rank: "asc" } } } }),
    prisma.draw.findMany({ where: { giveawayId: giveaway.id, status: "VOIDED" }, orderBy: { drawnAt: "desc" } }),
    prisma.amoeRequest.count({ where: { giveawayId: giveaway.id, status: "pending" } }),
    eligibleLedger(giveaway.id, { excludeStaff: true, extraExcluded: [] }),
  ]);
  const returnTo = `/admin/draw?g=${giveaway.id}`;
  const stillOpen = isGiveawayOpen(giveaway);
  const live = draw ? activeWinner(draw.winners) : null;

  return (
    <>
      <AdminTitle
        title="Winner draw"
        sub="Selects a winner at random from the unified ledger (paid + free). Every entry unit is one ticket — more entries, more tickets, equal treatment for free entries."
        actions={draw && <LinkBtn download href={`/api/admin/export-draw?drawId=${draw.id}`}>Export draw record</LinkBtn>}
      />
      <Flash ok={sp.ok} err={sp.err} />

      <form method="get" className="mb-6 flex items-end gap-3">
        <Field label="Giveaway">
          <select name="g" defaultValue={giveaway.id} className={adminInput}>
            {giveaways.map((g) => <option key={g.id} value={g.id}>{g.code} · {g.title} · {g.status}</option>)}
          </select>
        </Field>
        <button className="border border-border px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] hover:border-ember hover:text-ember">Switch</button>
      </form>

      {!draw && (
        <>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <Stat label="Eligible tickets" value={preview.totalTickets.toLocaleString()} accent hint="Live entries, staff excluded" />
            <Stat label="Participants" value={preview.participants} />
            <Stat label="Staff units excluded" value={preview.excludedUnits} hint="Admin accounts by default" />
            <Stat label="Pending free entries" value={pendingAmoe} hint={pendingAmoe ? "Review before drawing" : "None waiting"} />
          </div>

          <Card title="Pre-draw checklist" className="mt-6">
            <ul className="space-y-2 text-sm">
              <li>{giveaway.status === "ACTIVE" || giveaway.status === "CLOSED" ? "✓" : "✗"} Giveaway status: <strong>{giveaway.status}</strong></li>
              <li>{stillOpen ? "⚠" : "✓"} Entry window {stillOpen ? <>is <strong>still open</strong> (ends {fmtDate(giveaway.endsAt)}). Drawing now closes entries immediately.</> : <>closed {fmtDate(giveaway.endsAt)}.</>}</li>
              <li>{pendingAmoe ? "⚠" : "✓"} Mail-in free entries: {pendingAmoe ? <Link className="text-ember underline" href="/admin/amoe">{pendingAmoe} pending — process them first</Link> : "all processed"}</li>
              <li>{preview.totalTickets > 0 ? "✓" : "✗"} Ledger has eligible tickets ({preview.totalTickets.toLocaleString()}) · ledger fingerprint <code className="font-mono text-xs">{preview.ledgerHash.slice(0, 16)}…</code></li>
              <li>ℹ For an official contest, export the tickets CSV and have your independent third party confirm — this tool keeps a full audit record either way.</li>
            </ul>
          </Card>

          {giveaway.status === "DRAWN" ? (
            <p className="mt-6 text-muted-foreground">This giveaway is marked DRAWN but has no active draw record.</p>
          ) : (
            <Card title="Run the draw" className="mt-6">
              <form action={executeDraw} className="grid gap-4 md:grid-cols-2">
                <input type="hidden" name="giveawayId" value={giveaway.id} />
                <input type="hidden" name="returnTo" value={returnTo} />
                <Field label="Alternates (backup winners)" hint="Used in order if the winner forfeits or fails the skill question.">
                  <select name="alternates" defaultValue={2} className={adminInput}>
                    {Array.from({ length: MAX_ALTERNATES + 1 }, (_, i) => <option key={i} value={i}>{i}</option>)}
                  </select>
                </Field>
                <Field label="Also exclude e-mails" hint="Staff, family or disqualified entrants — comma or newline separated.">
                  <textarea name="excluded" rows={2} className={adminInput} />
                </Field>
                <label className="flex items-center gap-2 text-sm md:col-span-2">
                  <input type="checkbox" name="excludeStaff" defaultChecked /> Exclude admin / staff accounts
                </label>
                <Field label="Notes (saved on the draw record)" className="md:col-span-2"><input name="notes" className={adminInput} /></Field>
                <Field label={`Type ${giveaway.code} to confirm`}>
                  <input name="confirmCode" required autoComplete="off" placeholder={giveaway.code} className={adminInput} />
                </Field>
                <div className="flex items-end">
                  <Submit confirm="Run the draw now? This closes the giveaway and freezes the ledger.">Draw winner</Submit>
                </div>
              </form>
            </Card>
          )}
        </>
      )}

      {draw && (
        <>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <Stat label="Tickets in draw" value={draw.totalTickets.toLocaleString()} accent />
            <Stat label="Participants" value={draw.eligibleParticipants} />
            <Stat label="Drawn" value={fmtDate(draw.drawnAt)} hint={`by ${draw.drawnBy}`} />
            <Stat label="Ledger" value={<span className="font-mono text-lg">{draw.ledgerHash.slice(0, 10)}…</span>} hint="SHA-256 fingerprint of eligible entries" />
          </div>

          <div className="mt-6 space-y-4">
            {draw.winners.map((w) => {
              const isLive = live?.id === w.id;
              const odds = draw.totalTickets ? ((w.entryCount / draw.totalTickets) * 100).toFixed(2) : "0";
              return (
                <Card key={w.id} className={isLive ? "border-ember" : w.status === "FORFEITED" ? "opacity-60" : ""}>
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <Pill tone={w.rank === 0 ? "ember" : "grey"}>{w.rank === 0 ? "Winner" : `Alternate ${w.rank}`}</Pill>
                        <Pill tone={w.status === "CONFIRMED" ? "green" : w.status === "FORFEITED" ? "red" : "amber"}>{w.status}</Pill>
                        {isLive && w.status === "SELECTED" && <Pill tone="amber">Awaiting skill question</Pill>}
                      </div>
                      <p className="font-display mt-2 text-3xl">{w.fullName || w.email}</p>
                      <p className="font-mono text-xs text-muted-foreground">{w.email}</p>
                      <p className="mt-2 text-sm text-muted-foreground">
                        Ticket <strong className="text-foreground">#{w.ticketNumber.toLocaleString()}</strong> · won via {SOURCE_LABELS[w.source]} entry · holds {w.entryCount.toLocaleString()} ticket(s) ({odds}% chance)
                      </p>
                      {w.notes && <p className="mt-1 text-xs text-red-300">{w.notes}</p>}
                    </div>
                    {isLive && w.status === "SELECTED" && (
                      <div className="grid gap-4 md:w-[380px]">
                        <form action={confirmWinner} className="space-y-3 border border-border p-3">
                          <input type="hidden" name="winnerId" value={w.id} />
                          <input type="hidden" name="returnTo" value={returnTo} />
                          <p className="text-xs text-muted-foreground">Skill-testing question: <strong className="text-foreground">{giveaway.skillQuestion}</strong> (answer: {giveaway.skillAnswer})</p>
                          <Field label="Town / region for the winners page"><input name="town" className={adminInput} placeholder="e.g. Gander, NL" /></Field>
                          <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="skillPassed" value="yes" required /> Answered correctly, unassisted</label>
                          <Submit>Confirm winner</Submit>
                        </form>
                        <form action={forfeitWinner} className="space-y-3 border border-border p-3">
                          <input type="hidden" name="winnerId" value={w.id} />
                          <input type="hidden" name="returnTo" value={returnTo} />
                          <Field label="Forfeit reason"><input name="reason" required minLength={3} className={adminInput} placeholder="unreachable / ineligible / failed question" /></Field>
                          <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="skillFailed" value="yes" /> Failed skill-testing question</label>
                          <Submit variant="danger" confirm="Forfeit this winner and move to the next alternate?">Forfeit → next alternate</Submit>
                        </form>
                      </div>
                    )}
                    {w.status === "CONFIRMED" && (
                      <form action={forfeitWinner} className="flex gap-2">
                        <input type="hidden" name="winnerId" value={w.id} />
                        <input type="hidden" name="returnTo" value={returnTo} />
                        <input name="reason" required minLength={3} placeholder="reason" aria-label="Forfeit reason" className={`${adminInput} w-40`} />
                        <Submit variant="danger" confirm="Revoke the confirmed winner?">Revoke</Submit>
                      </form>
                    )}
                  </div>
                  {w.status === "CONFIRMED" && (
                    <p className="mt-3 border-l-2 border-emerald-500 bg-emerald-500/10 px-3 py-2 text-sm">
                      Published on /giveaway as <strong>{publicName(w.fullName, w.email)}</strong>{giveaway.winnerTown ? ` · ${giveaway.winnerTown}` : ""}.
                    </p>
                  )}
                </Card>
              );
            })}
          </div>

          <Card title="Audit record" className="mt-6">
            <dl className="grid gap-3 text-sm md:grid-cols-2">
              <div><dt className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Method</dt><dd>{draw.method}</dd></div>
              <div><dt className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Ledger SHA-256</dt><dd className="break-all font-mono text-xs">{draw.ledgerHash}</dd></div>
              <div><dt className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Excluded e-mails</dt><dd className="break-all text-xs">{draw.excludedEmails.join(", ") || "none"}</dd></div>
              <div><dt className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Notes</dt><dd>{draw.notes || "—"}</dd></div>
            </dl>
            <form action={voidDraw} className="mt-5 flex flex-wrap items-end gap-3 border-t border-border pt-4">
              <input type="hidden" name="drawId" value={draw.id} />
              <input type="hidden" name="returnTo" value={returnTo} />
              <Field label="Void this draw and redraw" className="min-w-[260px] flex-1"><input name="reason" required minLength={5} className={adminInput} placeholder="Reason (kept in the audit log)" /></Field>
              <Submit variant="danger" confirm="Void the draw? The giveaway returns to CLOSED so you can redraw.">Void draw</Submit>
            </form>
          </Card>
        </>
      )}

      {history.length > 0 && (
        <Card title="Voided draws" className="mt-6">
          <ul className="space-y-2 text-sm text-muted-foreground">
            {history.map((h) => <li key={h.id}>{fmtDate(h.drawnAt)} · {h.totalTickets.toLocaleString()} tickets · {h.voidReason} · <a className="text-ember underline" href={`/api/admin/export-draw?drawId=${h.id}`}>record</a></li>)}
          </ul>
        </Card>
      )}
    </>
  );
}
