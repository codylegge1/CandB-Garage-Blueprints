"use server";

import { GiveawayStatus, MembershipTier } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { audit } from "@/lib/audit";
import { checked, done, guard, int, money, slugify, str } from "./_shared";

function date(fd: FormData, key: string) {
  const v = str(fd, key);
  if (!v) return null;
  const d = new Date(v);
  return Number.isNaN(d.getTime()) ? null : d;
}

export async function saveGiveaway(fd: FormData) {
  const s = await guard();
  const id = str(fd, "id");
  const code = str(fd, "code").toUpperCase();
  const title = str(fd, "title");
  const startsAt = date(fd, "startsAt");
  const endsAt = date(fd, "endsAt");
  const drawAt = date(fd, "drawAt") ?? endsAt;
  if (!code || !title || !startsAt || !endsAt || !drawAt) done(fd, "err", "Code, title, start, end and draw dates are required.");
  if (endsAt! <= startsAt!) done(fd, "err", "End date must be after the start date.");
  const multiplier = Math.min(Math.max(int(fd, "multiplier", 1), 1), 100);
  const data = {
    code,
    title,
    subtitle: str(fd, "subtitle") || null,
    description: str(fd, "description"),
    vehicle: str(fd, "vehicle"),
    image: str(fd, "image") || "/images/hero-truck.jpg",
    startsAt: startsAt!,
    endsAt: endsAt!,
    drawAt: drawAt!,
    multiplier,
    multiplierLabel: str(fd, "multiplierLabel") || null,
    multiplierEndsAt: date(fd, "multiplierEndsAt"),
    officialRules: str(fd, "officialRules"),
    skillQuestion: str(fd, "skillQuestion") || "What is 5 + 3?",
    skillAnswer: str(fd, "skillAnswer") || "8",
    amoeLimitPerEmail: Math.min(Math.max(int(fd, "amoeLimitPerEmail", 1), 1), 50),
  };
  if (!data.vehicle || !data.description || !data.officialRules) done(fd, "err", "Vehicle, description and Official Rules text are required.");

  try {
    if (id) {
      await prisma.giveaway.update({ where: { id }, data });
      await audit(s.user.email, "giveaway.update", { targetType: "Giveaway", targetId: id, detail: code });
      done(fd, "ok", `${code} saved.`);
    } else {
      const g = await prisma.giveaway.create({ data: { ...data, slug: `${slugify(code)}-giveaway`, status: GiveawayStatus.DRAFT } });
      await audit(s.user.email, "giveaway.create", { targetType: "Giveaway", targetId: g.id, detail: code });
      fd.set("returnTo", `/admin/giveaways/${g.id}`);
      done(fd, "ok", `${code} created as DRAFT.`);
    }
  } catch (e) {
    if ((e as { digest?: string }).digest?.startsWith("NEXT_REDIRECT")) throw e;
    done(fd, "err", "Could not save — that code or slug may already exist.");
  }
}

export async function setGiveawayStatus(fd: FormData) {
  const s = await guard();
  const id = str(fd, "id");
  const status = str(fd, "status") as GiveawayStatus;
  if (!["DRAFT", "ACTIVE", "CLOSED"].includes(status)) done(fd, "err", "Use the Draw page to mark a giveaway as DRAWN.");
  const g = await prisma.giveaway.findUnique({ where: { id } });
  if (!g) done(fd, "err", "Giveaway not found.");
  if (g!.status === "DRAWN") done(fd, "err", "A drawn giveaway is final. Void the draw first to reopen it.");
  if (status === "ACTIVE") {
    const other = await prisma.giveaway.findFirst({ where: { status: "ACTIVE", id: { not: id } } });
    if (other) done(fd, "err", `Close ${other.code} first — only one giveaway can be ACTIVE at a time.`);
  }
  await prisma.giveaway.update({ where: { id }, data: { status } });
  await audit(s.user.email, "giveaway.status", { targetType: "Giveaway", targetId: id, detail: `${g!.code} → ${status}` });
  done(fd, "ok", `${g!.code} is now ${status}.`);
}

export async function saveProduct(fd: FormData) {
  const s = await guard();
  const id = str(fd, "id");
  const name = str(fd, "name");
  const priceCents = money(fd, "price");
  if (!name || priceCents <= 0) done(fd, "err", "Name and a price above $0 are required.");
  const compare = money(fd, "compareAt");
  const list = (k: string, fallback: string[]) => {
    const v = str(fd, k).split(",").map((x) => x.trim()).filter(Boolean);
    return v.length ? v : fallback;
  };
  const isMembership = checked(fd, "isMembership");
  const tierRaw = str(fd, "membershipTier");
  const data = {
    name,
    description: str(fd, "description") || name,
    priceCents,
    compareAtCents: compare > 0 ? compare : null,
    image: str(fd, "image") || "/images/cb-badge.jpg",
    type: str(fd, "type") || "Apparel",
    tag: str(fd, "tag") || null,
    colors: list("colors", ["Shop Black"]),
    sizes: list("sizes", ["S", "M", "L", "XL"]),
    entryValue: Math.max(0, int(fd, "entryValue")),
    inventory: Math.max(0, int(fd, "inventory", 100)),
    active: checked(fd, "active"),
    isQuickEntry: checked(fd, "isQuickEntry"),
    isMembership,
    membershipTier: isMembership && tierRaw in MembershipTier ? (tierRaw as MembershipTier) : null,
  };
  const collectionIds = fd.getAll("collections").map(String);

  try {
    if (id) {
      await prisma.$transaction([
        prisma.product.update({ where: { id }, data }),
        prisma.productCollection.deleteMany({ where: { productId: id } }),
        prisma.productCollection.createMany({ data: collectionIds.map((collectionId) => ({ productId: id, collectionId })) }),
      ]);
      await audit(s.user.email, "product.update", { targetType: "Product", targetId: id, detail: name });
      done(fd, "ok", `${name} saved.`);
    } else {
      const slug = slugify(str(fd, "slug") || name);
      const p = await prisma.product.create({
        data: {
          ...data,
          slug,
          gallery: [data.image],
          collections: { create: collectionIds.map((collectionId) => ({ collectionId })) },
        },
      });
      await audit(s.user.email, "product.create", { targetType: "Product", targetId: p.id, detail: name });
      fd.set("returnTo", `/admin/products/${p.id}`);
      done(fd, "ok", `${name} created.`);
    }
  } catch (e) {
    if ((e as { digest?: string }).digest?.startsWith("NEXT_REDIRECT")) throw e;
    done(fd, "err", "Could not save product — the slug may already exist.");
  }
}

export async function toggleProduct(fd: FormData) {
  const s = await guard();
  const id = str(fd, "id");
  const p = await prisma.product.findUnique({ where: { id } });
  if (!p) done(fd, "err", "Product not found.");
  await prisma.product.update({ where: { id }, data: { active: !p!.active } });
  await audit(s.user.email, "product.toggle", { targetType: "Product", targetId: id, detail: `${p!.name} → ${p!.active ? "hidden" : "live"}` });
  done(fd, "ok", `${p!.name} is now ${p!.active ? "hidden" : "live"}.`);
}
