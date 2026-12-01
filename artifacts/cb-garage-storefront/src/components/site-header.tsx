"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Search, User, ShoppingBag, Menu, X, ChevronDown } from "lucide-react";
import { BrandMark } from "@/components/ui-bits";
import { useCart } from "@/lib/cart";
import { cn } from "@/lib/utils";

type Col = { slug: string; title: string; groupName: string };

const nav = [
  { href: "/collections/all-products", label: "Shop All", drop: true },
  { href: "/members", label: "Members" },
  { href: "/giveaway", label: "Active Giveaway" },
  { href: "/rules", label: "Rules" },
  { href: "/winners", label: "Winners" },
  { href: "/account/entries", label: "My Entries" },
  { href: "/amoe", label: "Free Entry" },
];

function SearchOverlay({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState("");
  const router = useRouter();
  const submit = (e: FormEvent) => {
    e.preventDefault();
    router.push(`/search?q=${encodeURIComponent(q)}`);
    onClose();
  };
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 overflow-y-auto bg-ink/95 p-5 pt-[max(1.25rem,env(safe-area-inset-top))] text-bone sm:p-6"
      role="dialog"
      aria-label="Search"
    >
      <button onClick={onClose} className="absolute right-3 top-3 grid h-11 w-11 place-items-center sm:right-6 sm:top-6" aria-label="Close search">
        <X />
      </button>
      <form onSubmit={submit} className="mx-auto mt-20 max-w-3xl sm:mt-32">
        <label htmlFor="ov-search" className="font-mono text-xs uppercase tracking-widest text-ember">
          Search the garage
        </label>
        <input
          id="ov-search"
          autoFocus
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Hoodie, flannel, spray..."
          className="font-display mt-4 w-full border-b-2 border-bone/30 bg-transparent pb-3 text-3xl outline-none sm:text-5xl placeholder:text-bone/25 focus:border-ember"
        />
      </form>
    </motion.div>
  );
}

export type ChromeProps = {
  siteName: string;
  tagline: string;
  tickerLines: string[];
};

