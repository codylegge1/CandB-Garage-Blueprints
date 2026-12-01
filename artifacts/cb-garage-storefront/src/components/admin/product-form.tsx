import type { Collection, Product } from "@prisma/client";
import { saveProduct } from "@/app/admin/actions/catalog";
import { Submit } from "@/components/admin/controls";
import { Card, Field, adminInput } from "@/components/admin/ui";
import { GalleryField, ImageField } from "@/components/admin/image-field";

export function ProductForm({
  p,
  collections,
  selected,
  returnTo,
}: {
  p?: Product;
  collections: Collection[];
  selected: string[];
  returnTo: string;
}) {
  return (
    <form action={saveProduct} className="space-y-6">
      <input type="hidden" name="id" value={p?.id ?? ""} />
      <input type="hidden" name="returnTo" value={returnTo} />
      <Card title="Details">
        <div className="grid gap-4 md:grid-cols-3">
          <Field label="Name" className="md:col-span-2"><input name="name" required defaultValue={p?.name} className={adminInput} /></Field>
          {!p ? <Field label="Web address (optional)"><input name="slug" className={adminInput} placeholder="auto from name" /></Field> : <Field label="Web address"><input value={`/products/${p.slug}`} readOnly className={`${adminInput} opacity-60`} /></Field>}
          <Field label="Type"><input name="type" defaultValue={p?.type ?? "Apparel"} className={adminInput} /></Field>
          <Field label="Tag"><input name="tag" defaultValue={p?.tag ?? ""} placeholder="New / Best seller" className={adminInput} /></Field>
          <ImageField name="image" label="Main image" defaultValue={p?.image ?? ""} hint="Upload a photo or paste a link. 4:5 portrait works best." />
          <GalleryField name="gallery" label="Extra gallery images" defaultValue={(p?.gallery ?? []).filter((g) => g !== p?.image)} className="md:col-span-3" hint="Shown as swipeable thumbnails on the product page." />
          <Field label="Description" className="md:col-span-3"><textarea name="description" rows={3} defaultValue={p?.description} className={adminInput} /></Field>
          <Field label="Feature bullets (one per line)" className="md:col-span-3"><textarea name="details" rows={4} defaultValue={p?.details.join("\n")} placeholder={"Heavyweight 6.5 oz cotton\nScreen-printed badge\nMade in the USA"} className={adminInput} /></Field>
          <Field label="Colors (comma separated)"><input name="colors" defaultValue={p?.colors.join(", ")} className={adminInput} /></Field>
          <Field label="Sizes (comma separated)"><input name="sizes" defaultValue={p?.sizes.join(", ")} className={adminInput} /></Field>
          <Field label="Display order" hint="Lower numbers show first in the shop."><input name="sortOrder" type="number" defaultValue={p?.sortOrder ?? 0} className={adminInput} /></Field>
        </div>
      </Card>
      <Card title="Price, stock & entries">
        <div className="grid gap-4 md:grid-cols-4">
          <Field label="Price (USD)"><input name="price" type="number" step="0.01" min="0.01" required defaultValue={p ? (p.priceCents / 100).toFixed(2) : ""} className={adminInput} /></Field>
          <Field label="Compare-at (USD)"><input name="compareAt" type="number" step="0.01" min="0" defaultValue={p?.compareAtCents ? (p.compareAtCents / 100).toFixed(2) : ""} className={adminInput} /></Field>
          <Field label="Entries per unit" hint="Base entries before multipliers."><input name="entryValue" type="number" min={0} defaultValue={p?.entryValue ?? 0} className={adminInput} /></Field>
          <Field label="Inventory"><input name="inventory" type="number" min={0} defaultValue={p?.inventory ?? 100} className={adminInput} /></Field>
        </div>
        <div className="mt-4 flex flex-wrap gap-6 text-sm">
          <label className="flex items-center gap-2"><input type="checkbox" name="active" defaultChecked={p?.active ?? true} /> Live in shop</label>
          <label className="flex items-center gap-2"><input type="checkbox" name="isQuickEntry" defaultChecked={p?.isQuickEntry} /> Quick-entry pack</label>
          <label className="flex items-center gap-2"><input type="checkbox" name="isMembership" defaultChecked={p?.isMembership} /> Membership product</label>
          <select name="membershipTier" defaultValue={p?.membershipTier ?? ""} className={`${adminInput} w-40`} aria-label="Membership tier">
            <option value="">No tier</option>
            {["BRONZE", "SILVER", "GOLD", "PLATINUM"].map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>
      </Card>
      <Card title="Collections">
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {collections.map((c) => (
            <label key={c.id} className="flex items-center gap-2"><input type="checkbox" name="collections" value={c.id} defaultChecked={selected.includes(c.id) || (!p && c.slug === "all-products")} /> {c.title}</label>
          ))}
        </div>
      </Card>
      <Submit>{p ? "Save product" : "Create product"}</Submit>
    </form>
  );
}
