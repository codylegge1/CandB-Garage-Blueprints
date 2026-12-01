export const dynamic = "force-dynamic";

import Link from "next/link";
import Image from "next/image";
import { Star } from "lucide-react";
import {
  getActiveGiveaway,
  getMembershipProducts,
  getPastWinners,
  getProducts,
  getQuickEntryProducts,
} from "@/lib/catalog";
import { ComplianceNote, Countdown, Eyebrow, Faq, ProductCard, Reveal, SectionHead } from "@/components/ui-bits";
import { HomeTiers } from "@/components/home-tiers";
import { money } from "@/lib/utils";
import { btnCls } from "@/lib/styles";

export default async function HomePage() {
  const [giveaway, newDrops, featured, lastChance, limited, quick, members, winners] =
    await Promise.all([
      getActiveGiveaway(),
      getProducts({ collection: "new-drops", take: 4 }),
      getProducts({ collection: "featured", take: 8 }),
      getProducts({ collection: "last-chance", take: 4 }),
      getProducts({ collection: "newest-crb-designs", take: 3 }),
      getQuickEntryProducts(),
      getMembershipProducts(),
      getPastWinners(),
    ]);

  const reviews: [string, string, string][] = [
    ["Heaviest tee I own. Washed it twenty times and the badge still looks new.", "Cody H.", "Badge Tee"],
    ["The Ember hoodie is the color of a hot exhaust manifold. Exactly what I wanted.", "Brianna S.", "Ember Hoodie"],
    ["The AIO spray took road film off my bumper with one wipe.", "Luis V.", "AIO Spray"],
    ["Flannel fits like it was cut for somebody who actually works.", "Hank D.", "Timberline Flannel"],
  ];

  const faq: [string, string][] = [
    [
      "Do I need to buy something to enter?",
      "NO. No purchase is necessary. Free alternate method of entry (AMOE) is available at /amoe. Paid and free entries share the same exportable ledger for the third-party draw.",
    ],
    [
      "How do shop-to-enter entries work?",
      "Every eligible product carries an entry value. On successful payment (or demo checkout), entries are credited to the active giveaway, with any active site-wide multiplier applied.",
    ],
    [
      "Are free entries treated the same as paid?",
      "Yes. Free AMOE entries have equal dignity with paid entries and are exported together for the draw.",
    ],
    [
      "Where are the Official Rules?",
      "Official Rules are at /rules and linked from every giveaway page, the footer, and product pages with entry badges.",
    ],
  ];

  return (
    <>
      <section className="relative min-h-[92dvh] overflow-hidden bg-ink text-bone">
        <Image
          src="/images/blueprints/cb-editorial-truck-v3.jpg"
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
            {giveaway?.code ?? "CCG9"} / Active build
          </p>
          <h1 className="font-display mt-4 text-[17vw] leading-[0.85] md:text-[9.5rem]">
            <span className="block">Built</span>
            <span className="block">in the bay.</span>
            <span className="block text-ember">Given away.</span>
          </h1>
          <div className="mt-8 flex flex-wrap items-end gap-8">
            <p className="max-w-md text-bone/75">
              Wear the badge, back the shop, and get a shot at the truck we spent the season building.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/giveaway" className={btnCls("ember")}>
                See the {giveaway?.code ?? "CCG9"} build
              </Link>
              <Link href="/collections/all-products" className={btnCls("ghost")}>
                Shop the rack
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
                Limited-time site-wide entry multiplier on qualifying purchases. Free AMOE entries are not multiplied —
                equal chance structure per Official Rules.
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
          <Eyebrow>The giveaway</Eyebrow>
          <h2 className="font-display mt-3 text-6xl md:text-8xl">Every order puts you in the driver&apos;s seat.</h2>
          <p className="mt-6 max-w-lg text-lg text-muted-foreground">
            Each piece of merch carries bonus entries into the active build. Members stack automatic entries every
            cycle. Or enter free via AMOE — same ledger, same draw.
          </p>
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

      <section className="mx-auto max-w-7xl px-5 py-24">
        <SectionHead eyebrow="Fresh off the press" title="New Drops" link={{ href: "/collections/new-drops", label: "All new" }} />
        <div className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
          {newDrops.map((p, i) => (
            <ProductCard key={p.slug} p={p} i={i} />
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden bg-ember text-bone">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-20 lg:grid-cols-[1fr_1.3fr]">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.3em]">C&amp;B Limited / numbered runs</p>
            <h2 className="font-display mt-3 text-7xl md:text-9xl">When it&apos;s gone, it&apos;s gone.</h2>
            <p className="mt-5 max-w-md text-bone/85">Designs pulled straight off the shop wall, printed once, never restocked.</p>
            <Link href="/collections/newest-crb-designs" className={`${btnCls("ink")} mt-8`}>
              Shop Limited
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

      <section className="mx-auto max-w-7xl px-5 py-24">
        <SectionHead eyebrow="Crew picks" title="Best Sellers" link={{ href: "/collections/featured", label: "View all" }} />
        <div className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
          {featured.map((p, i) => (
            <ProductCard key={p.slug} p={p} i={i} />
          ))}
        </div>
      </section>

      <section className="relative h-[60vh] min-h-[380px] overflow-hidden bg-ink">
        <Image src="/images/engine.jpg" alt="Polished turbo in a custom engine bay" fill className="object-cover opacity-70" sizes="100vw" />
        <div className="relative mx-auto flex h-full max-w-7xl items-center px-5">
          <Reveal>
            <p className="font-display max-w-3xl text-6xl text-bone md:text-8xl">
              Turbo in the logo. <span className="text-ember">Boost in everything.</span>
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24">
        <SectionHead eyebrow="Final sizes" title="Last Chance" link={{ href: "/collections/last-chance", label: "Grab them" }} />
        <div className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
          {lastChance.map((p, i) => (
            <ProductCard key={p.slug} p={p} i={i} />
          ))}
        </div>
      </section>

      <section className="border-y border-ink/15 bg-bone-2 py-24 text-ink">
        <div className="mx-auto max-w-7xl px-5">
          <SectionHead eyebrow="From the crew" title="Reviews" />
          <div className="grid gap-px bg-ink/15 md:grid-cols-2">
            {reviews.map(([q, n, item], i) => (
              <Reveal key={n} delay={i * 0.05} className="bg-bone-2 p-8">
                <div className="flex gap-1 text-ember" aria-label="5 of 5 stars">
                  {Array.from({ length: 5 }).map((_, k) => (
                    <Star key={k} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-4 text-xl font-medium leading-snug">&ldquo;{q}&rdquo;</p>
                <p className="mt-4 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  {n} / {item}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-24 lg:grid-cols-[1fr_1.5fr]">
        <div>
          <Eyebrow>Questions</Eyebrow>
          <h2 className="font-display mt-2 text-6xl md:text-7xl">Straight answers.</h2>
          <Link href="/amoe" className={`${btnCls("ink")} mt-8`}>
            Enter free (AMOE)
          </Link>
        </div>
        <Faq items={faq} />
      </section>
    </>
  );
}