export function SiteHeader({ collections, siteName, tagline, tickerLines }: { collections: Col[] } & ChromeProps) {
  const pathname = usePathname();
  const { count } = useCart();
  const [mobile, setMobile] = useState(false);
  const [drop, setDrop] = useState(false);
  const [search, setSearch] = useState(false);
  useEffect(() => {
    setMobile(false);
    setDrop(false);
  }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = mobile || search ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobile, search]);
  const groups = ["Shop", "Apparel", "Garage"] as const;

  return (
    <>
      {tickerLines.length > 0 && (
        <div className="overflow-hidden bg-ember py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-bone sm:text-[11px]">
          <div className="marquee flex w-max gap-12 whitespace-nowrap">
            {Array.from({ length: 2 }).flatMap((_, k) =>
              tickerLines.map((t, i) => (
                <span key={`${k}-${i}`}>
                  {t} {"//"}
                </span>
              )),
            )}
          </div>
        </div>
      )}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-ink text-bone">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2 sm:gap-4 sm:px-5 sm:py-3">
          <button className="grid h-11 w-11 place-items-center lg:hidden" onClick={() => setMobile(true)} aria-label="Open menu" aria-expanded={mobile}>
            <Menu />
          </button>
          <Link href="/" className="flex items-center gap-3" aria-label={siteName}>
            <BrandMark size={44} />
            <span className="hidden leading-none sm:block">
              <span className="font-display block text-xl">{siteName}</span>
              <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-bone/60">
                {tagline}
              </span>
            </span>
          </Link>
          <nav className="hidden lg:block" aria-label="Main">
            <ul className="flex items-center gap-1">
              {nav.map((n) =>
                n.drop ? (
                  <li
                    key={n.href}
                    className="relative"
                    onMouseEnter={() => setDrop(true)}
                    onMouseLeave={() => setDrop(false)}
                  >
                    <button
                      aria-expanded={drop}
                      onClick={() => setDrop((d) => !d)}
                      className="flex items-center gap-1 px-3 py-2 text-sm font-semibold hover:text-ember"
                    >
                      {n.label}
                      <ChevronDown className="h-3.5 w-3.5" />
                    </button>
                    <AnimatePresence>
                      {drop && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          className="absolute left-1/2 top-full grid w-[640px] -translate-x-1/2 grid-cols-3 gap-6 border border-white/10 bg-ink-2 p-6 shadow-2xl"
                        >
                          {groups.map((g) => (
                            <div key={g}>
                              <p className="mb-3 font-mono text-[10px] uppercase tracking-widest text-ember">{g}</p>
                              <ul className="space-y-2">
                                {collections
                                  .filter((c) => c.groupName === g)
                                  .map((c) => (
                                    <li key={c.slug}>
                                      <Link
                                        href={`/collections/${c.slug}`}
                                        className="text-sm text-bone/80 hover:text-bone"
                                      >
                                        {c.title}
                                      </Link>
                                    </li>
                                  ))}
                              </ul>
                            </div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                ) : (
                  <li key={n.href}>
                    <Link
                      href={n.href}
                      className={cn(
                        "px-3 py-2 text-sm font-semibold hover:text-ember",
                        pathname === n.href && "text-ember",
                      )}
                    >
                      {n.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>
          <div className="flex items-center sm:gap-1">
            <button onClick={() => setSearch(true)} aria-label="Search" className="grid h-11 w-11 place-items-center">
              <Search className="h-5 w-5" />
            </button>
            <Link href="/account" aria-label="Account" className="hidden h-11 w-11 place-items-center sm:grid">
              <User className="h-5 w-5" />
            </Link>
            <Link href="/cart" aria-label={`Bag, ${count} items`} className="relative grid h-11 w-11 place-items-center">
              <ShoppingBag className="h-5 w-5" />
              {count > 0 && (
                <span className="absolute right-0 top-1 grid h-5 min-w-5 place-items-center rounded-full bg-ember px-1 font-mono text-[10px]">
                  {count}
                </span>
              )}
            </Link>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobile && (
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ ease: [0.2, 0.7, 0.2, 1] }}
            className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-ink p-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-[max(1.25rem,env(safe-area-inset-top))] text-bone sm:p-6"
            role="dialog"
            aria-label="Menu"
          >
            <div className="flex items-center justify-between">
              <BrandMark size={48} />
              <button onClick={() => setMobile(false)} aria-label="Close menu" className="grid h-11 w-11 place-items-center">
                <X />
              </button>
            </div>
            <ul className="mt-8 space-y-1">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="font-display block py-2.5 text-4xl hover:text-ember active:text-ember">
                    {n.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/account" className="font-display block py-2.5 text-4xl hover:text-ember active:text-ember">
                  Account
                </Link>
              </li>
            </ul>
            <p className="mt-8 font-mono text-[10px] uppercase tracking-widest text-ember">Collections</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {collections.map((c) => (
                <Link key={c.slug} href={`/collections/${c.slug}`} className="border border-white/20 px-3 py-2.5 text-sm">
                  {c.title}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
        {search && <SearchOverlay onClose={() => setSearch(false)} />}
      </AnimatePresence>
    </>
  );
}

export type FooterProps = {
  siteName: string;
  heading: string;
  body: string;
  legal: string;
  email: string;
  phone: string;
  socials: [string, string][];
  shopLinks: [string, string][];
};

export function SiteFooter({ siteName, heading, body, legal, email: email_, phone, socials, shopLinks }: FooterProps) {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const submit = (e: FormEvent) => {
    e.preventDefault();
    setMsg(/\S+@\S+\.\S+/.test(email) ? "You're on the list — we'll only email drop alerts." : "Enter a valid email.");
  };
  const cols: [string, [string, string][]][] = [
    ["Shop", shopLinks],
    [
      "Giveaways",
      [
        ["Active Giveaway", "/giveaway"],
        ["Membership", "/members"],
        ["Official Rules", "/rules"],
        ["Past Winners", "/winners"],
        ["My Entries", "/account/entries"],
        ["Free Entry (AMOE)", "/amoe"],
      ],
    ],
    [
      "Policies",
      [
        ["Contact", "/policies/contact"],
        ["Privacy", "/policies/privacy"],
        ["Refunds", "/policies/refunds"],
        ["Shipping", "/policies/shipping"],
        ["Terms", "/policies/terms"],
      ],
    ],
  ];
  return (
    <footer className="bg-ink text-bone">
      <div className="hazard h-2" aria-hidden />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 lg:grid-cols-[1.3fr_2fr]">
        <div>
          <BrandMark size={120} />
          <h2 className="font-display mt-6 text-4xl sm:text-5xl">{heading}</h2>
          <p className="mt-2 max-w-sm text-bone/65">{body}</p>
          <form onSubmit={submit} className="mt-5 flex max-w-md">
            <label htmlFor="nl" className="sr-only">
              Email
            </label>
            <input
              id="nl"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@yourgarage.com"
              className="min-w-0 flex-1 border border-white/20 bg-white/5 px-4 py-3 text-base text-bone outline-none focus:border-ember sm:text-sm"
            />
            <button className="bg-ember px-5 font-mono text-xs uppercase tracking-widest">Join</button>
          </form>
          {msg && <p className="mt-3 font-mono text-xs text-brass">{msg}</p>}
          {(email_ || phone || socials.length > 0) && (
            <ul className="mt-6 space-y-1.5 text-sm text-bone/75">
              {email_ && <li><a className="hover:text-bone" href={`mailto:${email_}`}>{email_}</a></li>}
              {phone && <li><a className="hover:text-bone" href={`tel:${phone.replace(/[^+\d]/g, "")}`}>{phone}</a></li>}
              {socials.length > 0 && (
                <li className="flex flex-wrap gap-x-4 gap-y-1 pt-1">
                  {socials.map(([label, url]) => (
                    <a key={label} href={url} target="_blank" rel="noopener noreferrer" className="font-mono text-[11px] uppercase tracking-widest text-ember hover:text-bone">{label}</a>
                  ))}
                </li>
              )}
            </ul>
          )}
        </div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 sm:gap-8">
          {cols.map(([h, ls]) => (
            <div key={h}>
              <p className="mb-4 font-mono text-[10px] uppercase tracking-widest text-ember">{h}</p>
              <ul className="space-y-2">
                {ls.map(([l, href]) => (
                  <li key={href}>
                    <Link href={href} className="block py-1 text-sm text-bone/75 hover:text-bone">
                      {l}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 font-mono text-[10px] uppercase tracking-widest text-bone/50 sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} {siteName}.</span>
          <span>{legal}</span>
        </div>
      </div>
    </footer>
  );
}
