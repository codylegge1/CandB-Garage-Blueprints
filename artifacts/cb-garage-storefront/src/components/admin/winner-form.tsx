import type { PastWinner } from "@prisma/client";
import { saveWinner } from "@/app/admin/actions/winners";
import { Submit } from "@/components/admin/controls";
import { ImageField } from "@/components/admin/image-field";
import { Card, Field, adminInput } from "@/components/admin/ui";

type Prefill = Partial<Pick<PastWinner, "code" | "title" | "vehicle" | "winnerName" | "town" | "drawnAt" | "image" | "story" | "giveawayId">>;

export function WinnerForm({ w, prefill, returnTo }: { w?: PastWinner; prefill?: Prefill; returnTo: string }) {
  const v = { ...prefill, ...w };
  const specs = ((w?.specs as [string, string][] | undefined) ?? []).map(([k, val]) => `${k}: ${val}`).join("\n");
  return (
    <form action={saveWinner} className="space-y-6">
      <input type="hidden" name="id" value={w?.id ?? ""} />
      <input type="hidden" name="giveawayId" value={v.giveawayId ?? ""} />
      <input type="hidden" name="returnTo" value={returnTo} />
      <Card title="Winner">
        <div className="grid gap-4 md:grid-cols-3">
          <Field label="Giveaway code"><input name="code" required defaultValue={v.code} placeholder="CCG9" className={adminInput} /></Field>
          <Field label="Gallery title" className="md:col-span-2"><input name="title" required defaultValue={v.title} className={adminInput} /></Field>
          <Field label="Vehicle" className="md:col-span-2"><input name="vehicle" defaultValue={v.vehicle} className={adminInput} /></Field>
          <Field label="Display order"><input name="sortOrder" type="number" defaultValue={w?.sortOrder ?? 0} className={adminInput} /></Field>
          <Field label="Winner name" hint="Public — use first name and last initial."><input name="winnerName" required defaultValue={v.winnerName} className={adminInput} /></Field>
          <Field label="Town / region"><input name="town" defaultValue={v.town} className={adminInput} /></Field>
          <Field label="Drawn (text)"><input name="drawnAt" defaultValue={v.drawnAt} placeholder="March 2026" className={adminInput} /></Field>
          {!w && <Field label="Web address (optional)"><input name="slug" className={adminInput} placeholder="auto" /></Field>}
          <ImageField name="image" label="Photo" defaultValue={v.image ?? ""} className="md:col-span-3" />
          <Field label="Story" className="md:col-span-3"><textarea name="story" rows={4} defaultValue={v.story} className={adminInput} /></Field>
          <Field label="Build specs (one per line, “Label: value”)" className="md:col-span-3"><textarea name="specs" rows={5} defaultValue={specs} className={adminInput} /></Field>
        </div>
      </Card>
      <Submit>{w ? "Save winner" : "Publish to gallery"}</Submit>
    </form>
  );
}
