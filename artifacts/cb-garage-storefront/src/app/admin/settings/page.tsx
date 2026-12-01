import { prisma } from "@/lib/prisma";
import { stripeConfigured } from "@/lib/stripe";
import { saveSettings } from "../actions/people";
import { Submit } from "@/components/admin/controls";
import { AdminTitle, Card, Field, Flash, Pill, adminInput } from "@/components/admin/ui";

export const metadata = { title: "Settings" };

export default async function SettingsPage({ searchParams }: { searchParams: Promise<{ ok?: string; err?: string }> }) {
  const sp = await searchParams;
  const mail = await prisma.siteSetting.findUnique({ where: { key: "amoe_mail_address" } });
  return (
    <>
      <AdminTitle title="Settings" />
      <Flash ok={sp.ok} err={sp.err} />
      <div className="grid gap-6 lg:grid-cols-2">
        <Card title="Free-entry mail-in address">
          <form action={saveSettings} className="space-y-4">
            <input type="hidden" name="returnTo" value="/admin/settings" />
            <Field label="Shown on /amoe" hint="Where entrants mail their handwritten free-entry request.">
              <textarea name="amoe_mail_address" rows={4} defaultValue={mail?.value} className={adminInput} />
            </Field>
            <Submit>Save</Submit>
          </form>
        </Card>
        <Card title="Integrations">
          <ul className="space-y-3 text-sm">
            <li className="flex items-center justify-between">Stripe checkout <Pill tone={stripeConfigured() ? "green" : "amber"}>{stripeConfigured() ? "Live" : "Demo mode"}</Pill></li>
            <li className="flex items-center justify-between">Database <Pill tone="green">Connected</Pill></li>
            <li className="flex items-center justify-between">Authentication <Pill tone="green">Auth.js credentials</Pill></li>
          </ul>
          <p className="mt-4 text-xs text-muted-foreground">Set STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET and NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY to take live payments. Without them, checkout runs in demo mode and still credits entries.</p>
        </Card>
      </div>
    </>
  );
}
