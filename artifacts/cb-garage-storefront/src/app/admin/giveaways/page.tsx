import Link from "next/link";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { PageHero } from "@/components/ui-bits";
import { btnCls } from "@/lib/styles";

export default async function AdminGiveawaysPage() {
  const session = await requireAdmin();
  if (!session) redirect("/account/login");
  const giveaways = await prisma.giveaway.findMany({ orderBy: { startsAt: "desc" } });

  return (
    <>
      <PageHero eyebrow="Admin" title="Giveaways" sub="Multipliers, windows, rules text" />
      <div className="mx-auto max-w-7xl px-5 py-12">
        <div className="flex flex-wrap gap-3">
          <Link href="/admin" className={btnCls("ghost")}>
            ← Admin home
          </Link>
          <a href="/api/admin/export-entries" className={btnCls("ember")}>
            Export combined entries CSV
          </a>
        </div>
        <ul className="mt-8 space-y-6">
          {giveaways.map((g) => (
            <li key={g.id} className="border border-border bg-card p-6">
              <p className="font-mono text-[10px] uppercase tracking-widest text-ember">
                {g.status} · {g.code}
              </p>
              <h2 className="font-display mt-2 text-4xl">{g.title}</h2>
              <p className="mt-2 text-muted-foreground">{g.vehicle}</p>
              <p className="mt-4 font-mono text-sm">
                Mult {g.multiplier}X · {g.multiplierLabel} · ends {g.endsAt.toISOString()}
              </p>
              <Link href="/giveaway" className="mt-4 inline-block text-ember underline">
                View public page
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
