export const dynamic = "force-dynamic";

import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getActiveGiveaway, getProductBySlug } from "@/lib/catalog";
import { AddToCart } from "@/components/add-to-cart";
import { ComplianceNote, Eyebrow } from "@/components/ui-bits";
import { money } from "@/lib/utils";

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [product, giveaway] = await Promise.all([getProductBySlug(slug), getActiveGiveaway()]);
  if (!product || !product.active) notFound();

  return (
    <div className="mx-auto grid max-w-7xl gap-12 px-5 py-12 lg:grid-cols-2">
      <div className="relative aspect-[4/5] overflow-hidden bg-ink">
        <Image src={product.image} alt={product.name} fill priority className="object-cover" sizes="(max-width:1024px) 100vw, 50vw" />
        {product.tag && (
          <span className="absolute left-4 top-4 bg-ember px-2 py-1 font-mono text-[10px] uppercase tracking-widest text-bone">
            {product.tag}
          </span>
        )}
      </div>
      <div>
        <Eyebrow>{product.type}</Eyebrow>
        <h1 className="font-display mt-2 text-5xl md:text-7xl">{product.name}</h1>
        <div className="mt-4 flex flex-wrap items-baseline gap-4">
          <p className="font-mono text-2xl">{money(product.priceCents)}</p>
          {product.compareAtCents ? (
            <p className="font-mono text-muted-foreground line-through">{money(product.compareAtCents)}</p>
          ) : null}
          <span className="bg-ember/15 px-3 py-1 font-mono text-xs uppercase tracking-widest text-ember">
            +{product.entryValue} entries
            {giveaway?.multiplier && giveaway.multiplier > 1 ? ` · up to ${product.entryValue * giveaway.multiplier} with ${giveaway.multiplier}X` : ""}
          </span>
        </div>
        <p className="mt-6 max-w-xl text-muted-foreground">{product.description}</p>
        <div className="mt-8">
          <AddToCart product={product} />
        </div>
        <ComplianceNote className="mt-8" />
        <p className="mt-4 font-mono text-xs uppercase tracking-widest text-muted-foreground">
          Active giveaway:{" "}
          <Link href="/giveaway" className="text-ember underline">
            {giveaway?.code ?? "—"}
          </Link>{" "}
          ·{" "}
          <Link href="/rules" className="underline">
            Official Rules
          </Link>{" "}
          ·{" "}
          <Link href="/amoe" className="underline">
            Free AMOE
          </Link>
        </p>
        <p className="mt-2 text-sm text-muted-foreground">Inventory: {product.inventory} in stock</p>
      </div>
    </div>
  );
}
