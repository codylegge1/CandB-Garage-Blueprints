import { SiteFooter, SiteHeader } from "@/components/site-header";
import { getCollections } from "@/lib/catalog";
import type { ReactNode } from "react";

export async function SiteShell({ children }: { children: ReactNode }) {
  const collections = await getCollections();
  return (
    <div className="flex min-h-[100dvh] flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-[60] focus:bg-ember focus:p-2 focus:text-bone"
      >
        Skip to content
      </a>
      <SiteHeader
        collections={collections.map((c) => ({
          slug: c.slug,
          title: c.title,
          groupName: c.groupName,
        }))}
      />
      <main id="main" className="flex-1">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
