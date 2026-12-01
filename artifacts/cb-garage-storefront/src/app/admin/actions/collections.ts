"use server";

import { prisma } from "@/lib/prisma";
import { audit } from "@/lib/audit";
import { checked, done, guard, imageUrl, int, isRedirect, slugify, str } from "./_shared";

export async function saveCollection(fd: FormData) {
  const s = await guard();
  const id = str(fd, "id");
  const title = str(fd, "title");
  if (!title) done(fd, "err", "A title is required.");
  const data = {
    title,
    blurb: str(fd, "blurb") || title,
    groupName: str(fd, "groupName") || "Shop",
    image: imageUrl(str(fd, "image")) || null,
    sortOrder: int(fd, "sortOrder"),
    active: checked(fd, "active"),
  };
  const productIds = fd.getAll("products").map(String);
  try {
    if (id) {
      await prisma.$transaction([
        prisma.collection.update({ where: { id }, data }),
        prisma.productCollection.deleteMany({ where: { collectionId: id } }),
        prisma.productCollection.createMany({ data: productIds.map((productId) => ({ productId, collectionId: id })) }),
      ]);
      await audit(s.user.email, "collection.update", { targetType: "Collection", targetId: id, detail: title });
      done(fd, "ok", `${title} saved.`);
    } else {
      const slug = slugify(str(fd, "slug") || title);
      if (!slug) done(fd, "err", "Could not build a web address from that title.");
      const c = await prisma.collection.create({
        data: { ...data, active: true, slug, products: { create: productIds.map((productId) => ({ productId })) } },
      });
      await audit(s.user.email, "collection.create", { targetType: "Collection", targetId: c.id, detail: title });
      fd.set("returnTo", `/admin/collections/${c.id}`);
      done(fd, "ok", `${title} created — live at /collections/${slug}.`);
    }
  } catch (e) {
    if (isRedirect(e)) throw e;
    done(fd, "err", "Could not save — that web address may already exist.");
  }
}

export async function deleteCollection(fd: FormData) {
  const s = await guard();
  const id = str(fd, "id");
  const c = await prisma.collection.findUnique({ where: { id } });
  if (!c) done(fd, "err", "Collection not found.");
  if (c!.slug === "all-products") done(fd, "err", "The All Products collection is built in and cannot be deleted.");
  await prisma.collection.delete({ where: { id } });
  await audit(s.user.email, "collection.delete", { targetType: "Collection", targetId: id, detail: c!.title });
  done(fd, "ok", `${c!.title} deleted. Products in it were not removed.`);
}
