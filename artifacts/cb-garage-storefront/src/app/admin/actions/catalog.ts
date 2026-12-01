"use server";

import { GiveawayStatus, MembershipTier } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { audit } from "@/lib/audit";
import { checked, done, guard, imageList, imageUrl, int, isRedirect, money, slugify, str, textLines } from "./_shared";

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
    image: imageUrl(str(fd, "image"), "/images/hero-truck.jpg"),
    prizeValue: str(fd, "prizeValue") || null,
    gallery: imageList(fd, "gallery"),
    highlights: textLines(fd, "highlights"),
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
    if (isRedirect(e)) throw e;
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
    image: imageUrl(str(fd, "image"), "/images/cb-badge.jpg"),
    details: textLines(fd, "details"),
    sortOrder: int(fd, "sortOrder"),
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
      const gallery = imageList(fd, "gallery");
      await prisma.$transaction([
        prisma.product.update({ where: { id }, data: { ...data, gallery: gallery.length ? gallery : [data.image] } }),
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
          gallery: imageList(fd, "gallery").length ? imageList(fd, "gallery") : [data.image],
          collections: { create: collectionIds.map((collectionId) => ({ collectionId })) },
        },
      });
      await audit(s.user.email, "product.create", { targetType: "Product", targetId: p.id, detail: name });
      fd.set("returnTo", `/admin/products/${p.id}`);
      done(fd, "ok", `${name} created.`);
    }
  } catch (e) {
    if (isRedirect(e)) throw e;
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

export async function duplicateProduct(fd: FormData) {
  const s = await guard();
  const src = await prisma.product.findUnique({ where: { id: str(fd, "id") }, include: { collections: true } });
  if (!src) done(fd, "err", "Product not found.");
  const p = src!;
  let slug = `${p.slug}-copy`;
  for (let n = 2; await prisma.product.findUnique({ where: { slug } }); n += 1) slug = `${p.slug}-copy-${n}`;
  const copy = await prisma.product.create({
    data: {
      slug,
      name: `${p.name} (copy)`,
      description: p.description,
      priceCents: p.priceCents,
      compareAtCents: p.compareAtCents,
      image: p.image,
      gallery: p.gallery,
      details: p.details,
      sortOrder: p.sortOrder,
      type: p.type,
      tag: p.tag,
      colors: p.colors,
      sizes: p.sizes,
      entryValue: p.entryValue,
      inventory: p.inventory,
      active: false,
      isQuickEntry: p.isQuickEntry,
      isMembership: false,
      membershipTier: null,
      collections: { create: p.collections.map((c) => ({ collectionId: c.collectionId })) },
    },
  });
  await audit(s.user.email, "product.duplicate", { targetType: "Product", targetId: copy.id, detail: `${p.name} → ${slug}` });
  fd.set("returnTo", `/admin/products/${copy.id}`);
  done(fd, "ok", "Duplicated as a hidden draft — edit and switch it live when ready.");
}

export async function deleteProduct(fd: FormData) {
  const s = await guard();
  const id = str(fd, "id");
  const p = await prisma.product.findUnique({ where: { id }, include: { _count: { select: { orderItems: true } } } });
  if (!p) done(fd, "err", "Product not found.");
  if (p!._count.orderItems > 0) done(fd, "err", `${p!.name} appears on ${p!._count.orderItems} order line(s). Hide it instead so order history stays intact.`);
  await prisma.product.delete({ where: { id } });
  await audit(s.user.email, "product.delete", { targetType: "Product", targetId: id, detail: p!.name });
  fd.set("returnTo", "/admin/products");
  done(fd, "ok", `${p!.name} deleted.`);
}

export async function bulkProducts(fd: FormData) {
  const s = await guard();
  const ids = fd.getAll("ids").map(String);
  const action = str(fd, "action");
  if (!ids.length) done(fd, "err", "Tick at least one product first.");
  let msg = "";
  if (action === "show" || action === "hide") {
    const r = await prisma.product.updateMany({ where: { id: { in: ids } }, data: { active: action === "show" } });
    msg = `${r.count} product(s) ${action === "show" ? "are now live" : "hidden"}.`;
  } else if (action.startsWith("addto:") || action.startsWith("removefrom:")) {
    const collectionId = action.split(":")[1];
    const col = await prisma.collection.findUnique({ where: { id: collectionId } });
    if (!col) done(fd, "err", "Collection not found.");
    if (action.startsWith("addto:")) {
      await prisma.productCollection.createMany({ data: ids.map((productId) => ({ productId, collectionId })), skipDuplicates: true });
      msg = `${ids.length} product(s) added to ${col!.title}.`;
    } else {
      await prisma.productCollection.deleteMany({ where: { collectionId, productId: { in: ids } } });
      msg = `${ids.length} product(s) removed from ${col!.title}.`;
    }
  } else if (action === "price") {
    const pct = Number.parseFloat(str(fd, "percent"));
    if (!Number.isFinite(pct) || pct < -90 || pct > 500) done(fd, "err", "Enter a percentage between -90 and 500.");
    const rows = await prisma.product.findMany({ where: { id: { in: ids }, isMembership: false } });
    await prisma.$transaction(
      rows.map((r) => prisma.product.update({ where: { id: r.id }, data: { priceCents: Math.max(50, Math.round((r.priceCents * (100 + pct)) / 100)) } })),
    );
    msg = `${rows.length} price(s) changed by ${pct}% (membership products are priced from the Memberships page).`;
  } else {
    done(fd, "err", "Choose an action.");
  }
  await audit(s.user.email, "product.bulk", { detail: `${action} × ${ids.length}` });
  done(fd, "ok", msg);
}

export async function duplicateGiveaway(fd: FormData) {
  const s = await guard();
  const g = await prisma.giveaway.findUnique({ where: { id: str(fd, "id") } });
  if (!g) done(fd, "err", "Giveaway not found.");
  const src = g!;
  let n = 2;
  let code = `${src.code}-${n}`;
  while (await prisma.giveaway.findFirst({ where: { OR: [{ code }, { slug: `${slugify(code)}-giveaway` }] } })) code = `${src.code}-${++n}`;
  const len = src.endsAt.getTime() - src.startsAt.getTime();
  const startsAt = new Date();
  const copy = await prisma.giveaway.create({
    data: {
      slug: `${slugify(code)}-giveaway`,
      code,
      title: src.title,
      subtitle: src.subtitle,
      description: src.description,
      vehicle: src.vehicle,
      image: src.image,
      gallery: src.gallery,
      highlights: src.highlights,
      prizeValue: src.prizeValue,
      status: "DRAFT",
      startsAt,
      endsAt: new Date(startsAt.getTime() + len),
      drawAt: new Date(startsAt.getTime() + len),
      multiplier: src.multiplier,
      multiplierLabel: src.multiplierLabel,
      officialRules: src.officialRules,
      skillQuestion: src.skillQuestion,
      skillAnswer: src.skillAnswer,
      amoeLimitPerEmail: src.amoeLimitPerEmail,
    },
  });
  await audit(s.user.email, "giveaway.duplicate", { targetType: "Giveaway", targetId: copy.id, detail: `${src.code} → ${code}` });
  fd.set("returnTo", `/admin/giveaways/${copy.id}`);
  done(fd, "ok", `Copied as ${code} (draft). Update the code, dates and rules, then activate it.`);
}

export async function deleteGiveaway(fd: FormData) {
  const s = await guard();
  const id = str(fd, "id");
  const g = await prisma.giveaway.findUnique({ where: { id }, include: { _count: { select: { entries: true, amoeRequests: true, draws: true } } } });
  if (!g) done(fd, "err", "Giveaway not found.");
  if (g!.status !== "DRAFT") done(fd, "err", "Only DRAFT giveaways can be deleted. Close an active one instead.");
  if (g!._count.entries + g!._count.amoeRequests + g!._count.draws > 0) done(fd, "err", "This giveaway already has entries or free-entry requests and cannot be deleted.");
  await prisma.giveaway.delete({ where: { id } });
  await audit(s.user.email, "giveaway.delete", { targetType: "Giveaway", targetId: id, detail: g!.code });
  fd.set("returnTo", "/admin/giveaways");
  done(fd, "ok", `${g!.code} deleted.`);
}
