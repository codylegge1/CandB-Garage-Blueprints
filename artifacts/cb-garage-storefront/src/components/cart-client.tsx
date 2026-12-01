"use client";

import { useState } from "react";
import Image from "@/components/photo";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { useCart, lineKey } from "@/lib/cart";
import { Btn, ComplianceNote, inputCls } from "@/components/ui-bits";
import { money } from "@/lib/utils";

export function CartClient() {
  const { lines, subtotalCents, entryTotal, setQty, remove, clear } = useCart();
  const { data: session } = useSession();
  const [email, setEmail] = useState(session?.user?.email ?? "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const checkout = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email || session?.user?.email,
          lines: lines.map((l) => ({
            productId: l.productId,
            quantity: l.quantity,
            color: l.color,
            size: l.size,
          })),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Checkout failed");
      clear();
      window.location.href = data.url;
    } catch (e) {
      setError(e instanceof Error ? e.message : "Checkout failed");
      setLoading(false);
    }
  };

  if (lines.length === 0) {
    return (
      <div>
        <p className="text-muted-foreground">Bag is empty.</p>
        <Link href="/collections/all-products" className="mt-4 inline-block text-ember underline">
          Shop all
        </Link>
        <ComplianceNote className="mt-8" />
      </div>
    );
  }

  return (
    <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
      <ul className="divide-y divide-border">
        {lines.map((l) => (
          <li key={lineKey(l)} className="flex gap-4 py-6">
            <div className="relative h-28 w-24 shrink-0 overflow-hidden bg-ink">
              <Image src={l.image} alt={l.name} fill className="object-cover" sizes="96px" />
            </div>
            <div className="flex flex-1 flex-col">
              <div className="flex justify-between gap-4">
                <div>
                  <Link href={`/products/${l.slug}`} className="font-semibold hover:text-ember">
                    {l.name}
                  </Link>
                  <p className="font-mono text-xs text-muted-foreground">
                    {l.color} / {l.size} · +{l.entryValue} entries each
                  </p>
                </div>
                <p className="font-mono">{money(l.priceCents * l.quantity)}</p>
              </div>
              <div className="mt-auto flex items-center gap-3 pt-3">
                <input
                  type="number"
                  min={1}
                  max={20}
                  value={l.quantity}
                  onChange={(e) => setQty(lineKey(l), Number(e.target.value) || 1)}
                  className="w-16 border border-border bg-card px-2 py-1"
                />
                <button type="button" onClick={() => remove(lineKey(l))} className="text-sm text-muted-foreground underline">
                  Remove
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <aside className="border border-border bg-card p-6 h-fit">
        <p className="font-mono text-[10px] uppercase tracking-widest text-ember">Summary</p>
        <div className="mt-4 flex justify-between font-mono">
          <span>Subtotal</span>
          <span>{money(subtotalCents)}</span>
        </div>
        <div className="mt-2 flex justify-between font-mono text-ember">
          <span>Base entries</span>
          <span>+{entryTotal}</span>
        </div>
        {!session?.user && (
          <div className="mt-6">
            <label htmlFor="email" className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              Email for order + entries
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`${inputCls} mt-2`}
              placeholder="you@email.com"
              required
            />
          </div>
        )}
        {error && <p className="mt-4 text-sm text-red-400">{error}</p>}
        <Btn type="button" className="mt-6 w-full" disabled={loading} onClick={checkout}>
          {loading ? "Processing…" : "Checkout"}
        </Btn>
        <p className="mt-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
          Without Stripe keys, demo checkout credits entries immediately.
        </p>
        <ComplianceNote className="mt-6" />
      </aside>
    </div>
  );
}
