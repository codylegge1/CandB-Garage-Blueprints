import { CONTENT_GROUPS, getContent } from "@/lib/content";
import { saveContent } from "../actions/content";
import { Submit } from "@/components/admin/controls";
import { ImageField } from "@/components/admin/image-field";
import { AdminTitle, Card, Field, Flash, LinkBtn, adminInput } from "@/components/admin/ui";

export const metadata = { title: "Site content" };

export default async function ContentPage({ searchParams }: { searchParams: Promise<{ ok?: string; err?: string }> }) {
  const sp = await searchParams;
  const c = await getContent();
  return (
    <>
      <AdminTitle
        title="Site content"
        sub="Every headline, banner, button and image on the storefront. Changes go live instantly. Clear a field and save to restore its default."
        actions={<LinkBtn href="/">Open storefront</LinkBtn>}
      />
      <Flash ok={sp.ok} err={sp.err} />
      <nav aria-label="Sections" className="mb-6 flex flex-wrap gap-2">
        {CONTENT_GROUPS.map((g) => (
          <a key={g.id} href={`#${g.id}`} className="border border-border px-3 py-1.5 font-mono text-[11px] uppercase tracking-widest hover:border-ember hover:text-ember">
            {g.title}
          </a>
        ))}
      </nav>
      <div className="space-y-6">
        {CONTENT_GROUPS.map((g) => (
          <section key={g.id} id={g.id} className="scroll-mt-24">
            <Card title={g.title}>
              {g.blurb && <p className="-mt-2 mb-4 text-sm text-muted-foreground">{g.blurb}</p>}
              <form action={saveContent} className="space-y-4">
                <input type="hidden" name="group" value={g.id} />
                <input type="hidden" name="returnTo" value={`/admin/content#${g.id}`} />
                <div className="grid gap-4 md:grid-cols-2">
                  {g.fields.map((f) =>
                    f.kind === "image" ? (
                      <ImageField key={f.key} name={f.key} label={f.label} defaultValue={c[f.key]} className="md:col-span-2" />
                    ) : f.kind === "toggle" ? (
                      <label key={f.key} className="flex items-center gap-2 text-sm md:col-span-2">
                        <input type="checkbox" name={f.key} defaultChecked={c[f.key] === "on"} /> {f.label}
                      </label>
                    ) : f.kind === "textarea" ? (
                      <Field key={f.key} label={f.label} hint={f.hint} className="md:col-span-2">
                        <textarea name={f.key} rows={4} defaultValue={c[f.key]} className={adminInput} />
                      </Field>
                    ) : (
                      <Field key={f.key} label={f.label} hint={f.hint}>
                        <input name={f.key} defaultValue={c[f.key]} className={adminInput} />
                      </Field>
                    ),
                  )}
                </div>
                <Submit>Save {g.title.toLowerCase()}</Submit>
              </form>
            </Card>
          </section>
        ))}
      </div>
    </>
  );
}
