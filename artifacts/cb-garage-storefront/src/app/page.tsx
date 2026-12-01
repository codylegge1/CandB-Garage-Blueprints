export const dynamic = "force-dynamic";

import Link from "next/link";
import Image from "@/components/photo";
import { Star } from "lucide-react";
import {
  getActiveGiveaway,
  getMembershipProducts,
  getFaqs,
  getPastWinners,
  getProducts,
  getReviews,
  getQuickEntryProducts,
} from "@/lib/catalog";
import { ComplianceNote, Countdown, Eyebrow, Faq, ProductCard, Reveal, SectionHead } from "@/components/ui-bits";
import { HomeTiers } from "@/components/home-tiers";
import { getContent } from "@/lib/content";
import { money } from "@/lib/utils";
import { btnCls } from "@/lib/styles";

export default async function HomePage() {
  const c = await getContent();
  const [giveaway, newDrops, featured, lastChance, limited, quick, members, winners, faqRows, reviewRows] =
    await Promise.all([
      getActiveGiveaway(),
      getProducts({ collection: c.home_new_collection, take: 4 }),
      getProducts({ collection: c.home_best_collection, take: 8 }),
      getProducts({ collection: c.home_last_collection, take: 4 }),
      getProducts({ collection: c.home_limited_collection, take: 3 }),
      getQuickEntryProducts(),
      getMembershipProducts(),
      getPastWinners(),
      getFaqs(),
      getReviews(),
    ]);
  const code = giveaway?.code ?? "CCG9";
  const fill = (t: string) => t.replaceAll("{code}", code);
  const faq: [string, string][] = faqRows.map((f) => [f.question, f.answer]);

  return (
    <>
      <section className="relative min-h-[92dvh] overflow-hidden bg-ink text-bone">
        <Image
          src={c.hero_image}
          alt="C&B Garage custom truck — Blueprints concept photography"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent" />
        <div className="relative mx-auto flex min-h-[92dvh] max-w-7xl flex-col justify-end px-5 pb-16">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-ember">
            {code} / Active build
          </p>
          <h1 className="font-display mt-4 text-[17vw] leading-[0.85] md:text-[9.5rem]">
            <span className="block">{c.hero_line1}</span>
            <span className="block">{c.hero_line2}</span>
            <span className="block text-ember">{c.hero_line3}</span>
          </h1>
          <div className="mt-8 flex flex-wrap items-end gap-8">
            <p className="max-w-md text-bone/75">
              {c.hero_sub}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href={c.hero_cta1_href} className={btnCls("ember")}>
                {fill(c.hero_cta1_label)}
              </Link>
              <Link href={c.hero_cta2_href} className={btnCls("ghost")}>
                {fill(c.hero_cta2_label)}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {giveaway && (
        <section className="border-b border-white/10 bg-ink text-bone">
          <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
            <div>
              <Eyebrow>{giveaway.multiplierLabel ?? `${giveaway.multiplier}X Multiplier`}</Eyebrow>
              <p className="font-display mt-2 text-6xl md:text-8xl">
                {giveaway.multiplier}
                <span className="text-ember">X</span>
              </p>
              <p className="mt-3 max-w-lg text-bone/70">
                {c.multiplier_blurb}
              </p>
              <ComplianceNote dark className="mt-6" />
            </div>
            <div>
              <p className="mb-3 font-mono text-[10px] uppercase tracking-widest text-bone/60">Draw countdown</p>
              <Countdown endsAt={giveaway.drawAt} />
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/amoe" className={btnCls("ghost")}>
                  Free entry (AMOE)
                </Link>
                <Link href="/rules" className={btnCls("ghost")}>
                  Official Rules
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      <div className="overflow-hidden border-y border-ink bg-bone-2 py-3 text-ink">
        <div className="marquee flex w-max gap-10 whitespace-nowrap font-mono text-xs uppercase tracking-widest">
          {[...winners, ...winners].map((w, i) => (
            <Link key={`${w.slug}-${i}`} href={`/winners/${w.slug}`} className="hover:text-ember">
              {w.code} / {w.winnerName}, {w.town} / {w.vehicle}
            </Link>
          ))}
        </div>
      </div>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-24 lg:grid-cols-2">
        <Reveal>
          <Eyebrow>{c.home_giveaway_eyebrow}</Eyebrow>
          <h2 className="font-display mt-3 text-5xl sm:text-6xl md:text-8xl">{c.home_giveaway_heading}</h2>
          <p className="mt-6 max-w-lg text-lg text-muted-foreground">{c.home_giveaway_body}</p>
        </Reveal>
        <Reveal delay={0.1} className="relative bg-ink p-8 text-bone md:p-10">
          <div className="hazard absolute left-0 top-0 h-1.5 w-full" />
          <p className="font-mono text-xs uppercase tracking-widest text-ember">Current build</p>
          <h3 className="font-display mt-3 text-5xl">{giveaway?.vehicle ?? "Custom Mega Cab"}</h3>
          <p className="mt-4 text-bone/70">{giveaway?.description}</p>
          <Link href="/giveaway" className={`${btnCls("ember")} mt-8`}>
            Full giveaway details
          </Link>
        </Reveal>
      </section>

      <section className="bg-ink py-24 text-bone">
        <div className="mx-auto max-w-7xl px-5">
          <HomeTiers
            quick={quick.map((p) => ({
              slug: p.slug,
              name: p.name,
              priceCents: p.priceCents,
              entryValue: p.entryValue,
              tag: p.tag,
            }))}
            members={members.map((p) => ({
              slug: p.slug,
              name: p.name,
              priceCents: p.priceCents,
              entryValue: p.entryValue,
              tag: p.tag,
            }))}
          />
          <ComplianceNote dark className="mt-6" />
        </div>
      </section>

      {newDrops.length > 0 && (
      <section className="mx-auto max-w-7xl px-5 py-24">
        <SectionHead eyebrow="Fresh off the press" title={c.home_new_title} link={{ href: `/collections/${c.home_new_collection}`, label: "See all" }} />
        <div className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
          {newDrops.map((p, i) => (
            <ProductCard key={p.slug} p={p} i={i} />
          ))}
        </div>
      </section>
      )}

      <section className="relative overflow-hidden bg-ember text-bone">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-20 lg:grid-cols-[1fr_1.3fr]">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.3em]">{c.home_limited_eyebrow}</p>
            <h2 className="font-display mt-3 text-6xl sm:text-7xl md:text-9xl">{c.home_limited_heading}</h2>
            <p className="mt-5 max-w-md text-bone/85">{c.home_limited_body}</p>
            <Link href={`/collections/${c.home_limited_collection}`} className={`${btnCls("ink")} mt-8`}>
              {c.home_limited_cta}
            </Link>
          </Reveal>
          <div className="grid grid-cols-3 gap-3">
            {limited.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.1} className={i === 1 ? "translate-y-8" : undefined}>
                <Link href={`/products/${p.slug}`} className="group block">
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <Image src={p.image} alt={p.name} fill className="object-cover grayscale transition duration-500 group-hover:grayscale-0" sizes="20vw" />
                  </div>
                  <p className="mt-2 text-sm font-semibold">{p.name}</p>
                  <p className="font-mono text-xs">{money(p.priceCents)}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {featured.length > 0 && (
      <section className="mx-auto max-w-7xl px-5 py-24">
        <SectionHead eyebrow="Crew picks" title={c.home_best_title} link={{ href: `/collections/${c.home_best_collection}`, label: "View all" }} />
        <div className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
          {featured.map((p, i) => (
            <ProductCard key={p.slug} p={p} i={i} />
          ))}
        </div>
      </section>
      )}

      <section className="relative h-[60vh] min-h-[380px] overflow-hidden bg-ink">
        <Image src={c.home_banner_image} alt="" fill className="object-cover opacity-70" sizes="100vw" />
        <div className="relative mx-auto flex h-full max-w-7xl items-center px-5">
          <Reveal>
            <p className="font-display max-w-3xl text-6xl text-bone md:text-8xl">
              {c.home_banner_line1} <span className="text-ember">{c.home_banner_line2}</span>
            </p>
          </Reveal>
        </div>
      </section>

      {lastChance.length > 0 && (
      <section className="mx-auto max-w-7xl px-5 py-24">
        <SectionHead eyebrow="Final sizes" title={c.home_last_title} link={{ href: `/collections/${c.home_last_collection}`, label: "Grab them" }} />
        <div className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
          {lastChance.map((p, i) => (
            <ProductCard key={p.slug} p={p} i={i} />
          ))}
        </div>
      </section>
      )}

      {reviewRows.length > 0 && (
      <section className="border-y border-ink/15 bg-bone-2 py-24 text-ink">
        <div className="mx-auto max-w-7xl px-5">
          <SectionHead eyebrow="From the crew" title={c.home_reviews_title} />
          <div className="grid gap-px bg-ink/15 md:grid-cols-2">
            {reviewRows.map((r, i) => (
              <Reveal key={r.id} delay={i * 0.05} className="bg-bone-2 p-8">
                <div className="flex gap-1 text-ember" aria-label={`${r.rating} of 5 stars`}>
                  {Array.from({ length: r.rating }).map((_, k) => (
                    <Star key={k} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-4 text-xl font-medium leading-snug">&ldquo;{r.quote}&rdquo;</p>
                <p className="mt-4 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  {r.author}{r.item ? ` / ${r.item}` : ""}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      )}

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-24 lg:grid-cols-[1fr_1.5fr]">
        <div>
          <Eyebrow>Questions</Eyebrow>
          <h2 className="font-display mt-2 text-5xl sm:text-6xl md:text-7xl">{c.home_faq_title}</h2>
          <Link href="/amoe" className={`${btnCls("ink")} mt-8`}>
            Enter free (AMOE)
          </Link>
        </div>
        {faq.length > 0 && <Faq items={faq} />}
      </section>
    </>
  );
}
