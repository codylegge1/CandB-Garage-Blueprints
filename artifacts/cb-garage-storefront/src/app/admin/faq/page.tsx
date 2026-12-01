import { prisma } from "@/lib/prisma";
import { deleteFaq, deleteReview, saveFaq, saveReview } from "../actions/content";
import { Submit } from "@/components/admin/controls";
import { AdminTitle, Card, Field, Flash, Pill, adminInput } from "@/components/admin/ui";

export const metadata = { title: "FAQ & reviews" };

export default async function FaqPage({ searchParams }: { searchParams: Promise<{ ok?: string; err?: string }> }) {
  const sp = await searchParams;
  const [faqs, reviews] = await Promise.all([
    prisma.faq.findMany({ orderBy: [{ sortOrder: "asc" }, { question: "asc" }] }),
    prisma.review.findMany({ orderBy: [{ sortOrder: "asc" }, { author: "asc" }] }),
  ]);
  const back = <input type="hidden" name="returnTo" value="/admin/faq" />;
  return (
    <>
      <AdminTitle title="FAQ & reviews" sub="Shown on the homepage. Lower order numbers appear first; untick Visible to hide an item without deleting it." />
      <Flash ok={sp.ok} err={sp.err} />

      <h2 className="font-display mb-3 text-3xl">Questions</h2>
      <div className="space-y-4">
        {faqs.map((f) => (
          <Card key={f.id}>
            <form action={saveFaq} className="grid gap-3 md:grid-cols-[1fr_90px]">
              <input type="hidden" name="id" value={f.id} />{back}
              <Field label="Question"><input name="question" defaultValue={f.question} required className={adminInput} /></Field>
              <Field label="Order"><input name="sortOrder" type="number" defaultValue={f.sortOrder} className={adminInput} /></Field>
              <Field label="Answer" className="md:col-span-2"><textarea name="answer" rows={3} defaultValue={f.answer} required className={adminInput} /></Field>
              <div className="flex flex-wrap items-center gap-4 md:col-span-2">
                <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="active" defaultChecked={f.active} /> Visible</label>
                {!f.active && <Pill tone="amber">Hidden</Pill>}
                <Submit variant="ghost">Save</Submit>
              </div>
            </form>
            <form action={deleteFaq} className="mt-2"><input type="hidden" name="id" value={f.id} />{back}<Submit variant="danger" confirm="Delete this question?">Delete</Submit></form>
          </Card>
        ))}
        <Card title="Add a question">
          <form action={saveFaq} className="grid gap-3 md:grid-cols-[1fr_90px]">
            {back}
            <Field label="Question"><input name="question" required className={adminInput} /></Field>
            <Field label="Order"><input name="sortOrder" type="number" defaultValue={faqs.length + 1} className={adminInput} /></Field>
            <Field label="Answer" className="md:col-span-2"><textarea name="answer" rows={3} required className={adminInput} /></Field>
            <div className="md:col-span-2"><Submit>Add question</Submit></div>
          </form>
        </Card>
      </div>

      <h2 className="font-display mb-3 mt-12 text-3xl">Reviews</h2>
      <div className="space-y-4">
        {reviews.map((r) => (
          <Card key={r.id}>
            <form action={saveReview} className="grid gap-3 md:grid-cols-4">
              <input type="hidden" name="id" value={r.id} />{back}
              <Field label="Quote" className="md:col-span-4"><textarea name="quote" rows={2} defaultValue={r.quote} required className={adminInput} /></Field>
              <Field label="Customer"><input name="author" defaultValue={r.author} required className={adminInput} /></Field>
              <Field label="Product"><input name="item" defaultValue={r.item ?? ""} className={adminInput} /></Field>
              <Field label="Stars (1-5)"><input name="rating" type="number" min={1} max={5} defaultValue={r.rating} className={adminInput} /></Field>
              <Field label="Order"><input name="sortOrder" type="number" defaultValue={r.sortOrder} className={adminInput} /></Field>
              <div className="flex flex-wrap items-center gap-4 md:col-span-4">
                <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="active" defaultChecked={r.active} /> Visible</label>
                <Submit variant="ghost">Save</Submit>
              </div>
            </form>
            <form action={deleteReview} className="mt-2"><input type="hidden" name="id" value={r.id} />{back}<Submit variant="danger" confirm="Delete this review?">Delete</Submit></form>
          </Card>
        ))}
        <Card title="Add a review">
          <form action={saveReview} className="grid gap-3 md:grid-cols-4">
            {back}
            <Field label="Quote" className="md:col-span-4"><textarea name="quote" rows={2} required className={adminInput} /></Field>
            <Field label="Customer"><input name="author" required className={adminInput} /></Field>
            <Field label="Product"><input name="item" className={adminInput} /></Field>
            <Field label="Stars (1-5)"><input name="rating" type="number" min={1} max={5} defaultValue={5} className={adminInput} /></Field>
            <Field label="Order"><input name="sortOrder" type="number" defaultValue={reviews.length + 1} className={adminInput} /></Field>
            <div className="md:col-span-4"><Submit>Add review</Submit></div>
          </form>
        </Card>
      </div>
    </>
  );
}
