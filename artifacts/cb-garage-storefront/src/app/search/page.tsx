import { getProducts } from "@/lib/catalog";
import { PageHero, ProductCard } from "@/components/ui-bits";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const products = q ? await getProducts({ q }) : [];

  return (
    <>
      <PageHero eyebrow="Search" title={q ? `Results for “${q}”` : "Search the garage"} sub={`${products.length} products`} />
      <div className="mx-auto max-w-7xl px-5 py-12">
        <div className="grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 lg:grid-cols-4">
          {products.map((p, i) => (
            <ProductCard key={p.id} p={p} i={i} />
          ))}
        </div>
        {q && products.length === 0 && <p className="text-muted-foreground">No matches. Try hoodie, flannel, or spray.</p>}
      </div>
    </>
  );
}
