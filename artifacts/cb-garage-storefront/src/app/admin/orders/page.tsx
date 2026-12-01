import Link from "next/link";
import { OrderStatus, Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { money } from "@/lib/utils";
import { setOrderStatus } from "../actions/orders";
import { Submit } from "@/components/admin/controls";
import { AdminTitle, Card, Field, Flash, Pill, Stat, adminInput, fmtDate } from "@/components/admin/ui";

export const metadata = { title: "Orders" };

type SP = { status?: string; q?: string; ok?: string; err?: string };
const tone = (s: OrderStatus) => (s === "PAID" || s === "FULFILLED" ? "green" : s === "PENDING" ? "amber" : "red");

export default async function AdminOrdersPage({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const status = sp.status && sp.status in OrderStatus ? (sp.status as OrderStatus) : undefined;
  const q = (sp.q ?? "").trim();
  const where: Prisma.OrderWhereInput = {
    ...(status ? { status } : {}),
    ...(q ? { OR: [{ id: { contains: q } }, { email: { contains: q, mode: "insensitive" } }] } : {}),
  };
  const [orders, paid] = await Promise.all([
    prisma.order.findMany({ where, orderBy: { createdAt: "desc" }, take: 100, include: { items: true, entries: true } }),
    prisma.order.aggregate({ where: { status: { in: ["PAID", "FULFILLED"] } }, _sum: { totalCents: true }, _count: true }),
  ]);
  const returnTo = `/admin/orders?${new URLSearchParams({ ...(status ? { status } : {}), ...(q ? { q } : {}) })}`;

  return (
    <>
      <AdminTitle title="Orders" sub="Refunding or cancelling an order voids the entries it produced and returns stock — so a refunded purchase can never win." />
      <Flash ok={sp.ok} err={sp.err} />
      <div className="mb-6 grid gap-3 sm:grid-cols-3">
        <Stat label="Paid orders" value={paid._count} />
        <Stat label="Paid revenue" value={money(paid._sum.totalCents ?? 0)} />
        <Stat label="Showing" value={orders.length} />
      </div>
      <form className="mb-6 flex flex-wrap items-end gap-3">
        <Field label="Status">
          <select name="status" defaultValue={status ?? ""} className={adminInput}>
            <option value="">All</option>
            {Object.keys(OrderStatus).map((s) => <option key={s}>{s}</option>)}
          </select>
        </Field>
        <Field label="Order id / e-mail" className="min-w-[220px] flex-1"><input name="q" defaultValue={q} className={adminInput} /></Field>
        <button className="border border-border px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] hover:border-ember hover:text-ember">Filter</button>
      </form>

      <div className="space-y-4">
        {orders.map((o) => {
          const units = o.entries.filter((e) => !e.voidedAt).reduce((s, e) => s + e.quantity, 0);
          return (
            <Card key={o.id}>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Pill tone={tone(o.status)}>{o.status}</Pill>
                    {o.demoCheckout && <Pill tone="amber">Demo</Pill>}
                    <span className="font-mono text-xs text-muted-foreground">{o.id}</span>
                  </div>
                  <p className="mt-2 text-sm">{o.email} · <span className="font-mono">{money(o.totalCents)}</span> · {fmtDate(o.createdAt)}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{o.items.map((i) => `${i.quantity}× ${i.name} (${i.color}/${i.size})`).join(", ")}</p>
                  <p className="mt-1 font-mono text-xs text-ember">{units.toLocaleString()} live entry unit(s) from this order {o.entries.length > 0 && <Link className="underline" href={`/admin/entries?q=${encodeURIComponent(o.email)}`}>view ledger</Link>}</p>
                </div>
                <div className="flex flex-wrap items-end gap-2">
                  {o.status === "PENDING" && (
                    <form action={setOrderStatus}><input type="hidden" name="id" value={o.id} /><input type="hidden" name="to" value="PAID" /><input type="hidden" name="returnTo" value={returnTo} /><Submit confirm="Mark paid, decrement stock and credit entries?">Mark paid</Submit></form>
                  )}
                  {o.status === "PAID" && (
                    <form action={setOrderStatus}><input type="hidden" name="id" value={o.id} /><input type="hidden" name="to" value="FULFILLED" /><input type="hidden" name="returnTo" value={returnTo} /><Submit variant="ink">Mark fulfilled</Submit></form>
                  )}
                  {["PENDING", "PAID", "FULFILLED"].includes(o.status) && (
                    <form action={setOrderStatus} className="flex items-end gap-2">
                      <input type="hidden" name="id" value={o.id} /><input type="hidden" name="returnTo" value={returnTo} />
                      <input name="reason" placeholder="reason" aria-label="Reason" className={`${adminInput} w-28`} />
                      <button name="to" value={o.status === "PENDING" ? "CANCELLED" : "REFUNDED"} className="border border-red-500/60 px-3 py-2.5 font-mono text-[11px] uppercase tracking-widest text-red-400 hover:bg-red-500 hover:text-white">
                        {o.status === "PENDING" ? "Cancel" : "Refund + void entries"}
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </Card>
          );
        })}
        {orders.length === 0 && <p className="text-muted-foreground">No orders match.</p>}
      </div>
    </>
  );
}
