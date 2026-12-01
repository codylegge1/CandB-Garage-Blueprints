import Link from "next/link";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { PageHero } from "@/components/ui-bits";
import { ApproveAmoeButton } from "@/components/approve-amoe";
import { btnCls } from "@/lib/styles";

export default async function AdminAmoePage() {
  const session = await requireAdmin();
  if (!session) redirect("/account/login");
  const requests = await prisma.amoeRequest.findMany({
    orderBy: { createdAt: "desc" },
    take: 100,
    include: { giveaway: true },
  });

  return (
    <>
      <PageHero eyebrow="Admin" title="AMOE requests" sub="Approve mail-in free entries into the shared ledger" />
      <div className="mx-auto max-w-7xl px-5 py-12">
        <Link href="/admin" className={btnCls("ghost")}>
          ← Admin home
        </Link>
        <ul className="mt-8 divide-y divide-border">
          {requests.map((r) => (
            <li key={r.id} className="flex flex-wrap items-center justify-between gap-4 py-4">
              <div>
                <p className="font-semibold">
                  {r.fullName} · {r.email} · {r.method}
                </p>
                <p className="font-mono text-xs text-muted-foreground">
                  {r.giveaway.code} · {r.status} · {r.createdAt.toISOString()}
                </p>
              </div>
              {r.status === "pending" && r.method === "mail" && <ApproveAmoeButton id={r.id} />}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
