import { notFound } from "next/navigation";
import { PageHero } from "@/components/ui-bits";

const policies: Record<string, { title: string; body: string[] }> = {
  contact: {
    title: "Contact",
    body: [
      "C&B Garage Custom Builds — reach the shop via the contact channels published at launch.",
      "For contest questions, see Official Rules and AMOE pages first.",
    ],
  },
  privacy: {
    title: "Privacy Policy",
    body: [
      "We collect account email, order details, and entry records needed to operate shop-to-enter contests.",
      "Entry exports for third-party draws include email and entry source (paid or free).",
      "Final privacy language will be reviewed by counsel before live launch.",
    ],
  },
  refunds: {
    title: "Refund Policy",
    body: [
      "Unworn apparel returnable within 30 days of delivery unless marked final sale.",
      "Digital quick-entry packs and memberships follow subscription terms.",
      "Contest entries associated with refunded orders may be voided per Official Rules.",
    ],
  },
  shipping: {
    title: "Shipping Policy",
    body: [
      "Orders typically process in 2–4 business days with tracked shipping in the contiguous US.",
      "International shipping availability will be confirmed at launch.",
    ],
  },
  terms: {
    title: "Terms of Service",
    body: [
      "By using this site you agree to these terms and the Official Rules for any active giveaway.",
      "NO PURCHASE NECESSARY to enter giveaways. Free AMOE available.",
    ],
  },
};

export default async function PolicyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const policy = policies[slug];
  if (!policy) notFound();
  return (
    <>
      <PageHero eyebrow="Policy" title={policy.title} />
      <div className="mx-auto max-w-3xl space-y-4 px-5 py-12 text-muted-foreground">
        {policy.body.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </>
  );
}
