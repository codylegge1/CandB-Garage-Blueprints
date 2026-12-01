export const dynamic = "force-dynamic";

import Link from "next/link";
import { getMembershipPlans, getMembershipProducts } from "@/lib/catalog";
import { ComplianceNote, Eyebrow, PageHero, Reveal } from "@/components/ui-bits";
import { money } from "@/lib/utils";
import { btnCls } from "@/lib/styles";

export default async function MembersPage() {
  const [plans, products] = await Promise.all([getMembershipPlans(), getMembershipProducts()]);
  const byTier = new Map(products.map((p) => [p.membershipTier, p]));

  return (
    <>
      <PageHero
        eyebrow="Crew membership"
        title="Bronze to Platinum"
        sub="Monthly entries, apparel discounts, optional multipliers. Cancel anytime in account."
        image="/images/build-modern.jpg"
      />
      <div className="mx-auto max-w-7xl px-5 py-12">
        <ComplianceNote className="mb-10" />
        <div className="grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {plans.map((plan, i) => {
            const product = byTier.get(plan.tier);
            return (
              <Reveal key={plan.id} delay={i * 0.06} className="h-full">
                <div className="flex h-full flex-col bg-ink p-6 text-bone">
                  <div className="h-1.5 w-12" style={{ background: plan.color }} />
                  <Eyebrow className="mt-5">{plan.tier}</Eyebrow>
                  <h2 className="font-display mt-1 text-4xl">{plan.name}</h2>
                  <p className="font-display mt-4 text-6xl text-ember">{plan.monthlyEntries.toLocaleString()}</p>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-bone/60">entries / month</p>
                  <ul className="mt-5 flex-1 space-y-1.5 text-sm text-bone/75">
                    {plan.perks.map((p) => (
                      <li key={p}>- {p}</li>
                    ))}
                    {plan.multiplier > 1 && <li>- {plan.multiplier}x entry multiplier on purchases</li>}
                  </ul>
                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                    <span className="font-mono">
                      {money(plan.priceCents)}
                      <span className="text-bone/50">/mo</span>
                    </span>
                    {product && (
                      <Link href={`/products/${product.slug}`} className={btnCls("ember")}>
                        Join
                      </Link>
                    )}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </>
  );
}
