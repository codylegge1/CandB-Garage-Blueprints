"use client";

import { useState } from "react";
import Image from "@/components/photo";
import { cn } from "@/lib/utils";

export function ProductGallery({ images, alt, tag }: { images: string[]; alt: string; tag?: string | null }) {
  const [i, setI] = useState(0);
  const list = images.length ? images : ["/images/cb-badge.jpg"];
  return (
    <div className="lg:sticky lg:top-24 lg:self-start">
      <div className="relative aspect-[4/5] overflow-hidden bg-ink">
        <div
          className="flex h-full snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          onScroll={(e) => {
            const el = e.currentTarget;
            setI(Math.round(el.scrollLeft / el.clientWidth));
          }}
          id="pdp-track"
        >
          {list.map((src, k) => (
            <div key={src + k} className="relative h-full w-full shrink-0 snap-center">
              <Image src={src} alt={k === 0 ? alt : `${alt} — view ${k + 1}`} fill priority={k === 0} className="object-cover" sizes="(max-width:1024px) 100vw, 50vw" />
            </div>
          ))}
        </div>
        {tag && (
          <span className="pointer-events-none absolute left-4 top-4 bg-ember px-2 py-1 font-mono text-[10px] uppercase tracking-widest text-bone">
            {tag}
          </span>
        )}
        {list.length > 1 && (
          <span className="pointer-events-none absolute bottom-3 right-3 bg-ink/80 px-2 py-1 font-mono text-[10px] text-bone">
            {i + 1} / {list.length}
          </span>
        )}
      </div>
      {list.length > 1 && (
        <div className="mt-3 grid grid-cols-5 gap-2 sm:grid-cols-6">
          {list.map((src, k) => (
            <button
              key={src + k}
              type="button"
              aria-label={`Show image ${k + 1}`}
              aria-current={i === k}
              onClick={() => {
                const el = document.getElementById("pdp-track");
                el?.scrollTo({ left: k * el.clientWidth, behavior: "smooth" });
                setI(k);
              }}
              className={cn("relative aspect-square overflow-hidden border bg-ink", i === k ? "border-ember" : "border-border opacity-70")}
            >
              <Image src={src} alt="" fill sizes="80px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
