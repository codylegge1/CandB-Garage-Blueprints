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

  const groups = [
    {
      title: "Run",
      items: [
        { href: "/admin", label: "Overview" },
        { href: "/admin/entries", label: "Entries ledger" },
        { href: "/admin/draw", label: "Winner draw" },
        { href: "/admin/amoe", label: "Free entries", badge: pendingAmoe },
        { href: "/admin/orders", label: "Orders", badge: pendingOrders },
      ],
    },
    {
      title: "Catalog",
      items: [
        { href: "/admin/giveaways", label: "Giveaways" },
        { href: "/admin/products", label: "Products" },
        { href: "/admin/collections", label: "Collections" },
        { href: "/admin/members", label: "Memberships" },
        { href: "/admin/winners", label: "Winners gallery" },
      ],
    },
    {
      title: "Content",
      items: [
        { href: "/admin/content", label: "Site content" },
        { href: "/admin/faq", label: "FAQ & reviews" },
        { href: "/admin/pages", label: "Policy pages" },
        { href: "/admin/media", label: "Media library" },
      ],
    },
    {
      title: "System",
      items: [
        { href: "/admin/customers", label: "Customers" },
        { href: "/admin/activity", label: "Audit log" },
        { href: "/admin/settings", label: "Settings" },
      ],
    },
  ];

  return (
    <div className="mx-auto grid max-w-[1400px] gap-6 px-4 pb-20 pt-5 sm:px-5 lg:grid-cols-[230px_1fr] lg:gap-8 lg:pt-10">
      <aside className="lg:sticky lg:top-24 lg:max-h-[calc(100dvh-7rem)] lg:self-start lg:overflow-y-auto">
        <p className="mb-3 hidden font-mono text-[10px] uppercase tracking-[0.25em] text-ember lg:block">Control room</p>
        <AdminNav groups={groups} email={session.user.email} />
      </aside>
      <div className="min-w-0">{children}</div>
    </div>
  );
}
