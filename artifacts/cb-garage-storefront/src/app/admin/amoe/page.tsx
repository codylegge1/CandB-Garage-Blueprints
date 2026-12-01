import { prisma } from "@/lib/prisma";
import { approveAmoe, logMailIn, rejectAmoe } from "../actions/entries";
import { Submit } from "@/components/admin/controls";
import { AdminTitle, Card, Field, Flash, Pill, Table, adminInput, fmtDate } from "@/components/admin/ui";

export const metadata = { title: "Free entries (AMOE)" };

export default async function AdminAmoePage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; ok?: string; err?: string }>;
}) {
  const sp = await searchParams;
  const status = ["pending", "approved", "rejected"].includes(sp.status ?? "") ? sp.status! : "pending";
  const [requests, counts, giveaway, address] = await Promise.all([
    prisma.amoeRequest.findMany({ where: { status }, orderBy: { createdAt: "desc" }, take: 100, include: { giveaway: true } }),
    prisma.amoeRequest.groupBy({ by: ["status"], _count: true }),
    prisma.giveaway.findFirst({ where: { status: "ACTIVE" } }),
    prisma.siteSetting.findUnique({ where: { key: "amoe_mail_address" } }),
  ]);
  const count = (s: string) => counts.find((c) => c.status === s)?._count ?? 0;
  const returnTo = `/admin/amoe?status=${status}`;

  return (
    <>
      <AdminTitle
        title="Free entries (AMOE)"
        sub="No-purchase-necessary entries. Online form entries are credited instantly; mail-ins are reviewed here. Each approved request credits the same ledger as paid entries — one entry, no multiplier."
      />
      <Flash ok={sp.ok} err={sp.err} />

      <div className="mb-6 flex gap-2">
        {(["pending", "approved", "rejected"] as const).map((s) => (
          <a key={s} href={`/admin/amoe?status=${s}`} className={`border px-3 py-1.5 font-mono text-[11px] uppercase tracking-widest ${status === s ? "border-ember text-ember" : "border-border text-muted-foreground"}`}>
            {s} ({count(s)})
          </a>
        ))}
      </div>

      {giveaway && (
        <details className="mb-6 border border-border bg-card">
          <summary className="cursor-pointer px-5 py-3 font-mono text-[11px] uppercase tracking-[0.2em] text-ember">+ Log a mail-in envelope that arrived (credits 1 free entry)</summary>
          <form action={logMailIn} className="grid gap-3 border-t border-border p-5 md:grid-cols-4">
            <input type="hidden" name="giveawayId" value={giveaway.id} />
            <input type="hidden" name="returnTo" value={returnTo} />
            <Field label="Full name"><input name="fullName" required className={adminInput} /></Field>
            <Field label="E-mail"><input name="email" type="email" required className={adminInput} /></Field>
            <div className="flex items-end md:col-span-2"><Submit>Log + credit</Submit></div>
          </form>
        </details>
      )}

      <Card>
        <Table head={["Received (NST)", "Entrant", "Method", "Giveaway", "Status", ""]} empty={requests.length === 0 ? `No ${status} requests.` : undefined}>
          {requests.map((r) => (
            <tr key={r.id}>
              <td className="whitespace-nowrap px-2 py-3 font-mono text-xs">{fmtDate(r.createdAt)}</td>
              <td className="px-2 py-3"><span className="block">{r.fullName}</span><span className="font-mono text-xs text-muted-foreground">{r.email}</span>{r.address1 && <span className="block text-xs text-muted-foreground">{[r.address1, r.city, r.region, r.postalCode].filter(Boolean).join(", ")}</span>}</td>
              <td className="px-2 py-3"><Pill tone="green">{r.method}</Pill></td>
              <td className="px-2 py-3 font-mono text-xs">{r.giveaway.code}</td>
              <td className="max-w-[240px] px-2 py-3 text-xs text-muted-foreground">{r.status}{r.notes ? ` — ${r.notes}` : ""}</td>
              <td className="px-2 py-3">
                {r.status === "pending" && (
                  <div className="flex flex-wrap items-center justify-end gap-2">
                    <form action={approveAmoe}><input type="hidden" name="id" value={r.id} /><input type="hidden" name="returnTo" value={returnTo} /><Submit>Approve + credit</Submit></form>
                    <form action={rejectAmoe} className="flex gap-2">
                      <input type="hidden" name="id" value={r.id} /><input type="hidden" name="returnTo" value={returnTo} />
                      <input name="reason" placeholder="reason" aria-label="Reject reason" className={`${adminInput} w-28`} />
                      <Submit variant="danger">Reject</Submit>
                    </form>
                  </div>
                )}
              </td>
            </tr>
          ))}
        </Table>
      </Card>
      <p className="mt-4 whitespace-pre-line font-mono text-xs text-muted-foreground">Mail-in address shown to the public:{"\n"}{address?.value ?? "(not set — add it under Settings)"}</p>
    </>
  );
}
