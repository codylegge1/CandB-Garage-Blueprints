import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { ComplianceNote, PageHero } from "@/components/ui-bits";
import { money } from "@/lib/utils";
import { btnCls } from "@/lib/styles";

export default async function CheckoutSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ order?: string; demo?: string }>;
}) {
  const { order: orderId, demo } = await searchParams;
  const order = orderId
    ? await prisma.order.findUnique({
        where: { id: orderId },
        include: { items: true, entries: true },
      })
    : null;

  const entrySum = order?.entries.reduce((s, e) => s + e.quantity, 0) ?? 0;

  return (
    <>
      <PageHero
        eyebrow={demo === "1" ? "Demo checkout" : "Order confirmed"}
        title="You're in the draw."
        sub="Entries from this order were credited to the active giveaway (paid source in the unified ledger)."
        image="/images/hero-truck.jpg"
      />
      <div className="mx-auto max-w-3xl px-5 py-12">
        {order ? (
          <div className="border border-border bg-card p-6">
            <p className="font-mono text-xs uppercase tracking-widest text-ember">Order {order.id.slice(-8)}</p>
            <p className="mt-2 font-mono text-2xl">{money(order.totalCents)}</p>
            <p className="mt-1 text-ember">+{entrySum} entries credited</p>
            <ul className="mt-6 space-y-2 text-sm">
              {order.items.map((i) => (
                <li key={i.id} className="flex justify-between gap-4 border-b border-border py-2">
                  <span>
                    {i.quantity}× {i.name} ({i.color}/{i.size})
                  </span>
                  <span className="font-mono">{money(i.unitCents * i.quantity)}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <p className="text-muted-foreground">Order not found.</p>
        )}
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/account/entries" className={btnCls("ember")}>
            My Entries
          </Link>
          <Link href="/giveaway" className={btnCls("ghost")}>
            Current Giveaway
          </Link>
          <Link href="/amoe" className={btnCls("ghost")}>
            Free AMOE
          </Link>
        </div>
        <ComplianceNote className="mt-8" />
      </div>
    </>
  );
}
