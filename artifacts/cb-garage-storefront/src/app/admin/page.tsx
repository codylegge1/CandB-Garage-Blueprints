import Link from "next/link";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getActiveGiveaway } from "@/lib/catalog";
import { PageHero } from "@/components/ui-bits";
import { money } from "@/lib/utils";
import { btnCls } from "@/lib/styles";

export default async function AdminPage() {
  const session = await requireAdmin();
  if (!session) redirect("/account/login");

  const [products, orders, giveaway, entrySum, amoePending, memberships] = await Promise.all([
    prisma.product.count(),
    prisma.order.findMany({ orderBy: { createdAt: "desc" }, take: 10, include: { items: true } }),
    getActiveGiveaway(),
    prisma.entry.aggregate({ _sum: { quantity: true }, _count: true }),
    prisma.amoeRequest.count({ where: { status: "pending" } }),
    prisma.membership.count({ where: { status: "active" } }),
  ]);

  return (
    <>
      <PageHero eyebrow="Admin" title="Shop control" sub={`Signed in as ${session.user.email}`} />
      <div className="mx-auto max-w-7xl px-5 py-12">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Stat label="Products" value={String(products)} />
          <Stat label="Entry units" value={String(entrySum._sum.quantity ?? 0)} />
          <Stat label="Ledger rows" value={String(entrySum._count)} />
          <Stat label="Active memberships" value={String(memberships)} />
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/admin/products" className={btnCls("ember")}>
            Products
          </Link>
          <Link href="/admin/orders" className={btnCls("ghost")}>
            Orders
          </Link>
          <Link href="/admin/giveaways" className={btnCls("ghost")}>
            Giveaways
          </Link>
          <Link href="/admin/amoe" className={btnCls("ghost")}>
            AMOE ({amoePending} pending)
          </Link>
          <a href="/api/admin/export-entries" className={btnCls("ink")}>
            Export all entries (paid+free CSV)
          </a>
        </div>

        {giveaway && (
          <div className="mt-10 border border-border bg-card p-6">
            <p className="font-mono text-[10px] uppercase tracking-widest text-ember">Active giveaway</p>
            <p className="font-display mt-2 text-4xl">
              {giveaway.code} · {giveaway.title}
            </p>
            <p className="text-muted-foreground">
              Multiplier {giveaway.multiplier}X · ends {giveaway.endsAt.toISOString()}
            </p>
          </div>
        )}

        <h2 className="font-display mt-12 text-4xl">Recent orders</h2>
        <ul className="mt-4 divide-y divide-border">
          {orders.map((o) => (
            <li key={o.id} className="flex justify-between gap-4 py-3 text-sm">
              <span>
                {o.status} · {o.email} · {o.items.length} items
              </span>
              <span className="font-mono">{money(o.totalCents)}</span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="border border-border bg-card p-5">
      <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{label}</p>
      <p className="font-display text-4xl">{value}</p>
    </div>
  );
}
