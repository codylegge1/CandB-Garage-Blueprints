"use server";

import { prisma } from "@/lib/prisma";
import { audit } from "@/lib/audit";
import { done, guard, imageUrl, int, isRedirect, slugify, str, textLines } from "./_shared";

function specsFrom(fd: FormData): [string, string][] {
  return textLines(fd, "specs").map((l) => {
    const i = l.indexOf(":");
    return i > 0 ? ([l.slice(0, i).trim(), l.slice(i + 1).trim()] as [string, string]) : (["Detail", l] as [string, string]);
  });
}

export async function saveWinner(fd: FormData) {
  const s = await guard();
  const id = str(fd, "id");
  const title = str(fd, "title");
  const code = str(fd, "code").toUpperCase();
  const winnerName = str(fd, "winnerName");
  if (!title || !code || !winnerName) done(fd, "err", "Code, title and winner name are required.");
  const data = {
    code,
    title,
    vehicle: str(fd, "vehicle") || title,
    winnerName,
    town: str(fd, "town"),
    drawnAt: str(fd, "drawnAt"),
    image: imageUrl(str(fd, "image"), "/images/build-c10.jpg"),
    story: str(fd, "story"),
    specs: specsFrom(fd),
    sortOrder: int(fd, "sortOrder"),
    giveawayId: str(fd, "giveawayId") || null,
  };
  try {
    if (id) {
      await prisma.pastWinner.update({ where: { id }, data });
      await audit(s.user.email, "winner.update", { targetType: "PastWinner", targetId: id, detail: title });
      done(fd, "ok", `${title} saved.`);
    } else {
      const slug = slugify(str(fd, "slug") || `${code}-${title}`);
      const w = await prisma.pastWinner.create({ data: { ...data, slug } });
      await audit(s.user.email, "winner.create", { targetType: "PastWinner", targetId: w.id, detail: title });
      fd.set("returnTo", `/admin/winners/${w.id}`);
      done(fd, "ok", `${title} published to the Winners gallery.`);
    }
  } catch (e) {
    if (isRedirect(e)) throw e;
    done(fd, "err", "Could not save — that web address may already exist.");
  }
}

export async function deleteWinner(fd: FormData) {
  const s = await guard();
  const id = str(fd, "id");
  const w = await prisma.pastWinner.findUnique({ where: { id } });
  if (!w) done(fd, "err", "Winner not found.");
  await prisma.pastWinner.delete({ where: { id } });
  await audit(s.user.email, "winner.delete", { targetType: "PastWinner", targetId: id, detail: w!.title });
  done(fd, "ok", `${w!.title} removed from the gallery.`);
}
