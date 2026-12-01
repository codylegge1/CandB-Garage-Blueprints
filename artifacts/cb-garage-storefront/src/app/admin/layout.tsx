import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { AdminNav } from "@/components/admin/controls";

export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const session = await requireAdmin();
  if (!session) redirect("/account/login?callbackUrl=/admin");

  const [pendingAmoe, pendingOrders] = await Promise.all([
    prisma.amoeRequest.count({ where: { status: "pending" } }),
    prisma.order.count({ where: { status: "PAID" } }),
  ]);

  const items = [
    { href: "/admin", label: "Overview" },
    { href: "/admin/entries", label: "Entries ledger" },
    { href: "/admin/draw", label: "Winner draw" },
    { href: "/admin/giveaways", label: "Giveaways" },
    { href: "/admin/amoe", label: "Free entries (AMOE)", badge: pendingAmoe },
    { href: "/admin/orders", label: "Orders", badge: pendingOrders },
    { href: "/admin/products", label: "Products" },
    { href: "/admin/members", label: "Memberships" },
    { href: "/admin/customers", label: "Customers" },
    { href: "/admin/activity", label: "Audit log" },
    { href: "/admin/settings", label: "Settings" },
  ];

  return (
    <div className="mx-auto grid max-w-[1400px] gap-8 px-5 pb-20 pt-10 lg:grid-cols-[220px_1fr]">
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.25em] text-ember">Control room</p>
        <AdminNav items={items} />
        <p className="mt-6 hidden font-mono text-[10px] text-muted-foreground lg:block">{session.user.email}</p>
      </aside>
      <div className="min-w-0">{children}</div>
    </div>
  );
}
