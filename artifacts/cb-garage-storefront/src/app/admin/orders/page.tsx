import Link from "next/link";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { PageHero } from "@/components/ui-bits";
import { money } from "@/lib/utils";
import { btnCls } from "@/lib/styles";

export default async function AdminOrdersPage() {
  const session = await requireAdmin();
  if (!session) redirect("/account/login");
  const orders = await prisma.order.findMany({
    orderBy: { createdAt: "desc" },
    take: 100,
    include: { items: true },
  });

  return (
    <>
      <PageHero eyebrow="Admin" title="Orders" />
      <div className="mx-auto max-w-7xl px-5 py-12">
        <Link href="/admin" className={btnCls("ghost")}>
          ← Admin home
        </Link>
        <ul className="mt-8 divide-y divide-border">
          {orders.map((o) => (
            <li key={o.id} className="py-4">
              <div className="flex flex-wrap justify-between gap-2">
                <p className="font-mono text-xs text-muted-foreground">
                  {o.id} · {o.status} · {o.email}
                  {o.demoCheckout ? " · DEMO" : ""}
                </p>
                <p className="font-mono">{money(o.totalCents)}</p>
              </div>
              <p className="text-sm">{o.items.map((i) => `${i.quantity}× ${i.name}`).join(", ")}</p>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
