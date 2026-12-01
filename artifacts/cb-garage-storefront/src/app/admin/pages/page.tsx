import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { deletePolicy, savePolicy } from "../actions/content";
import { POLICY_DEFAULTS } from "@/lib/content-defaults";
import { Submit } from "@/components/admin/controls";
import { AdminTitle, Card, Field, Flash, adminInput } from "@/components/admin/ui";

export const metadata = { title: "Policy pages" };

export default async function PoliciesAdmin({ searchParams }: { searchParams: Promise<{ ok?: string; err?: string }> }) {
  const sp = await searchParams;
  const rows = await prisma.policy.findMany({ orderBy: { slug: "asc" } });
  const back = <input type="hidden" name="returnTo" value="/admin/pages" />;
  const builtIn = new Set(POLICY_DEFAULTS.map((p) => p.slug));
  return (
    <>
      <AdminTitle title="Policy pages" sub="Contact, privacy, refunds, shipping, terms — plus any extra page you create. Separate paragraphs with a blank line. The footer links to the five built-in pages. The Official Rules text is edited per giveaway." />
      <Flash ok={sp.ok} err={sp.err} />
      <div className="space-y-4">
        {rows.map((r) => (
          <Card key={r.id} title={`/policies/${r.slug}`} right={<Link href={`/policies/${r.slug}`} className="text-xs text-ember underline">View</Link>}>
            <form action={savePolicy} className="space-y-3">
              <input type="hidden" name="slug" value={r.slug} />{back}
              <Field label="Title"><input name="title" defaultValue={r.title} required className={adminInput} /></Field>
              <Field label="Body"><textarea name="body" rows={8} defaultValue={r.body} required className={adminInput} /></Field>
              <Submit>Save</Submit>
            </form>
            <form action={deletePolicy} className="mt-3">
              <input type="hidden" name="slug" value={r.slug} />{back}
              <Submit variant="danger" confirm={builtIn.has(r.slug) ? "Reset this page to its default text?" : "Delete this page?"}>{builtIn.has(r.slug) ? "Reset to default" : "Delete page"}</Submit>
            </form>
          </Card>
        ))}
        <Card title="Add a page">
          <form action={savePolicy} className="space-y-3">
            {back}
            <Field label="Web address" hint="Lowercase letters and dashes. Live at /policies/your-address."><input name="slug" required className={adminInput} /></Field>
            <Field label="Title"><input name="title" required className={adminInput} /></Field>
            <Field label="Body"><textarea name="body" rows={6} required className={adminInput} /></Field>
            <Submit>Create page</Submit>
          </form>
        </Card>
      </div>
    </>
  );
}
