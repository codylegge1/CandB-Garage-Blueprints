import { cache } from "react";
import { prisma } from "@/lib/prisma";

export type ContentField = {
  key: string;
  label: string;
  kind: "text" | "textarea" | "image" | "url" | "toggle";
  default: string;
  hint?: string;
};

export type ContentGroup = { id: string; title: string; blurb?: string; fields: ContentField[] };

export const CONTENT_GROUPS: ContentGroup[] = [
  {
    id: "brand",
    title: "Brand & contact",
    blurb: "Shown in the header, footer and browser tab.",
    fields: [
      { key: "site_name", label: "Site name", kind: "text", default: "C&B Garage" },
      { key: "site_tagline", label: "Tagline under the logo", kind: "text", default: "Custom Builds / Est. 2026" },
      { key: "meta_description", label: "Search / share description", kind: "textarea", default: "Automotive lifestyle shop-to-enter. Custom truck giveaways, garage apparel, and free AMOE. NO PURCHASE NECESSARY." },
      { key: "contact_email", label: "Contact email", kind: "text", default: "", hint: "Shown on the Contact page and footer when set." },
      { key: "contact_phone", label: "Contact phone", kind: "text", default: "" },
      { key: "social_instagram", label: "Instagram URL", kind: "url", default: "" },
      { key: "social_facebook", label: "Facebook URL", kind: "url", default: "" },
      { key: "social_youtube", label: "YouTube URL", kind: "url", default: "" },
      { key: "social_tiktok", label: "TikTok URL", kind: "url", default: "" },
    ],
  },
  {
    id: "ticker",
    title: "Announcement bar",
    blurb: "The scrolling strip above the header. One message per line.",
    fields: [
      { key: "ticker_enabled", label: "Show announcement bar", kind: "toggle", default: "on" },
      {
        key: "ticker_lines",
        label: "Messages (one per line)",
        kind: "textarea",
        default: "NO PURCHASE NECESSARY — free AMOE at /amoe\nCCG9 build: shop-to-enter live\nPaid + free entries exported together for third-party draw\nOfficial Rules linked on every giveaway page",
      },
    ],
  },
  {
    id: "hero",
    title: "Homepage hero",
    fields: [
      { key: "hero_image", label: "Background image", kind: "image", default: "/images/blueprints/cb-editorial-truck-v3.jpg" },
      { key: "hero_line1", label: "Headline line 1", kind: "text", default: "Built" },
      { key: "hero_line2", label: "Headline line 2", kind: "text", default: "in the bay." },
      { key: "hero_line3", label: "Headline line 3 (orange)", kind: "text", default: "Given away." },
      { key: "hero_sub", label: "Sub-copy", kind: "textarea", default: "Wear the badge, back the shop, and get a shot at the truck we spent the season building." },
      { key: "hero_cta1_label", label: "Primary button label", kind: "text", default: "See the {code} build", hint: "{code} is replaced with the active giveaway code." },
      { key: "hero_cta1_href", label: "Primary button link", kind: "url", default: "/giveaway" },
      { key: "hero_cta2_label", label: "Secondary button label", kind: "text", default: "Shop the rack" },
      { key: "hero_cta2_href", label: "Secondary button link", kind: "url", default: "/collections/all-products" },
    ],
  },
  {
    id: "home-giveaway",
    title: "Homepage giveaway sections",
    fields: [
      { key: "multiplier_blurb", label: "Multiplier band copy", kind: "textarea", default: "Limited-time site-wide entry multiplier on qualifying purchases. Free AMOE entries are not multiplied — equal chance structure per Official Rules." },
      { key: "home_giveaway_eyebrow", label: "Eyebrow", kind: "text", default: "The giveaway" },
      { key: "home_giveaway_heading", label: "Heading", kind: "text", default: "Every order puts you in the driver's seat." },
      { key: "home_giveaway_body", label: "Body", kind: "textarea", default: "Each piece of merch carries bonus entries into the active build. Members stack automatic entries every cycle. Or enter free via AMOE — same ledger, same draw." },
    ],
  },
  {
    id: "home-shop",
    title: "Homepage shop sections",
    blurb: "Pick which collection feeds each rail. Use the collection slug (see Collections).",
    fields: [
      { key: "home_new_title", label: "Rail 1 title", kind: "text", default: "New Drops" },
      { key: "home_new_collection", label: "Rail 1 collection slug", kind: "text", default: "new-drops" },
      { key: "home_limited_eyebrow", label: "Limited band eyebrow", kind: "text", default: "C&B Limited / numbered runs" },
      { key: "home_limited_heading", label: "Limited band heading", kind: "text", default: "When it's gone, it's gone." },
      { key: "home_limited_body", label: "Limited band body", kind: "textarea", default: "Designs pulled straight off the shop wall, printed once, never restocked." },
      { key: "home_limited_collection", label: "Limited band collection slug", kind: "text", default: "newest-crb-designs" },
      { key: "home_limited_cta", label: "Limited band button", kind: "text", default: "Shop Limited" },
      { key: "home_best_title", label: "Rail 2 title", kind: "text", default: "Best Sellers" },
      { key: "home_best_collection", label: "Rail 2 collection slug", kind: "text", default: "featured" },
      { key: "home_banner_image", label: "Full-width banner image", kind: "image", default: "/images/engine.jpg" },
      { key: "home_banner_line1", label: "Banner text", kind: "text", default: "Turbo in the logo." },
      { key: "home_banner_line2", label: "Banner text (orange)", kind: "text", default: "Boost in everything." },
      { key: "home_last_title", label: "Rail 3 title", kind: "text", default: "Last Chance" },
      { key: "home_last_collection", label: "Rail 3 collection slug", kind: "text", default: "last-chance" },
    ],
  },
  {
    id: "home-misc",
    title: "Reviews & FAQ headings",
    blurb: "The reviews and questions themselves are edited under FAQ & reviews.",
    fields: [
      { key: "home_reviews_title", label: "Reviews heading", kind: "text", default: "Reviews" },
      { key: "home_faq_title", label: "FAQ heading", kind: "text", default: "Straight answers." },
    ],
  },
  {
    id: "pages",
    title: "Page banners",
    fields: [
      { key: "members_title", label: "Members page title", kind: "text", default: "Bronze to Platinum" },
      { key: "members_sub", label: "Members page sub-copy", kind: "textarea", default: "Monthly entries, apparel discounts, optional multipliers. Cancel anytime in account." },
      { key: "members_image", label: "Members banner image", kind: "image", default: "/images/build-modern.jpg" },
      { key: "winners_title", label: "Winners page title", kind: "text", default: "Past Winners" },
      { key: "winners_sub", label: "Winners page sub-copy", kind: "text", default: "Keys handed. Builds delivered." },
      { key: "winners_image", label: "Winners banner image", kind: "image", default: "/images/build-c10.jpg" },
      { key: "collection_image", label: "Default collection banner", kind: "image", default: "/images/engine.jpg" },
      { key: "rules_sub", label: "Rules page sub-copy", kind: "text", default: "Skill-testing question required for winner confirmation." },
    ],
  },
  {
    id: "footer",
    title: "Footer",
    fields: [
      { key: "footer_heading", label: "Newsletter heading", kind: "text", default: "Get on the list." },
      { key: "footer_body", label: "Newsletter copy", kind: "text", default: "Drop alerts, build reveals and shop nights." },
      { key: "footer_legal", label: "Legal line", kind: "textarea", default: "NO PURCHASE NECESSARY. Free AMOE at /amoe. Official Rules at /rules. Equal dignity for free and paid entries." },
    ],
  },
];

export const CONTENT_DEFAULTS: Record<string, string> = Object.fromEntries(
  CONTENT_GROUPS.flatMap((g) => g.fields.map((f) => [f.key, f.default])),
);

export const CONTENT_KEYS = new Set(Object.keys(CONTENT_DEFAULTS));

export type Content = Record<string, string>;

export const getContent = cache(async (): Promise<Content> => {
  const rows = await prisma.siteSetting.findMany({ where: { key: { in: [...CONTENT_KEYS] } } });
  const out: Content = { ...CONTENT_DEFAULTS };
  for (const r of rows) out[r.key] = r.value;
  return out;
});

export function lines(v: string) {
  return v
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
}
