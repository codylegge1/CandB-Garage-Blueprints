export const dynamic = "force-dynamic";

import Link from "next/link";
import { notFound } from "next/navigation";
import { getActiveGiveaway, getProductBySlug } from "@/lib/catalog";
import { AddToCart } from "@/components/add-to-cart";
import { ComplianceNote, Eyebrow } from "@/components/ui-bits";
import { ProductGallery } from "@/components/product-gallery";
import { money } from "@/lib/utils";

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [product, giveaway] = await Promise.all([getProductBySlug(slug), getActiveGiveaway()]);
  if (!product || !product.active) notFound();

  return (
    <div className="mx-auto grid max-w-7xl gap-8 px-5 py-6 pb-28 sm:py-12 lg:grid-cols-2 lg:gap-12 lg:pb-12">
      <ProductGallery images={[product.image, ...product.gallery.filter((g) => g !== product.image)]} alt={product.name} tag={product.tag} />
      <div>
        <Eyebrow>{product.type}</Eyebrow>
        <h1 className="font-display mt-2 text-4xl sm:text-5xl md:text-7xl">{product.name}</h1>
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
        <p className="mt-6 max-w-xl whitespace-pre-line text-muted-foreground">{product.description}</p>
        {product.details.length > 0 && (
          <ul className="mt-5 max-w-xl list-none space-y-1.5 text-sm">
            {product.details.map((d) => (
              <li key={d} className="flex gap-2"><span className="text-ember">—</span>{d}</li>
            ))}
          </ul>
        )}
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
        {!product.isMembership && !product.isQuickEntry && (
          <p className={`mt-2 text-sm ${product.inventory <= 10 ? "text-amber-300" : "text-muted-foreground"}`}>
            {product.inventory <= 0 ? "Sold out" : product.inventory <= 10 ? `Only ${product.inventory} left` : "In stock"}
          </p>
        )}
      </div>
    </div>
  );
}
