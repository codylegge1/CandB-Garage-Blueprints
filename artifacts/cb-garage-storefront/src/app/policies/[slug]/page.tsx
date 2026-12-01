export const dynamic = "force-dynamic";

import { notFound } from "next/navigation";
import { PageHero } from "@/components/ui-bits";
import { prisma } from "@/lib/prisma";
import { POLICY_DEFAULTS } from "@/lib/content-defaults";
import { getContent } from "@/lib/content";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const row = await prisma.policy.findUnique({ where: { slug } });
  const fallback = POLICY_DEFAULTS.find((p) => p.slug === slug);
  return { title: row?.title ?? fallback?.title ?? "Policy" };
}

export default async function PolicyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [row, c] = await Promise.all([prisma.policy.findUnique({ where: { slug } }), getContent()]);
  const policy = row ?? POLICY_DEFAULTS.find((p) => p.slug === slug);
  if (!policy) notFound();
  const paragraphs = policy.body.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
  return (
    <>
      <PageHero eyebrow="Policy" title={policy.title} />
      <div className="mx-auto max-w-3xl space-y-4 px-5 py-12 text-muted-foreground">
        {paragraphs.map((p, i) => (
          <p key={i} className="whitespace-pre-line">{p}</p>
        ))}
        {slug === "contact" && (c.contact_email || c.contact_phone) && (
          <p className="font-mono text-sm text-foreground">
            {c.contact_email && <a className="text-ember underline" href={`mailto:${c.contact_email}`}>{c.contact_email}</a>}
            {c.contact_email && c.contact_phone ? " · " : ""}
            {c.contact_phone}
          </p>
        )}
      </div>
    </>
  );
}
