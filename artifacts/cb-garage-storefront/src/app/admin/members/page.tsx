import { prisma } from "@/lib/prisma";
import { money } from "@/lib/utils";
import { creditMember, runMonthlyCredits, savePlan, setMembershipStatus } from "../actions/people";
import { Submit } from "@/components/admin/controls";
import { AdminTitle, Card, Field, Flash, Pill, Table, adminInput, fmtDate } from "@/components/admin/ui";

export const metadata = { title: "Memberships" };

export default async function MembersPage({ searchParams }: { searchParams: Promise<{ ok?: string; err?: string }> }) {
  const sp = await searchParams;
  const [plans, members] = await Promise.all([
    prisma.membershipPlan.findMany({ orderBy: { priceCents: "asc" }, include: { _count: { select: { memberships: true } } } }),
    prisma.membership.findMany({ orderBy: { startedAt: "desc" }, include: { user: true, plan: true } }),
  ]);
  const cutoff = new Date();
  cutoff.setMonth(cutoff.getMonth() - 1);
  const due = members.filter((m) => m.status === "active" && (!m.lastCreditedAt || m.lastCreditedAt <= cutoff)).length;

  return (
    <>
      <AdminTitle
        title="Memberships"
        sub="Tiers grant monthly entries and a personal multiplier on purchases. Buying a tier credits the first month instantly; renewals are credited here."
        actions={
          <form action={runMonthlyCredits}>
            <input type="hidden" name="returnTo" value="/admin/members" />
            <Submit confirm={`Credit monthly entries to ${due} due member(s)?`}>Run monthly credits ({due} due)</Submit>
          </form>
        }
      />
      <Flash ok={sp.ok} err={sp.err} />

      <div className="grid gap-4 lg:grid-cols-2">
        {plans.map((p) => (
          <Card key={p.id} title={`${p.name} · ${p._count.memberships} member(s)`}>
            <form action={savePlan} className="grid grid-cols-2 gap-3 md:grid-cols-4">
              <input type="hidden" name="id" value={p.id} />
              <input type="hidden" name="returnTo" value="/admin/members" />
              <Field label="Plan name" className="col-span-2"><input name="name" required defaultValue={p.name} className={adminInput} /></Field>
              <Field label="Colour" className="col-span-2"><input name="color" type="color" defaultValue={p.color} className={`${adminInput} h-10 p-1`} /></Field>
              <Field label="Price (USD)"><input name="price" type="number" step="0.01" min="0.01" defaultValue={(p.priceCents / 100).toFixed(2)} className={adminInput} /></Field>
              <Field label="Entries / mo"><input name="monthlyEntries" type="number" min={0} defaultValue={p.monthlyEntries} className={adminInput} /></Field>
              <Field label="Multiplier"><input name="multiplier" type="number" step="0.05" min={1} max={10} defaultValue={p.multiplier} className={adminInput} /></Field>
              <Field label="Discount %"><input name="discountPercent" type="number" min={0} max={100} defaultValue={p.discountPercent} className={adminInput} /></Field>
              <Field label="Perks (one per line)" className="col-span-2 md:col-span-4"><textarea name="perks" rows={4} defaultValue={p.perks.join("\n")} className={adminInput} /></Field>
              <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="active" defaultChecked={p.active} /> Active</label>
              <div className="col-span-2 md:col-span-3"><Submit variant="ghost">Save plan</Submit></div>
            </form>
          </Card>
        ))}
      </div>

      <Card title="Members" className="mt-6">
        <Table head={["Member", "Plan", "Status", "Last credit", "Renews", ""]} empty={members.length === 0 ? "No members yet — buy a tier on /members while signed in as a customer." : undefined}>
          {members.map((m) => (
            <tr key={m.id}>
              <td className="px-2 py-3"><span className="block">{m.user.name ?? "—"}</span><span className="font-mono text-xs text-muted-foreground">{m.user.email}</span></td>
              <td className="px-2 py-3">{m.plan.name} <span className="font-mono text-xs text-muted-foreground">{m.plan.monthlyEntries}/mo · {m.plan.multiplier}x · {money(m.plan.priceCents)}</span></td>
              <td className="px-2 py-3"><Pill tone={m.status === "active" ? "green" : "red"}>{m.status}</Pill></td>
              <td className="px-2 py-3 font-mono text-xs">{fmtDate(m.lastCreditedAt)}</td>
              <td className="px-2 py-3 font-mono text-xs">{fmtDate(m.renewsAt)}</td>
              <td className="px-2 py-3">
                <div className="flex justify-end gap-2">
                  {m.status === "active" && <form action={creditMember}><input type="hidden" name="id" value={m.id} /><input type="hidden" name="returnTo" value="/admin/members" /><Submit variant="ghost" confirm="Credit this member's monthly entries now?">Credit now</Submit></form>}
                  <form action={setMembershipStatus}><input type="hidden" name="id" value={m.id} /><input type="hidden" name="status" value={m.status === "active" ? "cancelled" : "active"} /><input type="hidden" name="returnTo" value="/admin/members" /><Submit variant={m.status === "active" ? "danger" : "ghost"}>{m.status === "active" ? "Cancel" : "Reactivate"}</Submit></form>
                </div>
              </td>
            </tr>
          ))}
        </Table>
      </Card>
    </>
  );
}
