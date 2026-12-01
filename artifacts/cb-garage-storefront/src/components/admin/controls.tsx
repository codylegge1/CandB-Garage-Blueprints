"use client";

import { useFormStatus } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Submit({
  children,
  variant = "ember",
  confirm,
  className,
}: {
  children: ReactNode;
  variant?: "ember" | "ink" | "ghost" | "danger";
  confirm?: string;
  className?: string;
}) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      onClick={(e) => {
        if (confirm && !window.confirm(confirm)) e.preventDefault();
      }}
      className={cn(
        "inline-flex items-center justify-center gap-2 px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors disabled:cursor-wait disabled:opacity-50",
        variant === "ember" && "bg-ember text-bone hover:bg-ember-deep",
        variant === "ink" && "bg-bone text-ink hover:bg-bone-2",
        variant === "ghost" && "border border-border text-foreground hover:border-ember hover:text-ember",
        variant === "danger" && "border border-red-500/60 text-red-400 hover:bg-red-500 hover:text-white",
        className,
      )}
    >
      {pending ? "Working…" : children}
    </button>
  );
}

export function AdminNav({ items }: { items: { href: string; label: string; badge?: number }[] }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Admin" className="flex gap-1 overflow-x-auto lg:flex-col">
      {items.map((i) => {
        const active = i.href === "/admin" ? pathname === "/admin" : pathname.startsWith(i.href);
        return (
          <Link
            key={i.href}
            href={i.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex items-center justify-between gap-3 whitespace-nowrap border-l-2 px-3 py-2 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors",
              active
                ? "border-ember bg-ember/10 text-ember"
                : "border-transparent text-muted-foreground hover:border-border hover:text-foreground",
            )}
          >
            {i.label}
            {i.badge ? (
              <span className="rounded-sm bg-ember px-1.5 py-0.5 text-[10px] text-bone">{i.badge}</span>
            ) : null}
          </Link>
        );
      })}
    </nav>
  );
}
