import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export const adminInput =
  "w-full border border-border bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-ember";

export function AdminTitle({
  title,
  sub,
  actions,
}: {
  title: string;
  sub?: string;
  actions?: ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
      <div>
        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-ember">Admin</p>
        <h1 className="font-display mt-1 text-4xl md:text-5xl">{title}</h1>
        {sub && <p className="mt-2 max-w-2xl text-sm text-muted-foreground">{sub}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

export function Flash({ ok, err }: { ok?: string; err?: string }) {
  if (!ok && !err) return null;
  return (
    <div
      role={err ? "alert" : "status"}
      className={cn(
        "mb-6 border-l-2 px-4 py-3 text-sm",
        err ? "border-red-500 bg-red-500/10 text-red-300" : "border-emerald-500 bg-emerald-500/10 text-emerald-300",
      )}
    >
      {err ?? ok}
    </div>
  );
}

export function Card({
  title,
  children,
  className,
  right,
}: {
  title?: string;
  children: ReactNode;
  className?: string;
  right?: ReactNode;
}) {
  return (
    <section className={cn("min-w-0 border border-border bg-card p-5", className)}>
      {(title || right) && (
        <div className="mb-4 flex items-center justify-between gap-3">
          {title && <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">{title}</h2>}
          {right}
        </div>
      )}
      {children}
    </section>
  );
}

export function Stat({ label, value, hint, accent }: { label: string; value: ReactNode; hint?: string; accent?: boolean }) {
  return (
    <div className="border border-border bg-card p-4">
      <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{label}</p>
      <p className={cn("font-display mt-1 text-4xl", accent && "text-ember")}>{value}</p>
      {hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}

export function Field({
  label,
  children,
  hint,
  className,
}: {
  label: string;
  children: ReactNode;
  hint?: string;
  className?: string;
}) {
  return (
    <label className={cn("block", className)}>
      <span className="mb-1 block font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-xs text-muted-foreground">{hint}</span>}
    </label>
  );
}

const pillTones: Record<string, string> = {
  green: "border-emerald-500/50 text-emerald-300",
  amber: "border-amber-500/50 text-amber-300",
  red: "border-red-500/50 text-red-300",
  ember: "border-ember/60 text-ember",
  grey: "border-border text-muted-foreground",
};

export function Pill({ children, tone = "grey" }: { children: ReactNode; tone?: keyof typeof pillTones }) {
  return (
    <span className={cn("inline-block border px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider", pillTones[tone])}>
      {children}
    </span>
  );
}

export function LinkBtn({
  href,
  children,
  variant = "ghost",
  download,
}: {
  href: string;
  children: ReactNode;
  variant?: "ember" | "ghost";
  download?: boolean;
}) {
  const cls = cn(
    "inline-flex items-center gap-2 px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors",
    variant === "ember" ? "bg-ember text-bone hover:bg-ember-deep" : "border border-border hover:border-ember hover:text-ember",
  );
  return download ? (
    <a href={href} className={cls}>
      {children}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

export function Table({ head, children, empty }: { head: string[]; children: ReactNode; empty?: string }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
          <tr>
            {head.map((h) => (
              <th key={h} className="px-2 py-2 font-normal">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">{children}</tbody>
      </table>
      {empty && <p className="px-2 py-6 text-sm text-muted-foreground">{empty}</p>}
    </div>
  );
}

export function fmtDate(d: Date | string | null | undefined) {
  if (!d) return "—";
  return new Date(d).toLocaleString("en-CA", {
    timeZone: "America/St_Johns",
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function toLocalInput(d: Date | null | undefined) {
  if (!d) return "";
  return new Date(d).toISOString().slice(0, 16);
}
