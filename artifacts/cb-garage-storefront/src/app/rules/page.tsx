export const dynamic = "force-dynamic";

import Link from "next/link";
import { getActiveGiveaway } from "@/lib/catalog";
import { ComplianceNote, PageHero } from "@/components/ui-bits";
import { getContent } from "@/lib/content";

export default async function RulesPage() {
  const [giveaway, c] = await Promise.all([getActiveGiveaway(), getContent()]);

  return (
    <>
      <PageHero
        eyebrow="Official Rules"
        title={giveaway ? `${giveaway.code} Official Rules` : "Contest Rules"}
        sub={c.rules_sub}
      />
      <div className="mx-auto max-w-3xl px-5 py-12">
        <ComplianceNote className="mb-8" />
        <article className="prose prose-invert max-w-none whitespace-pre-wrap font-sans text-sm leading-relaxed text-bone/85">
          {giveaway?.officialRules ?? "Rules will be published when a giveaway is active."}
        </article>
        <p className="mt-10 font-mono text-xs uppercase tracking-widest">
          Free entry: <Link href="/amoe" className="text-ember underline">/amoe</Link> · Current giveaway:{" "}
          <Link href="/giveaway" className="text-ember underline">
            /giveaway
          </Link>
        </p>
      </div>
    </>
  );
}
