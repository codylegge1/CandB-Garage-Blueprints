"use server";

import { prisma } from "@/lib/prisma";
import { audit } from "@/lib/audit";
import { DrawError, parseEmailList, publicName, runDraw } from "@/lib/draw";
import { checked, done, guard, int, str } from "./_shared";

export async function executeDraw(fd: FormData) {
  const s = await guard();
  const giveawayId = str(fd, "giveawayId");
  const giveaway = await prisma.giveaway.findUnique({ where: { id: giveawayId } });
  if (!giveaway) done(fd, "err", "Giveaway not found.");
  if (str(fd, "confirmCode").toUpperCase() !== giveaway!.code.toUpperCase()) {
    done(fd, "err", `Type the giveaway code (${giveaway!.code}) to confirm the draw.`);
  }
  try {
    const draw = await runDraw({
      giveawayId,
      actorEmail: s.user.email,
      alternates: int(fd, "alternates", 2),
      excludeStaff: checked(fd, "excludeStaff"),
      extraExcluded: parseEmailList(str(fd, "excluded")),
      notes: str(fd, "notes") || undefined,
    });
    await audit(s.user.email, "draw.run", {
      targetType: "Draw",
      targetId: draw.id,
      detail: `${giveaway!.code}: ${draw.totalTickets} tickets, ${draw.eligibleParticipants} participants, hash ${draw.ledgerHash.slice(0, 12)}`,
    });
    done(fd, "ok", `Draw complete — ${draw.winners.length} winner(s) selected from ${draw.totalTickets} tickets.`);
  } catch (e) {
    if (e instanceof DrawError) done(fd, "err", e.message);
    if ((e as { digest?: string }).digest?.startsWith("NEXT_REDIRECT")) throw e;
    done(fd, "err", "Draw failed — nothing was changed. Try again.");
  }
}

export async function confirmWinner(fd: FormData) {
  const s = await guard();
  const id = str(fd, "winnerId");
  const town = str(fd, "town");
  if (str(fd, "skillPassed") !== "yes") done(fd, "err", "Tick the box to confirm the skill-testing question was answered correctly.");
  const w = await prisma.drawWinner.findUnique({ where: { id }, include: { draw: true } });
  if (!w || w.status !== "SELECTED" || w.draw.status !== "COMPLETED") done(fd, "err", "Winner is not awaiting confirmation.");
  const live = await prisma.drawWinner.findFirst({
    where: { drawId: w!.drawId, status: "SELECTED", rank: { lt: w!.rank } },
  });
  if (live) done(fd, "err", "A higher-ranked winner must be confirmed or forfeited first.");

  await prisma.$transaction([
    prisma.drawWinner.update({ where: { id }, data: { status: "CONFIRMED", skillPassed: true } }),
    prisma.giveaway.update({
      where: { id: w!.draw.giveawayId },
      data: { winnerName: publicName(w!.fullName, w!.email), winnerTown: town || null },
    }),
  ]);
  await audit(s.user.email, "draw.confirm_winner", { targetType: "DrawWinner", targetId: id, detail: w!.email });
  done(fd, "ok", `Winner confirmed: ${publicName(w!.fullName, w!.email)}.`);
}

export async function forfeitWinner(fd: FormData) {
  const s = await guard();
  const id = str(fd, "winnerId");
  const reason = str(fd, "reason");
  if (reason.length < 3) done(fd, "err", "A reason is required (e.g. failed skill question, unreachable, ineligible).");
  const skillFailed = str(fd, "skillFailed") === "yes";
  const w = await prisma.drawWinner.findUnique({ where: { id }, include: { draw: true } });
  if (!w || w.status === "FORFEITED") done(fd, "err", "Winner already forfeited.");

  await prisma.$transaction(async (tx) => {
    await tx.drawWinner.update({
      where: { id },
      data: { status: "FORFEITED", skillPassed: skillFailed ? false : w!.skillPassed, notes: reason },
    });
    if (w!.status === "CONFIRMED") {
      await tx.giveaway.update({ where: { id: w!.draw.giveawayId }, data: { winnerName: null, winnerTown: null } });
    }
  });
  const next = await prisma.drawWinner.findFirst({
    where: { drawId: w!.drawId, status: "SELECTED" },
    orderBy: { rank: "asc" },
  });
  await audit(s.user.email, "draw.forfeit_winner", { targetType: "DrawWinner", targetId: id, detail: `${w!.email}: ${reason}` });
  done(
    fd,
    "ok",
    next ? `Forfeited. Next in line: ${publicName(next.fullName, next.email)} (alternate #${next.rank}).` : "Forfeited. No alternates remain — void the draw to redraw.",
  );
}

export async function voidDraw(fd: FormData) {
  const s = await guard();
  const id = str(fd, "drawId");
  const reason = str(fd, "reason");
  if (reason.length < 5) done(fd, "err", "Explain why the draw is being voided (min 5 characters).");
  const draw = await prisma.draw.findUnique({ where: { id } });
  if (!draw || draw.status !== "COMPLETED") done(fd, "err", "Draw not found or already voided.");
  await prisma.$transaction([
    prisma.draw.update({ where: { id }, data: { status: "VOIDED", voidReason: reason } }),
    prisma.giveaway.update({
      where: { id: draw!.giveawayId },
      data: { status: "CLOSED", winnerName: null, winnerTown: null },
    }),
  ]);
  await audit(s.user.email, "draw.void", { targetType: "Draw", targetId: id, detail: reason });
  done(fd, "ok", "Draw voided. Giveaway set to CLOSED — you can redraw now.");
}
