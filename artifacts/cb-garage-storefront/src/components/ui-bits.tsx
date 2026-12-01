"use client";

import { useEffect, useState, type ButtonHTMLAttributes, type ReactNode } from "react";
import Link from "next/link";
import Image from "@/components/photo";
import { motion } from "framer-motion";
import { Minus, Plus, Info } from "lucide-react";
import { cn, money } from "@/lib/utils";
import { btnCls, inputCls } from "@/lib/styles";

export { btnCls, inputCls };

export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function BrandMark({ size = 44, className }: { size?: number; className?: string }) {
  return (
    <Image
      src="/brand/logo.jpg"
      alt="C&B Garage Custom Builds"
      width={size}
      height={size}
      className={cn("rounded-full object-cover", className)}
      style={{ width: size, height: size }}
      priority={size >= 48}
    />
  );
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("font-mono text-xs uppercase tracking-[0.25em] text-ember", className)}>{children}</p>;
}

export function SectionHead({
  eyebrow,
  title,
  link,
  dark,
}: {
  eyebrow: string;
  title: string;
  link?: { href: string; label: string };
  dark?: boolean;
}) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className={cn("font-display mt-2 text-5xl md:text-7xl", dark && "text-bone")}>{title}</h2>
      </div>
      {link && (
        <Link
          href={link.href}
          className={cn(
            "group font-mono text-xs uppercase tracking-widest underline-offset-4 hover:underline",
            dark ? "text-bone" : "text-ink",
          )}
        >
          {link.label}{" "}
          <span className="inline-block transition-transform group-hover:translate-x-1">-&gt;</span>
        </Link>
      )}
    </div>
  );
}

export type ProductCardData = {
  slug: string;
  name: string;
  image: string;
  type: string;
  tag?: string | null;
  priceCents: number;
  compareAtCents?: number | null;
  entryValue: number;
};

export function ProductCard({ p, i = 0 }: { p: ProductCardData; i?: number }) {
  return (
    <Reveal delay={(i % 4) * 0.06}>
      <Link href={`/products/${p.slug}`} className="group block">
        <div className="relative aspect-[4/5] overflow-hidden bg-ink">
          <Image
            src={p.image}
            alt={p.name}
            fill
            sizes="(max-width:768px) 50vw, 25vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          {p.tag && (
            <span className="absolute left-3 top-3 bg-ember px-2 py-1 font-mono text-[10px] uppercase tracking-widest text-bone">
              {p.tag}
            </span>
          )}
          <span className="absolute bottom-3 right-3 bg-bone/90 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-ink">
            +{p.entryValue} entries
          </span>
        </div>
        <div className="mt-3 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{p.type}</p>
            <h3 className="font-semibold leading-tight group-hover:text-ember">{p.name}</h3>
          </div>
          <div className="shrink-0 text-right font-mono text-sm">
            <span>{money(p.priceCents)}</span>
            {p.compareAtCents ? (
              <span className="block text-xs text-muted-foreground line-through">{money(p.compareAtCents)}</span>
            ) : null}
          </div>
        </div>
      </Link>
    </Reveal>
  );
}

export function Faq({ items, dark }: { items: [string, string][]; dark?: boolean }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className={cn("divide-y border-y", dark ? "divide-white/15 border-white/15" : "divide-ink/15 border-ink/15")}>
      {items.map(([q, a], i) => (
        <div key={q}>
          <h3>
            <button
              aria-expanded={open === i}
              onClick={() => setOpen(open === i ? null : i)}
              className="flex w-full items-center justify-between gap-6 py-5 text-left text-lg font-semibold"
            >
              {q}
              {open === i ? <Minus className="h-5 w-5 shrink-0 text-ember" /> : <Plus className="h-5 w-5 shrink-0" />}
            </button>
          </h3>
          {open === i && <p className={cn("max-w-2xl pb-6", dark ? "text-bone/70" : "text-muted-foreground")}>{a}</p>}
        </div>
      ))}
    </div>
  );
}

export function Countdown({ endsAt }: { endsAt: string | Date }) {
  const end = typeof endsAt === "string" ? new Date(endsAt).getTime() : endsAt.getTime();
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  let d = Math.max(0, end - (now ?? end)) / 1000;
  const parts = [
    ["Days", Math.floor(d / 86400)],
    ["Hrs", Math.floor((d %= 86400) / 3600)],
    ["Min", Math.floor((d % 3600) / 60)],
    ["Sec", Math.floor(d % 60)],
  ] as const;
  return (
    <div className="flex gap-2" aria-label="Giveaway countdown">
      {parts.map(([l, v]) => (
        <div key={l} className="min-w-[64px] border border-white/20 bg-white/5 px-3 py-2 text-center">
          <div className="font-display text-3xl tabular-nums md:text-4xl">{now === null ? "--" : String(v).padStart(2, "0")}</div>
          <div className="font-mono text-[10px] uppercase tracking-widest opacity-70">{l}</div>
        </div>
      ))}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  sub,
  image,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  image?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-ink text-bone">
      {image && (
        <Image src={image} alt="" fill priority className="object-cover opacity-40" sizes="100vw" />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-transparent" />
      <div className="relative mx-auto max-w-7xl px-5 pb-14 pt-24 md:pb-20 md:pt-32">
        <Eyebrow>{eyebrow}</Eyebrow>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="font-display mt-3 max-w-4xl text-6xl md:text-8xl"
        >
          {title}
        </motion.h1>
        {sub && <p className="mt-5 max-w-xl text-bone/75">{sub}</p>}
      </div>
    </section>
  );
}

export function Btn({
  children,
  className,
  variant = "ember",
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "ember" | "ink" | "ghost" }) {
  return (
    <button
      {...rest}
      className={cn(
        "inline-flex items-center justify-center gap-2 px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.2em] transition-colors disabled:cursor-not-allowed disabled:opacity-50",
        variant === "ember" && "bg-ember text-bone hover:bg-ember-deep",
        variant === "ink" && "bg-ink text-bone hover:bg-ink-2",
        variant === "ghost" && "border border-current hover:bg-ink hover:text-bone",
        className,
      )}
    >
      {children}
    </button>
  );
}

export function ComplianceNote({ className, dark = true }: { className?: string; dark?: boolean }) {
  return (
    <div
      role="note"
      className={cn(
        "flex items-start gap-2 border-l-2 border-brass px-3 py-2 font-mono text-[11px] uppercase tracking-wider",
        dark ? "bg-white/5 text-bone/90" : "bg-ember/10 text-ink",
        className,
      )}
    >
      <Info className="mt-px h-3.5 w-3.5 shrink-0 text-ember" aria-hidden />
      <span>
        NO PURCHASE NECESSARY. Free AMOE at{" "}
        <Link href="/amoe" className="underline underline-offset-2">
          /amoe
        </Link>
        . Official Rules:{" "}
        <Link href="/rules" className="underline underline-offset-2">
          /rules
        </Link>
        . A purchase will not increase your chances of winning.
      </span>
    </div>
  );
}
