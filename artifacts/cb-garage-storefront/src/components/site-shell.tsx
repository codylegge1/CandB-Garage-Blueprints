import { SiteFooter, SiteHeader } from "@/components/site-header";
import { getCollections } from "@/lib/catalog";
import { getContent, lines } from "@/lib/content";
import type { ReactNode } from "react";

export async function SiteShell({ children }: { children: ReactNode }) {
  const [collections, c] = await Promise.all([getCollections(), getContent()]);
  const socials = (
    [
      ["Instagram", c.social_instagram],
      ["Facebook", c.social_facebook],
      ["YouTube", c.social_youtube],
      ["TikTok", c.social_tiktok],
    ] as [string, string][]
  ).filter(([, u]) => u);
  const shopLinks: [string, string][] = [
    ["Shop All", "/collections/all-products"],
    ...collections.filter((x) => x.slug !== "all-products").slice(0, 5).map((x) => [x.title, `/collections/${x.slug}`] as [string, string]),
  ];
  return (
    <div className="flex min-h-[100dvh] flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-[60] focus:bg-ember focus:p-2 focus:text-bone"
      >
        Skip to content
      </a>
      <SiteHeader
        collections={collections.map((x) => ({ slug: x.slug, title: x.title, groupName: x.groupName }))}
        siteName={c.site_name}
        tagline={c.site_tagline}
        tickerLines={c.ticker_enabled === "on" ? lines(c.ticker_lines) : []}
      />
      <main id="main" className="flex-1">
        {children}
      </main>
      <SiteFooter
        siteName={c.site_name}
        heading={c.footer_heading}
        body={c.footer_body}
        legal={c.footer_legal}
        email={c.contact_email}
        phone={c.contact_phone}
        socials={socials}
        shopLinks={shopLinks}
      />
    </div>
  );
}
