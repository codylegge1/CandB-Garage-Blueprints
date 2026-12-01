"use client";

import { useEffect, useRef, useState } from "react";
import { money } from "@/lib/utils";
import { useCart } from "@/lib/cart";
import { Btn } from "@/components/ui-bits";
import { cn } from "@/lib/utils";

type Props = {
  product: {
    id: string;
    slug: string;
    name: string;
    image: string;
    priceCents: number;
    entryValue: number;
    colors: string[];
    sizes: string[];
    isQuickEntry: boolean;
    isMembership: boolean;
    inventory: number;
  };
};

export function AddToCart({ product }: Props) {
  const { add } = useCart();
  const [color, setColor] = useState(product.colors[0] ?? "Default");
  const [size, setSize] = useState(product.sizes[0] ?? "One Size");
  const [qty, setQty] = useState(1);
  const [msg, setMsg] = useState("");
  const [stuck, setStuck] = useState(false);
  const anchor = useRef<HTMLDivElement>(null);
  const physical = !product.isMembership && !product.isQuickEntry;
  const soldOut = physical && product.inventory <= 0;
  const maxQty = physical ? Math.max(1, Math.min(20, product.inventory)) : product.isMembership ? 1 : 20;

  useEffect(() => {
    const el = anchor.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setStuck(!e.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const submit = () => {
    if (soldOut) return;
    add({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.image,
      priceCents: product.priceCents,
      entryValue: product.entryValue,
      color,
      size,
      quantity: qty,
      isQuickEntry: product.isQuickEntry,
      isMembership: product.isMembership,
    });
    setMsg(`Added ${qty} × ${product.name} (+${product.entryValue * qty} entries)`);
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="mb-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Color</p>
        <div className="flex flex-wrap gap-2">
          {product.colors.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setColor(c)}
              className={cn(
                "min-h-11 min-w-11 border px-3 py-2 text-sm",
                color === c ? "border-ember bg-ember/10 text-ember" : "border-border",
              )}
            >
              {c}
            </button>
          ))}
        </div>
      </div>
      <div>
        <p className="mb-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Size</p>
        <div className="flex flex-wrap gap-2">
          {product.sizes.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSize(s)}
              className={cn(
                "min-h-11 min-w-11 border px-3 py-2 text-sm",
                size === s ? "border-ember bg-ember/10 text-ember" : "border-border",
              )}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-4">
        <label className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground" htmlFor="qty">
          Qty
        </label>
        <input
          id="qty"
          type="number"
          min={1}
          max={maxQty}
          value={qty}
          onChange={(e) => setQty(Math.max(1, Math.min(maxQty, Number(e.target.value) || 1)))}
          inputMode="numeric" className="h-11 w-20 border border-border bg-card px-3 py-2 text-base"
        />
      </div>
      <div ref={anchor}>
        <Btn type="button" onClick={submit} disabled={soldOut} className="w-full sm:w-auto">
          {soldOut ? "Sold out" : `Add to bag · +${product.entryValue * qty} entries`}
        </Btn>
      </div>
      {stuck && !soldOut && (
        <div className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-3 border-t border-white/10 bg-ink/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur lg:hidden">
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold">{product.name}</p>
            <p className="truncate font-mono text-xs text-muted-foreground">{msg ? "Added to bag" : `${money(product.priceCents * qty)} · +${product.entryValue * qty} entries`}</p>
          </div>
          <Btn type="button" onClick={submit} className="shrink-0 !px-5">Add to bag</Btn>
        </div>
      )}
      {msg && <p className="font-mono text-xs text-brass">{msg}</p>}
    </div>
  );
}
