import { CartClient } from "@/components/cart-client";
import { PageHero } from "@/components/ui-bits";

export default function CartPage() {
  return (
    <>
      <PageHero eyebrow="Bag" title="Your rack pull" sub="Entries credit on successful checkout. NO PURCHASE NECESSARY — free AMOE at /amoe." />
      <div className="mx-auto max-w-7xl px-5 py-12">
        <CartClient />
      </div>
    </>
  );
}
