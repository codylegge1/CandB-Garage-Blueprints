export const dynamic = "force-dynamic";

import { notFound } from "next/navigation";
import { getCollectionBySlug, getProducts } from "@/lib/catalog";
import { ComplianceNote, PageHero, ProductCard } from "@/components/ui-bits";

export default async function CollectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const collection = await getCollectionBySlug(slug);
  if (!collection && slug !== "all-products") notFound();

  const products =
    slug === "all-products"
      ? await getProducts()
      : (collection?.products.map((pc) => pc.product).filter((p) => p.active) ?? []);

  const title = collection?.title ?? "Shop All";
  const blurb = collection?.blurb ?? "Everything on the rack.";

  return (
    <>
      <PageHero eyebrow="Collection" title={title} sub={blurb} image="/images/engine.jpg" />
      <div className="mx-auto max-w-7xl px-5 py-12">
        <ComplianceNote className="mb-10" />
        <div className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
          {products.map((p, i) => (
            <ProductCard key={p.id} p={p} i={i} />
          ))}
        </div>
        {products.length === 0 && (
          <p className="text-muted-foreground">No products in this collection yet.</p>
        )}
      </div>
    </>
  );
}
