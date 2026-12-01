import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { money } from "@/lib/utils";
import { setUserRole } from "../actions/people";
import { Submit } from "@/components/admin/controls";
import { AdminTitle, Card, Field, Flash, LinkBtn, Pill, Table, adminInput, fmtDate } from "@/components/admin/ui";

export const metadata = { title: "Customers" };

export default async function CustomersPage({ searchParams }: { searchParams: Promise<{ q?: string; ok?: string; err?: string }> }) {
  const sp = await searchParams;
  const session = await requireAdmin();
  const q = (sp.q ?? "").trim();
  const users = await prisma.user.findMany({
    where: q ? { OR: [{ email: { contains: q, mode: "insensitive" } }, { name: { contains: q, mode: "insensitive" } }] } : {},
    orderBy: { createdAt: "desc" },
    take: 200,
    include: { membership: { include: { plan: true } }, orders: { where: { status: { in: ["PAID", "FULFILLED"] } } } },
  });
  const units = await prisma.entry.groupBy({ by: ["email"], where: { voidedAt: null }, _sum: { quantity: true } });
  const unitMap = new Map(units.map((u) => [u.email.toLowerCase(), u._sum.quantity ?? 0]));
  const returnTo = `/admin/customers${q ? `?q=${encodeURIComponent(q)}` : ""}`;

  return (
    <>
      <AdminTitle title="Customers" sub="Accounts, spend, entry totals (across all giveaways) and admin access." />
      <Flash ok={sp.ok} err={sp.err} />
      <form className="mb-6 flex flex-wrap items-end gap-3">
        <Field label="Search" className="min-w-0 flex-1 sm:min-w-[260px] sm:flex-none"><input name="q" defaultValue={q} className={adminInput} /></Field>
        <button className="border border-border px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] hover:border-ember hover:text-ember">Search</button>
      </form>
      <Card>
        <Table head={["Account", "Role", "Joined", "Spend", "Entries", "Membership", ""]} empty={users.length === 0 ? "No accounts." : undefined}>
          {users.map((u) => (
            <tr key={u.id}>
              <td className="px-2 py-3"><span className="block">{u.name ?? "—"}</span><span className="font-mono text-xs text-muted-foreground">{u.email}</span></td>
              <td className="px-2 py-3"><Pill tone={u.role === "ADMIN" ? "ember" : "grey"}>{u.role}</Pill></td>
              <td className="px-2 py-3 font-mono text-xs">{fmtDate(u.createdAt)}</td>
              <td className="px-2 py-3 font-mono">{money(u.orders.reduce((s, o) => s + o.totalCents, 0))}</td>
              <td className="px-2 py-3 font-mono"><a className="text-ember underline" href={`/admin/entries?q=${encodeURIComponent(u.email)}`}>{(unitMap.get(u.email.toLowerCase()) ?? 0).toLocaleString()}</a></td>
              <td className="px-2 py-3 text-xs">{u.membership ? `${u.membership.plan.name} (${u.membership.status})` : "—"}</td>
              <td className="px-2 py-3 text-right">
                {u.id !== session?.user.id && (
                  <form action={setUserRole}>
                    <input type="hidden" name="id" value={u.id} /><input type="hidden" name="role" value={u.role === "ADMIN" ? "CUSTOMER" : "ADMIN"} /><input type="hidden" name="returnTo" value={returnTo} />
                    <Submit variant="ghost" confirm={u.role === "ADMIN" ? "Remove admin access?" : "Grant full admin access to this account?"}>{u.role === "ADMIN" ? "Revoke admin" : "Make admin"}</Submit>
                  </form>
                )}
              </td>
            </tr>
          ))}
        </Table>
      </Card>
      <div className="mt-4"><LinkBtn href="/admin/entries?view=participants">Participants &amp; odds →</LinkBtn></div>
    </>
  );
}
