"use server";

import { prisma } from "@/lib/prisma";
import { audit } from "@/lib/audit";
import { fulfillOrder, reverseOrder } from "@/lib/orders";
import { assertLedgerOpen, done, guard, str } from "./_shared";

export async function setOrderStatus(fd: FormData) {
  const s = await guard();
  const id = str(fd, "id");
  const to = str(fd, "to");
  const reason = str(fd, "reason") || "Admin action";
  const order = await prisma.order.findUnique({ where: { id }, include: { entries: true } });
  if (!order) done(fd, "err", "Order not found.");

  if (to === "FULFILLED") {
    if (order!.status !== "PAID") done(fd, "err", "Only PAID orders can be marked fulfilled.");
    await prisma.order.update({ where: { id }, data: { status: "FULFILLED" } });
    await audit(s.user.email, "order.fulfill", { targetType: "Order", targetId: id, detail: order!.email });
    done(fd, "ok", "Order marked fulfilled.");
  }

  if (to === "PAID") {
    if (order!.status !== "PENDING") done(fd, "err", "Only PENDING orders can be marked paid.");
    const gid = (await prisma.giveaway.findFirst({ where: { status: "ACTIVE" } }))?.id;
    if (gid) {
      const frozen = await assertLedgerOpen(gid);
      if (frozen) done(fd, "err", frozen);
    }
    await fulfillOrder(id);
    await audit(s.user.email, "order.mark_paid", { targetType: "Order", targetId: id, detail: order!.email });
    done(fd, "ok", "Order marked paid — stock updated and entries credited.");
  }

  if (to === "CANCELLED" || to === "REFUNDED") {
    if (order!.status === "CANCELLED" || order!.status === "REFUNDED") done(fd, "err", "Order is already closed.");
    for (const gid of new Set(order!.entries.map((e) => e.giveawayId))) {
      const frozen = await assertLedgerOpen(gid);
      if (frozen) done(fd, "err", frozen);
    }
    const res = await reverseOrder(id, to, reason);
    await audit(s.user.email, `order.${to.toLowerCase()}`, {
      targetType: "Order",
      targetId: id,
      detail: `${order!.email}; ${res.voidedRows} entry row(s) voided; ${reason}`,
    });
    done(fd, "ok", `Order ${to.toLowerCase()} — ${res.voidedRows} entry row(s) voided.`);
  }

  done(fd, "err", "Unknown status change.");
}
