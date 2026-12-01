"use client";

import { useFormStatus } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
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

type NavItem = { href: string; label: string; badge?: number };
export type NavGroup = { title: string; items: NavItem[] };

export function AdminNav({ groups, email }: { groups: NavGroup[]; email: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);
  const flat = groups.flatMap((g) => g.items);
  const active = flat.find((i) => (i.href === "/admin" ? pathname === "/admin" : pathname.startsWith(i.href)));
  const pending = flat.reduce((n, i) => n + (i.badge ?? 0), 0);

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="admin-nav"
        className="flex min-h-11 w-full items-center justify-between border border-border bg-card px-4 font-mono text-[11px] uppercase tracking-[0.18em] lg:hidden"
      >
        <span>
          <span className="text-muted-foreground">Menu · </span>
          {active?.label ?? "Admin"}
        </span>
        <span className="flex items-center gap-2">
          {pending > 0 && <span className="rounded-sm bg-ember px-1.5 py-0.5 text-[10px] text-bone">{pending}</span>}
          <span aria-hidden>{open ? "✕" : "☰"}</span>
        </span>
      </button>
      <nav id="admin-nav" aria-label="Admin" className={cn("mt-2 space-y-5 lg:mt-0 lg:block", open ? "block" : "hidden")}>
        {groups.map((g) => (
          <div key={g.title}>
            <p className="mb-1 px-3 font-mono text-[10px] uppercase tracking-[0.25em] text-ember">{g.title}</p>
            <ul className="grid grid-cols-2 gap-x-1 sm:grid-cols-3 lg:grid-cols-1">
              {g.items.map((i) => {
                const isActive = i.href === "/admin" ? pathname === "/admin" : pathname.startsWith(i.href);
                return (
                  <li key={i.href}>
                    <Link
                      href={i.href}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "flex min-h-11 items-center justify-between gap-3 border-l-2 px-3 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors lg:min-h-0",
                        isActive
                          ? "border-ember bg-ember/10 text-ember"
                          : "border-transparent text-muted-foreground hover:border-border hover:text-foreground",
                      )}
                    >
                      {i.label}
                      {i.badge ? <span className="rounded-sm bg-ember px-1.5 py-0.5 text-[10px] text-bone">{i.badge}</span> : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
        <p className="px-3 font-mono text-[10px] text-muted-foreground">{email}</p>
      </nav>
    </div>
  );
}

export function SelectAll({ form, name }: { form: string; name: string }) {
  return (
    <input
      type="checkbox"
      aria-label="Select all"
      onChange={(e) => {
        document
          .querySelectorAll<HTMLInputElement>(`input[type=checkbox][form="${form}"][name="${name}"]`)
          .forEach((c) => (c.checked = e.currentTarget.checked));
      }}
    />
  );
}
