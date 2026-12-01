"use client";

import { useState } from "react";
import Link from "next/link";
import { Eyebrow, Reveal } from "@/components/ui-bits";
import { cn, money } from "@/lib/utils";

type Tier = {
  slug: string;
  name: string;
  priceCents: number;
  entryValue: number;
  tag?: string | null;
};

export function HomeTiers({ quick, members }: { quick: Tier[]; members: Tier[] }) {
  const [tab, setTab] = useState<"quick" | "member">("quick");
  const list = tab === "quick" ? quick : members;

  return (
    <>
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
        <div>
          <Eyebrow>Get in</Eyebrow>
          <h2 className="font-display mt-2 text-6xl md:text-8xl">Pick your gear ratio.</h2>
        </div>
        <div role="tablist" className="flex border border-white/20 p-1">
          {(["quick", "member"] as const).map((k) => (
            <button
              key={k}
              role="tab"
              aria-selected={tab === k}
              onClick={() => setTab(k)}
              className={cn(
                "px-5 py-2.5 font-mono text-xs uppercase tracking-widest",
                tab === k ? "bg-ember" : "text-bone/70",
              )}
            >
              {k === "quick" ? "Quick Entries" : "Membership"}
            </button>
          ))}
        </div>
      </div>
      <div className="grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
        {list.map((t, i) => (
          <Reveal key={t.slug} delay={i * 0.06} className="h-full">
            <Link
              href={`/products/${t.slug}`}
              className={cn(
                "group flex h-full flex-col bg-ink p-6 text-bone transition-colors hover:bg-ink-2",
                i === 2 && "outline outline-2 -outline-offset-2 outline-ember",
              )}
            >
              <p className="font-mono text-[10px] uppercase tracking-widest text-bone/60">
                {t.tag ?? `Tier ${i + 1}`}
              </p>
              <h3 className="font-display mt-1 text-4xl">{t.name.replace(/ Quick Entry Pack| Crew Membership/g, "")}</h3>
              <p className="font-display mt-4 text-6xl text-ember">{t.entryValue.toLocaleString()}</p>
              <p className="font-mono text-[10px] uppercase tracking-widest text-bone/60">
                entries{tab === "member" ? " / month" : ""}
              </p>
              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                <span className="font-mono">
                  {money(t.priceCents)}
                  {tab === "member" && <span className="text-bone/50">/mo</span>}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-widest group-hover:text-ember">
                  Select -&gt;
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </>
  );
}
