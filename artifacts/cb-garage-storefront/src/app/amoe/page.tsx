export const dynamic = "force-dynamic";

import Link from "next/link";
import { getActiveGiveaway } from "@/lib/catalog";
import { prisma } from "@/lib/prisma";
import { AmoeForm } from "@/components/amoe-form";
import { ComplianceNote, Eyebrow, PageHero } from "@/components/ui-bits";

export default async function AmoePage() {
  const giveaway = await getActiveGiveaway();
  const mailAddress =
    (
      await prisma.siteSetting.findUnique({ where: { key: "amoe_mail_address" } })
    )?.value ?? "C&B Garage Custom Builds — AMOE\nPO Box TBD";

  return (
    <>
      <PageHero
        eyebrow="Free alternate method of entry"
        title="NO PURCHASE NECESSARY"
        sub="Free AMOE entries have equal dignity with paid entries. Both live in the same exportable ledger for the third-party draw."
        image="/images/build-modern.jpg"
      />
      <div className="mx-auto max-w-7xl px-5 py-12">
        <ComplianceNote className="mb-10" />
        {!giveaway ? (
          <p>No active giveaway accepting entries.</p>
        ) : (
          <div className="grid gap-12 lg:grid-cols-2">
            <section>
              <Eyebrow>Online free entry</Eyebrow>
              <h2 className="font-display mt-2 text-4xl">Submit AMOE form</h2>
              <p className="mt-3 text-muted-foreground">
                One free entry per valid submission for {giveaway.code}. Answer the skill-testing question.{" "}
                <Link href="/rules" className="text-ember underline">
                  Official Rules
                </Link>
                .
              </p>
              <div className="mt-8">
                <AmoeForm
                  skillQuestion={giveaway.skillQuestion}
                  giveawayCode={giveaway.code}
                />
              </div>
            </section>
            <section className="border border-border bg-card p-8">
              <Eyebrow>Mail-in free entry</Eyebrow>
              <h2 className="font-display mt-2 text-4xl">Equal dignity by mail</h2>
              <p className="mt-4 text-muted-foreground">
                Hand-print your full name, email, mailing address, and the giveaway code{" "}
                <strong>{giveaway.code}</strong> on a 3&quot;×5&quot; card. Mail to:
              </p>
              <pre className="mt-4 whitespace-pre-wrap font-mono text-sm text-brass">{mailAddress}</pre>
              <p className="mt-4 text-sm text-muted-foreground">
                Log your mail-in intent below (or via the form method toggle) so we can match it when mail arrives.
                Verified mail entries are credited to the same Entry ledger as purchases — exported together for the
                draw.
              </p>
              <p className="mt-6 font-mono text-xs uppercase tracking-widest text-ember">
                A purchase will not increase your chances of winning.
              </p>
            </section>
          </div>
        )}
      </div>
    </>
  );
}
