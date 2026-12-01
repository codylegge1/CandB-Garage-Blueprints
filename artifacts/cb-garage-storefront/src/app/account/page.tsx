import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { PageHero } from "@/components/ui-bits";
import { money } from "@/lib/utils";
import { SignOutButton } from "@/components/auth-forms";
import { btnCls } from "@/lib/styles";

export default async function AccountPage() {
  const session = await auth();
  if (!session?.user) redirect("/account/login");

  const [orders, entrySum, membership] = await Promise.all([
    prisma.order.findMany({
      where: { OR: [{ userId: session.user.id }, { email: session.user.email }] },
      orderBy: { createdAt: "desc" },
      take: 20,
      include: { items: true },
    }),
    prisma.entry.aggregate({
      where: { OR: [{ userId: session.user.id }, { email: session.user.email }] },
      _sum: { quantity: true },
    }),
    prisma.membership.findUnique({
      where: { userId: session.user.id },
      include: { plan: true },
    }),
  ]);

  return (
    <>
      <PageHero eyebrow="Account" title={session.user.name ?? "Garage account"} sub={session.user.email} />
      <div className="mx-auto max-w-7xl px-5 py-12">
        <div className="flex flex-wrap gap-3">
          <Link href="/account/entries" className={btnCls("ember")}>
            My Entries ({entrySum._sum.quantity ?? 0})
          </Link>
          {session.user.role === "ADMIN" && (
            <Link href="/admin" className={btnCls("ghost")}>
              Admin
            </Link>
          )}
          <SignOutButton />
        </div>

        {membership && (
          <div className="mt-10 border border-border bg-card p-6">
            <p className="font-mono text-[10px] uppercase tracking-widest text-ember">Membership</p>
            <p className="font-display mt-2 text-4xl">{membership.plan.name}</p>
            <p className="text-muted-foreground">
              {membership.plan.monthlyEntries} entries / month · {membership.plan.discountPercent}% off · status{" "}
              {membership.status}
            </p>
          </div>
        )}

        <h2 className="font-display mt-12 text-4xl">Order history</h2>
        <ul className="mt-6 divide-y divide-border">
          {orders.map((o) => (
            <li key={o.id} className="flex flex-wrap items-center justify-between gap-4 py-4">
              <div>
                <p className="font-mono text-xs text-muted-foreground">
                  {o.createdAt.toLocaleString("en-CA", { timeZone: "America/St_Johns" })} NST · {o.status}
                </p>
                <p className="font-semibold">
                  {o.items.map((i) => `${i.quantity}× ${i.name}`).join(", ")}
                </p>
              </div>
              <p className="font-mono">{money(o.totalCents)}</p>
            </li>
          ))}
          {orders.length === 0 && <li className="py-4 text-muted-foreground">No orders yet.</li>}
        </ul>
      </div>
    </>
  );
}
