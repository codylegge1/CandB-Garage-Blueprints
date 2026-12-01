"use server";

import { EntrySource } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { audit } from "@/lib/audit";
import { creditAmoeEntries, isFreeSource } from "@/lib/entries";
import { assertLedgerOpen, done, guard, int, str } from "./_shared";

export async function adjustEntries(fd: FormData) {
  const s = await guard();
  const giveawayId = str(fd, "giveawayId");
  const email = str(fd, "email").toLowerCase();
  const fullName = str(fd, "fullName");
  const quantity = int(fd, "quantity");
  const note = str(fd, "note");

  if (!giveawayId || !/^\S+@\S+\.\S+$/.test(email)) done(fd, "err", "A giveaway and a valid e-mail are required.");
  if (quantity < 1 || quantity > 100000) done(fd, "err", "Quantity must be between 1 and 100,000.");
  if (note.length < 3) done(fd, "err", "A reason / note is required for manual adjustments.");
  const frozen = await assertLedgerOpen(giveawayId);
  if (frozen) done(fd, "err", frozen);

  const user = await prisma.user.findUnique({ where: { email } });
  const entry = await prisma.entry.create({
    data: {
      giveawayId,
      email,
      fullName: fullName || user?.name || null,
      userId: user?.id,
      quantity,
      source: EntrySource.ADMIN_ADJUST,
      note: `Manual: ${note}`,
      createdBy: s.user.email,
    },
  });
  await audit(s.user.email, "entry.adjust", { targetType: "Entry", targetId: entry.id, detail: `${email} +${quantity}: ${note}` });
  done(fd, "ok", `Added ${quantity} entries for ${email}.`);
}

export async function voidEntry(fd: FormData) {
  const s = await guard();
  const id = str(fd, "id");
  const reason = str(fd, "reason");
  if (reason.length < 3) done(fd, "err", "A void reason is required.");
  const entry = await prisma.entry.findUnique({ where: { id } });
  if (!entry || entry.voidedAt) done(fd, "err", "Entry not found or already voided.");
  const frozen = await assertLedgerOpen(entry!.giveawayId);
  if (frozen) done(fd, "err", frozen);
  await prisma.entry.update({ where: { id }, data: { voidedAt: new Date(), voidReason: reason } });
  await audit(s.user.email, "entry.void", { targetType: "Entry", targetId: id, detail: `${entry!.email} ${entry!.quantity}u: ${reason}` });
  done(fd, "ok", `Voided ${entry!.quantity} entries for ${entry!.email}.`);
}

export async function restoreEntry(fd: FormData) {
  const s = await guard();
  const id = str(fd, "id");
  const entry = await prisma.entry.findUnique({ where: { id } });
  if (!entry || !entry.voidedAt) done(fd, "err", "Entry is not voided.");
  const frozen = await assertLedgerOpen(entry!.giveawayId);
  if (frozen) done(fd, "err", frozen);
  await prisma.entry.update({ where: { id }, data: { voidedAt: null, voidReason: null } });
  await audit(s.user.email, "entry.restore", { targetType: "Entry", targetId: id, detail: entry!.email });
  done(fd, "ok", `Restored ${entry!.quantity} entries for ${entry!.email}.`);
}

export async function approveAmoe(fd: FormData) {
  const s = await guard();
  const id = str(fd, "id");
  const amoe = await prisma.amoeRequest.findUnique({ where: { id } });
  if (!amoe || amoe.status !== "pending") done(fd, "err", "Request is not pending.");
  const frozen = await assertLedgerOpen(amoe!.giveawayId);
  if (frozen) done(fd, "err", frozen);

  await prisma.$transaction(async (tx) => {
    const claimed = await tx.amoeRequest.updateMany({
      where: { id, status: "pending" },
      data: { status: "approved", processedAt: new Date(), notes: `Approved by ${s.user.email}` },
    });
    if (claimed.count === 0) return;
    await creditAmoeEntries(
      {
        giveawayId: amoe!.giveawayId,
        amoeRequestId: amoe!.id,
        userId: amoe!.userId,
        email: amoe!.email,
        fullName: amoe!.fullName,
        method: amoe!.method === "mail" ? "mail" : "form",
        quantity: 1,
        createdBy: s.user.email,
      },
      tx,
    );
  });
  await audit(s.user.email, "amoe.approve", { targetType: "AmoeRequest", targetId: id, detail: amoe!.email });
  done(fd, "ok", `Approved — 1 free entry credited to ${amoe!.email}.`);
}

export async function rejectAmoe(fd: FormData) {
  const s = await guard();
  const id = str(fd, "id");
  const reason = str(fd, "reason") || "Did not meet AMOE requirements";
  const amoe = await prisma.amoeRequest.findUnique({ where: { id } });
  if (!amoe || amoe.status !== "pending") done(fd, "err", "Request is not pending.");
  await prisma.amoeRequest.update({
    where: { id },
    data: { status: "rejected", processedAt: new Date(), notes: `Rejected by ${s.user.email}: ${reason}` },
  });
  await audit(s.user.email, "amoe.reject", { targetType: "AmoeRequest", targetId: id, detail: `${amoe!.email}: ${reason}` });
  done(fd, "ok", `Rejected request from ${amoe!.email}.`);
}

/** A physical mail-in envelope arrived: log it and credit the free entry in one step. */
export async function logMailIn(fd: FormData) {
  const s = await guard();
  const giveawayId = str(fd, "giveawayId");
  const email = str(fd, "email").toLowerCase();
  const fullName = str(fd, "fullName");
  if (!giveawayId || !/^\S+@\S+\.\S+$/.test(email) || fullName.length < 2) {
    done(fd, "err", "Giveaway, full name and a valid e-mail are required.");
  }
  const giveaway = await prisma.giveaway.findUnique({ where: { id: giveawayId } });
  if (!giveaway) done(fd, "err", "Giveaway not found.");
  const frozen = await assertLedgerOpen(giveawayId);
  if (frozen) done(fd, "err", frozen);

  const [rows, pending] = await Promise.all([
    prisma.entry.findMany({ where: { giveawayId, email, voidedAt: null } }),
    prisma.amoeRequest.count({ where: { giveawayId, email, status: "pending" } }),
  ]);
  const used = rows.filter((e) => isFreeSource(e.source)).reduce((n, e) => n + e.quantity, 0) + pending;
  if (used >= giveaway!.amoeLimitPerEmail) {
    done(fd, "err", `${email} already used the free-entry limit (${giveaway!.amoeLimitPerEmail}) for ${giveaway!.code}.`);
  }

  await prisma.$transaction(async (tx) => {
    const user = await tx.user.findUnique({ where: { email } });
    const amoe = await tx.amoeRequest.create({
      data: {
        giveawayId,
        userId: user?.id,
        method: "mail",
        fullName,
        email,
        status: "approved",
        processedAt: new Date(),
        notes: `Mail-in logged and verified by ${s.user.email}`,
      },
    });
    await creditAmoeEntries(
      { giveawayId, amoeRequestId: amoe.id, userId: user?.id, email, fullName, method: "mail", createdBy: s.user.email },
      tx,
    );
  });
  await audit(s.user.email, "amoe.log_mail", { targetType: "Giveaway", targetId: giveawayId, detail: `${fullName} <${email}>` });
  done(fd, "ok", `Mail-in logged — 1 free entry credited to ${email}.`);
}
