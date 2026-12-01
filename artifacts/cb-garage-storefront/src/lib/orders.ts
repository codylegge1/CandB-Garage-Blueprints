import { prisma } from "@/lib/prisma";
import { creditEntriesFromPurchase, getOpenGiveaway } from "@/lib/entries";

/**
 * Marks a pending order PAID exactly once (atomic claim), decrements stock,
 * activates memberships and credits ledger entries — all in one transaction so
 * a retried webhook / double click can never double-credit or half-credit.
 */
export async function fulfillOrder(orderId: string) {
  await prisma.$transaction(async (tx) => {
    const claimed = await tx.order.updateMany({
      where: { id: orderId, status: "PENDING" },
      data: { status: "PAID" },
    });
    if (claimed.count === 0) return;

    const order = await tx.order.findUniqueOrThrow({
      where: { id: orderId },
      include: { items: { include: { product: true } }, user: true },
    });
    const giveaway = await getOpenGiveaway(tx);

    for (const item of order.items) {
      await tx.product.update({
        where: { id: item.productId },
        data: { inventory: { decrement: item.quantity } },
      });
      if (item.product.isMembership && item.product.membershipTier && order.userId) {
        const plan = await tx.membershipPlan.findUnique({ where: { tier: item.product.membershipTier } });
        if (plan) {
          const renews = new Date();
          renews.setMonth(renews.getMonth() + 1);
          await tx.membership.upsert({
            where: { userId: order.userId },
            create: {
              userId: order.userId,
              planId: plan.id,
              status: "active",
              renewsAt: renews,
              lastCreditedAt: giveaway ? new Date() : null,
            },
            update: {
              planId: plan.id,
              status: "active",
              renewsAt: renews,
              lastCreditedAt: giveaway ? new Date() : undefined,
            },
          });
        }
      }
    }

    if (giveaway) {
      await creditEntriesFromPurchase(
        {
          giveawayId: giveaway.id,
          orderId: order.id,
          userId: order.userId,
          email: order.email,
          fullName: order.user?.name,
          items: order.items.map((i) => ({
            entryValue: i.entryValue,
            quantity: i.quantity,
            name: i.name,
            isQuickEntry: i.product.isQuickEntry,
            isMembership: i.product.isMembership,
          })),
        },
        tx,
      );
    }
  });

  return prisma.order.findUnique({ where: { id: orderId }, include: { items: true, entries: true } });
}

/**
 * Cancel / refund: voids every ledger row the order produced so refunded
 * purchases cannot win, and returns stock.
 */
export async function reverseOrder(orderId: string, status: "CANCELLED" | "REFUNDED", reason: string) {
  return prisma.$transaction(async (tx) => {
    const order = await tx.order.findUniqueOrThrow({ where: { id: orderId }, include: { items: true } });
    const wasPaid = order.status === "PAID" || order.status === "FULFILLED";
    await tx.order.update({ where: { id: orderId }, data: { status } });
    const voided = await tx.entry.updateMany({
      where: { orderId, voidedAt: null },
      data: { voidedAt: new Date(), voidReason: `Order ${status.toLowerCase()}: ${reason}` },
    });
    if (wasPaid) {
      for (const i of order.items) {
        await tx.product.update({ where: { id: i.productId }, data: { inventory: { increment: i.quantity } } });
      }
    }
    return { voidedRows: voided.count };
  });
}
