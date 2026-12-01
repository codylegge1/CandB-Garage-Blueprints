import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function guard() {
  const session = await requireAdmin();
  if (!session) redirect("/account/login?callbackUrl=/admin");
  return session;
}

export function str(fd: FormData, key: string) {
  return String(fd.get(key) ?? "").trim();
}

export function int(fd: FormData, key: string, fallback = 0) {
  const n = Number.parseInt(str(fd, key), 10);
  return Number.isFinite(n) ? n : fallback;
}

export function money(fd: FormData, key: string) {
  const n = Number.parseFloat(str(fd, key));
  return Number.isFinite(n) ? Math.round(n * 100) : 0;
}

export function checked(fd: FormData, key: string) {
  return fd.get(key) === "on" || fd.get(key) === "true";
}

/** Redirect back to the page the form came from with a flash message. */
export function done(fd: FormData, kind: "ok" | "err", message: string): never {
  const raw = str(fd, "returnTo");
  const base = raw.startsWith("/admin") ? raw : "/admin";
  const url = new URL(base, "http://local");
  url.searchParams.delete("ok");
  url.searchParams.delete("err");
  url.searchParams.set(kind, message);
  revalidatePath("/", "layout");
  redirect(`${url.pathname}${url.search}`);
}

/** Entries cannot change once a draw is on record — keeps the draw auditable. */
export async function assertLedgerOpen(giveawayId: string) {
  const draw = await prisma.draw.findFirst({ where: { giveawayId, status: "COMPLETED" } });
  if (draw) return "The ledger is frozen: a draw exists for this giveaway. Void the draw first to change entries.";
  return null;
}

export function slugify(s: string) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

/** Accept a site-relative path or an https URL; anything else falls back. */
export function imageUrl(raw: string, fallback = "") {
  const v = raw.trim();
  if (!v) return fallback;
  if (v.startsWith("/") && !v.startsWith("//")) return v;
  if (/^https?:\/\/[^\s]+$/i.test(v)) return v;
  return fallback;
}

export function imageList(fd: FormData, key: string) {
  return str(fd, key)
    .split(/\r?\n/)
    .map((l) => imageUrl(l))
    .filter(Boolean);
}

export function textLines(fd: FormData, key: string) {
  return String(fd.get(key) ?? "")
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
}

export function isRedirect(e: unknown) {
  return Boolean((e as { digest?: string })?.digest?.startsWith("NEXT_REDIRECT"));
}

export function bust() {
  revalidatePath("/", "layout");
}
