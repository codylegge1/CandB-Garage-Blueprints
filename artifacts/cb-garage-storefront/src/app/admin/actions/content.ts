"use server";

import { prisma } from "@/lib/prisma";
import { audit } from "@/lib/audit";
import { CONTENT_GROUPS } from "@/lib/content";
import { POLICY_DEFAULTS } from "@/lib/content-defaults";
import { checked, done, guard, imageUrl, int, isRedirect, slugify, str } from "./_shared";

export async function saveContent(fd: FormData) {
  const s = await guard();
  const group = CONTENT_GROUPS.find((g) => g.id === str(fd, "group"));
  if (!group) done(fd, "err", "Unknown content section.");
  for (const f of group!.fields) {
    let value = f.kind === "toggle" ? (checked(fd, f.key) ? "on" : "off") : String(fd.get(f.key) ?? "").trim();
    if (f.kind === "image" || f.kind === "url") {
      const clean = imageUrl(value);
      if (value && !clean) done(fd, "err", `${f.label}: use a /path or a full https:// link.`);
      value = clean;
    }
    if (!value || (f.kind !== "toggle" && value === f.default)) {
      await prisma.siteSetting.deleteMany({ where: { key: f.key } });
    } else if (f.kind === "toggle" && value === f.default) {
      await prisma.siteSetting.deleteMany({ where: { key: f.key } });
    } else {
      await prisma.siteSetting.upsert({ where: { key: f.key }, create: { key: f.key, value }, update: { value } });
    }
  }
  await audit(s.user.email, "content.update", { targetType: "SiteContent", targetId: group!.id, detail: group!.title });
  done(fd, "ok", `${group!.title} saved.`);
}

export async function saveFaq(fd: FormData) {
  const s = await guard();
  const id = str(fd, "id");
  const question = str(fd, "question");
  const answer = str(fd, "answer");
  if (!question || !answer) done(fd, "err", "Question and answer are both required.");
  const data = { question, answer, sortOrder: int(fd, "sortOrder"), active: checked(fd, "active") };
  const row = id
    ? await prisma.faq.update({ where: { id }, data })
    : await prisma.faq.create({ data: { ...data, active: true } });
  await audit(s.user.email, id ? "faq.update" : "faq.create", { targetType: "Faq", targetId: row.id, detail: question });
  done(fd, "ok", id ? "Question saved." : "Question added.");
}

export async function deleteFaq(fd: FormData) {
  const s = await guard();
  const id = str(fd, "id");
  await prisma.faq.deleteMany({ where: { id } });
  await audit(s.user.email, "faq.delete", { targetType: "Faq", targetId: id });
  done(fd, "ok", "Question deleted.");
}

export async function saveReview(fd: FormData) {
  const s = await guard();
  const id = str(fd, "id");
  const quote = str(fd, "quote");
  const author = str(fd, "author");
  if (!quote || !author) done(fd, "err", "Quote and author are both required.");
  const data = {
    quote,
    author,
    item: str(fd, "item") || null,
    rating: Math.min(5, Math.max(1, int(fd, "rating", 5))),
    sortOrder: int(fd, "sortOrder"),
    active: checked(fd, "active"),
  };
  const row = id
    ? await prisma.review.update({ where: { id }, data })
    : await prisma.review.create({ data: { ...data, active: true } });
  await audit(s.user.email, id ? "review.update" : "review.create", { targetType: "Review", targetId: row.id, detail: author });
  done(fd, "ok", id ? "Review saved." : "Review added.");
}

export async function deleteReview(fd: FormData) {
  const s = await guard();
  const id = str(fd, "id");
  await prisma.review.deleteMany({ where: { id } });
  await audit(s.user.email, "review.delete", { targetType: "Review", targetId: id });
  done(fd, "ok", "Review deleted.");
}

export async function savePolicy(fd: FormData) {
  const s = await guard();
  const slug = slugify(str(fd, "slug"));
  const title = str(fd, "title");
  const body = String(fd.get("body") ?? "").trim();
  if (!slug || !title || !body) done(fd, "err", "Page address, title and body are required.");
  if (["new"].includes(slug)) done(fd, "err", "That page address is reserved.");
  await prisma.policy.upsert({ where: { slug }, create: { slug, title, body }, update: { title, body } });
  await audit(s.user.email, "policy.save", { targetType: "Policy", targetId: slug, detail: title });
  done(fd, "ok", `${title} saved — live at /policies/${slug}.`);
}

export async function deletePolicy(fd: FormData) {
  const s = await guard();
  const slug = str(fd, "slug");
  if (POLICY_DEFAULTS.some((p) => p.slug === slug)) {
    await prisma.policy.deleteMany({ where: { slug } });
    const d = POLICY_DEFAULTS.find((p) => p.slug === slug)!;
    await prisma.policy.create({ data: d });
    await audit(s.user.email, "policy.reset", { targetType: "Policy", targetId: slug });
    done(fd, "ok", `${d.title} reset to the default text.`);
  }
  await prisma.policy.deleteMany({ where: { slug } });
  await audit(s.user.email, "policy.delete", { targetType: "Policy", targetId: slug });
  done(fd, "ok", "Page deleted.");
}

export async function deleteMedia(fd: FormData) {
  const s = await guard();
  const id = str(fd, "id");
  try {
    await prisma.mediaAsset.delete({ where: { id } });
    await audit(s.user.email, "media.delete", { targetType: "MediaAsset", targetId: id });
    done(fd, "ok", "Image deleted. Anything still pointing at it will show a blank image.");
  } catch (e) {
    if (isRedirect(e)) throw e;
    done(fd, "err", "Image not found.");
  }
}
