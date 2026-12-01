"use server";

import { Role } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { audit } from "@/lib/audit";
import { creditMembershipEntries, getOpenGiveaway } from "@/lib/entries";
import { assertLedgerOpen, done, guard, int, money, str } from "./_shared";

async function creditOne(membershipId: string, actor: string) {
  const m = await prisma.membership.findUnique({ where: { id: membershipId }, include: { plan: true, user: true } });
  if (!m || m.status !== "active") return { ok: false as const, msg: "Membership is not active." };
  const giveaway = await getOpenGiveaway();
  if (!giveaway) return { ok: false as const, msg: "No giveaway is open for entries." };
  const frozen = await assertLedgerOpen(giveaway.id);
  if (frozen) return { ok: false as const, msg: frozen };
  const renews = new Date();
  renews.setMonth(renews.getMonth() + 1);
  const res = await prisma.$transaction(async (tx) => {
    const r = await creditMembershipEntries(
      {
        giveawayId: giveaway.id,
        userId: m.userId,
        email: m.user.email,
        fullName: m.user.name,
        monthlyEntries: m.plan.monthlyEntries,
        createdBy: actor,
      },
      tx,
    );
    await tx.membership.update({ where: { id: m.id }, data: { lastCreditedAt: new Date(), renewsAt: renews } });
    return r;
  });
  return { ok: true as const, msg: `${res.credited} entries → ${m.user.email}`, credited: res.credited };
}

export async function creditMember(fd: FormData) {
  const s = await guard();
  const r = await creditOne(str(fd, "id"), s.user.email);
  if (!r.ok) done(fd, "err", r.msg);
  await audit(s.user.email, "membership.credit", { targetType: "Membership", targetId: str(fd, "id"), detail: r.msg });
  done(fd, "ok", `Monthly credit applied: ${r.msg}.`);
}

export async function runMonthlyCredits(fd: FormData) {
  const s = await guard();
  const cutoff = new Date();
  cutoff.setMonth(cutoff.getMonth() - 1);
  const due = await prisma.membership.findMany({
    where: { status: "active", OR: [{ lastCreditedAt: null }, { lastCreditedAt: { lte: cutoff } }] },
  });
  let units = 0;
  let members = 0;
  let firstErr = "";
  for (const m of due) {
    const r = await creditOne(m.id, s.user.email);
    if (r.ok) {
      members += 1;
      units += r.credited;
    } else if (!firstErr) firstErr = r.msg;
  }
  await audit(s.user.email, "membership.run_monthly", { detail: `${members} members, ${units} entries` });
  if (members === 0 && firstErr) done(fd, "err", firstErr);
  done(fd, "ok", due.length === 0 ? "No memberships are due for a monthly credit." : `Credited ${units} entries to ${members} member(s).`);
}

export async function setMembershipStatus(fd: FormData) {
  const s = await guard();
  const id = str(fd, "id");
  const status = str(fd, "status") === "active" ? "active" : "cancelled";
  const m = await prisma.membership.update({ where: { id }, data: { status }, include: { user: true } });
  await audit(s.user.email, "membership.status", { targetType: "Membership", targetId: id, detail: `${m.user.email} → ${status}` });
  done(fd, "ok", `${m.user.email} membership ${status}.`);
}

export async function savePlan(fd: FormData) {
  const s = await guard();
  const id = str(fd, "id");
  const price = money(fd, "price");
  const mult = Number.parseFloat(str(fd, "multiplier"));
  if (price <= 0 || !Number.isFinite(mult) || mult < 1 || mult > 10) done(fd, "err", "Price must be above $0 and the multiplier between 1 and 10.");
  const monthlyEntries = Math.max(0, int(fd, "monthlyEntries"));
  const name = str(fd, "name");
  if (!name) done(fd, "err", "Plan name is required.");
  const color = /^#[0-9a-fA-F]{6}$/.test(str(fd, "color")) ? str(fd, "color") : undefined;
  const plan = await prisma.membershipPlan.update({
    where: { id },
    data: {
      name,
      color,
      perks: String(fd.get("perks") ?? "").split(/\r?\n/).map((l) => l.trim()).filter(Boolean),
      priceCents: price,
      monthlyEntries,
      multiplier: mult,
      discountPercent: Math.min(100, Math.max(0, int(fd, "discountPercent"))),
      active: str(fd, "active") === "on",
    },
  });
  await prisma.product.updateMany({
    where: { isMembership: true, membershipTier: plan.tier },
    data: { priceCents: price, entryValue: monthlyEntries },
  });
  await audit(s.user.email, "plan.update", { targetType: "MembershipPlan", targetId: id, detail: plan.name });
  done(fd, "ok", `${plan.name} plan saved (storefront product kept in sync).`);
}

export async function setUserRole(fd: FormData) {
  const s = await guard();
  const id = str(fd, "id");
  const role = str(fd, "role") === "ADMIN" ? Role.ADMIN : Role.CUSTOMER;
  const user = await prisma.user.findUnique({ where: { id } });
  if (!user) done(fd, "err", "User not found.");
  if (user!.id === s.user.id) done(fd, "err", "You cannot change your own role.");
  await prisma.user.update({ where: { id }, data: { role } });
  await audit(s.user.email, "user.role", { targetType: "User", targetId: id, detail: `${user!.email} → ${role}` });
  done(fd, "ok", `${user!.email} is now ${role}.`);
}

export async function saveSettings(fd: FormData) {
  const s = await guard();
  const entries = [
    ["amoe_mail_address", str(fd, "amoe_mail_address")],
    ["compliance_banner", str(fd, "compliance_banner")],
    ["site_name", str(fd, "site_name")],
  ] as const;
  for (const [key, value] of entries) {
    if (!value) continue;
    await prisma.siteSetting.upsert({ where: { key }, create: { key, value }, update: { value } });
  }
  await audit(s.user.email, "settings.update");
  done(fd, "ok", "Settings saved.");
}
