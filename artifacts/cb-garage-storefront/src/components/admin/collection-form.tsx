import type { Collection, Product } from "@prisma/client";
import { saveCollection } from "@/app/admin/actions/collections";
import { Submit } from "@/components/admin/controls";
import { ImageField } from "@/components/admin/image-field";
import { Card, Field, adminInput } from "@/components/admin/ui";

export function CollectionForm({
  c,
  products,
  selected,
  returnTo,
}: {
  c?: Collection;
  products: Pick<Product, "id" | "name" | "active">[];
  selected: string[];
  returnTo: string;
}) {
  return (
    <form action={saveCollection} className="space-y-6">
      <input type="hidden" name="id" value={c?.id ?? ""} />
      <input type="hidden" name="returnTo" value={returnTo} />
      <Card title="Details">
        <div className="grid gap-4 md:grid-cols-3">
          <Field label="Title" className="md:col-span-2"><input name="title" required defaultValue={c?.title} className={adminInput} /></Field>
          {c ? (
            <Field label="Web address"><input readOnly value={`/collections/${c.slug}`} className={`${adminInput} opacity-60`} /></Field>
          ) : (
            <Field label="Web address (optional)"><input name="slug" placeholder="auto from title" className={adminInput} /></Field>
          )}
          <Field label="Description" className="md:col-span-3"><textarea name="blurb" rows={2} defaultValue={c?.blurb} className={adminInput} /></Field>
          <Field label="Menu group" hint="Which column of the Shop menu it appears in.">
            <select name="groupName" defaultValue={c?.groupName ?? "Shop"} className={adminInput}>
              {["Shop", "Apparel", "Garage"].map((g) => <option key={g}>{g}</option>)}
            </select>
          </Field>
          <Field label="Display order"><input name="sortOrder" type="number" defaultValue={c?.sortOrder ?? 0} className={adminInput} /></Field>
          <label className="flex items-center gap-2 self-end pb-2 text-sm"><input type="checkbox" name="active" defaultChecked={c?.active ?? true} /> Show in the shop menu</label>
          <ImageField name="image" label="Banner image" defaultValue={c?.image ?? ""} className="md:col-span-3" hint="Optional. Falls back to the default collection banner." />
        </div>
      </Card>
      <Card title={`Products in this collection (${selected.length})`}>
        <div className="grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <label key={p.id} className={`flex items-center gap-2 ${p.active ? "" : "opacity-50"}`}>
              <input type="checkbox" name="products" value={p.id} defaultChecked={selected.includes(p.id)} /> {p.name}
            </label>
          ))}
        </div>
      </Card>
      <Submit>{c ? "Save collection" : "Create collection"}</Submit>
    </form>
  );
}
