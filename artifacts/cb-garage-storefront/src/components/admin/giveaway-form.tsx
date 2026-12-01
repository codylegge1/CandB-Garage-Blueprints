import type { Giveaway } from "@prisma/client";
import { saveGiveaway } from "@/app/admin/actions/catalog";
import { Submit } from "@/components/admin/controls";
import { Card, Field, adminInput, toLocalInput } from "@/components/admin/ui";
import { GalleryField, ImageField } from "@/components/admin/image-field";

export function GiveawayForm({ g, returnTo }: { g?: Giveaway; returnTo: string }) {
  const nextMonth = new Date(Date.now() + 30 * 86400000);
  return (
    <form action={saveGiveaway} className="space-y-6">
      <input type="hidden" name="id" value={g?.id ?? ""} />
      <input type="hidden" name="returnTo" value={returnTo} />
      <Card title="Prize">
        <div className="grid gap-4 md:grid-cols-3">
          <Field label="Code"><input name="code" required defaultValue={g?.code} placeholder="CCG10" className={adminInput} /></Field>
          <Field label="Title" className="md:col-span-2"><input name="title" required defaultValue={g?.title} className={adminInput} /></Field>
          <Field label="Subtitle" className="md:col-span-3"><input name="subtitle" defaultValue={g?.subtitle ?? ""} className={adminInput} /></Field>
          <Field label="Vehicle" className="md:col-span-2"><input name="vehicle" required defaultValue={g?.vehicle} className={adminInput} /></Field>
          <ImageField name="image" label="Hero image" defaultValue={g?.image ?? "/images/hero-truck.jpg"} />
          <Field label="Prize value" hint="Shown on the giveaway page, e.g. $85,000 CAD."><input name="prizeValue" defaultValue={g?.prizeValue ?? ""} className={adminInput} /></Field>
          <GalleryField name="gallery" label="Gallery" defaultValue={g?.gallery ?? []} className="md:col-span-3" hint="Extra photos of the prize vehicle." />
          <Field label="Spec highlights (one per line, “Label: value”)" className="md:col-span-3"><textarea name="highlights" rows={5} defaultValue={g?.highlights.join("\n")} placeholder={"Engine: 6.7L Power Stroke\nLift: 6 in\nWheels: 24x14"} className={adminInput} /></Field>
          <Field label="Description" className="md:col-span-3"><textarea name="description" required rows={3} defaultValue={g?.description} className={adminInput} /></Field>
        </div>
      </Card>
      <Card title="Entry window (UTC)">
        <div className="grid gap-4 md:grid-cols-3">
          <Field label="Entries open"><input type="datetime-local" name="startsAt" required defaultValue={toLocalInput(g?.startsAt ?? new Date())} className={adminInput} /></Field>
          <Field label="Entries close"><input type="datetime-local" name="endsAt" required defaultValue={toLocalInput(g?.endsAt ?? nextMonth)} className={adminInput} /></Field>
          <Field label="Draw date"><input type="datetime-local" name="drawAt" defaultValue={toLocalInput(g?.drawAt ?? nextMonth)} className={adminInput} /></Field>
        </div>
      </Card>
      <Card title="Multiplier & free entry">
        <div className="grid gap-4 md:grid-cols-4">
          <Field label="Purchase multiplier (X)" hint="Applies to paid entries only."><input type="number" name="multiplier" min={1} max={100} defaultValue={g?.multiplier ?? 1} className={adminInput} /></Field>
          <Field label="Label"><input name="multiplierLabel" defaultValue={g?.multiplierLabel ?? ""} placeholder="20X Launch Multiplier" className={adminInput} /></Field>
          <Field label="Multiplier ends (UTC)"><input type="datetime-local" name="multiplierEndsAt" defaultValue={toLocalInput(g?.multiplierEndsAt)} className={adminInput} /></Field>
          <Field label="Free entries per e-mail" hint="AMOE limit per person."><input type="number" name="amoeLimitPerEmail" min={1} max={50} defaultValue={g?.amoeLimitPerEmail ?? 1} className={adminInput} /></Field>
        </div>
      </Card>
      <Card title="Rules & skill-testing question">
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Skill question"><input name="skillQuestion" defaultValue={g?.skillQuestion ?? "What is 5 + 3?"} className={adminInput} /></Field>
          <Field label="Answer"><input name="skillAnswer" defaultValue={g?.skillAnswer ?? "8"} className={adminInput} /></Field>
          <Field label="Official Rules (shown on /rules)" className="md:col-span-2"><textarea name="officialRules" required rows={14} defaultValue={g?.officialRules} className={`${adminInput} font-mono text-xs`} /></Field>
        </div>
      </Card>
      <Submit>{g ? "Save giveaway" : "Create giveaway (as draft)"}</Submit>
    </form>
  );
}
