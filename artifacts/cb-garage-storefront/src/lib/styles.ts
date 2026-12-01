import { cn } from "@/lib/utils";

export const btnCls = (v: "ember" | "ink" | "ghost" = "ember") =>
  cn(
    "inline-flex items-center justify-center gap-2 px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.2em] transition-colors",
    v === "ember" && "bg-ember text-bone hover:bg-ember-deep",
    v === "ink" && "bg-ink text-bone hover:bg-ink-2",
    v === "ghost" && "border border-current hover:bg-bone hover:text-ink",
  );

export const inputCls =
  "w-full border border-ink/25 bg-card px-4 py-3 text-sm outline-none focus:border-ember";
