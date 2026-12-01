import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getStripe, stripeConfigured } from "@/lib/stripe";
import { creditEntriesFromPurchase } from "@/lib/entries";
import { getActiveGiveaway } from "@/lib/catalog";

const lineSchema = z.object({
  productId: z.string(),
  quantity: z.number().int().positive().max(20),
  color: z.string(),
  size: z.string(),
});

const schema = z.object({
  email: z.string().email().optional(),
  lines: z.array(lineSchema).min(1),
});

export async function POST(req: Request) {
  const session = await auth();
  const body = await req.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid cart" }, { status: 400 });
  }

  const email = (parsed.data.email || session?.user?.email || "").toLowerCase().trim();
  if (!email) {
    return NextResponse.json({ error: "Email required" }, { status: 400 });
  }

  const productIds = parsed.data.lines.map((l) => l.productId);
  const products = await prisma.product.findMany({
    where: { id: { in: productIds }, active: true },
  });
  const byId = new Map(products.map((p) => [p.id, p]));

  const items = [];
  let subtotal = 0;
  for (const line of parsed.data.lines) {
    const p = byId.get(line.productId);
    if (!p) return NextResponse.json({ error: "Unknown product" }, { status: 400 });
    if (p.inventory < line.quantity) {
      return NextResponse.json({ error: `Insufficient inventory for ${p.name}` }, { status: 400 });
    }
    subtotal += p.priceCents * line.quantity;
    items.push({
      productId: p.id,
      name: p.name,
      color: line.color,
      size: line.size,
      quantity: line.quantity,
      unitCents: p.priceCents,
      entryValue: p.entryValue,
      isQuickEntry: p.isQuickEntry,
      isMembership: p.isMembership,
      membershipTier: p.membershipTier,
      image: p.image,
    });
  }

  const order = await prisma.order.create({
    data: {
      userId: session?.user?.id,
      email,
      status: "PENDING",
      subtotalCents: subtotal,
      totalCents: subtotal,
      demoCheckout: !stripeConfigured(),
      items: {
        create: items.map((i) => ({
          productId: i.productId,
          name: i.name,
          color: i.color,
          size: i.size,
          quantity: i.quantity,
          unitCents: i.unitCents,
          entryValue: i.entryValue,
        })),
      },
    },
    include: { items: true },
  });

  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

  // Demo checkout when Stripe keys are missing — still credits entries
  if (!stripeConfigured()) {
    await fulfillOrder(order.id);
    return NextResponse.json({
      mode: "demo",
      orderId: order.id,
      url: `${baseUrl}/checkout/success?order=${order.id}&demo=1`,
    });
  }

  const stripe = getStripe()!;
  const stripeSession = await stripe.checkout.sessions.create({
    mode: "payment",
    customer_email: email,
    line_items: items.map((i) => ({
      quantity: i.quantity,
      price_data: {
        currency: "usd",
        unit_amount: i.unitCents,
        product_data: {
          name: i.name,
          description: `+${i.entryValue} giveaway entries · ${i.color} / ${i.size}`,
          images: i.image.startsWith("http") ? [i.image] : undefined,
        },
      },
    })),
    metadata: { orderId: order.id },
    success_url: `${baseUrl}/checkout/success?order=${order.id}&session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${baseUrl}/cart?cancelled=1`,
  });

  await prisma.order.update({
    where: { id: order.id },
    data: { stripeSessionId: stripeSession.id },
  });

  return NextResponse.json({ mode: "stripe", orderId: order.id, url: stripeSession.url });
}

export async function fulfillOrder(orderId: string) {
  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: { items: { include: { product: true } }, user: true },
  });
  if (!order || order.status === "PAID") return order;

  const giveaway = await getActiveGiveaway();

  await prisma.$transaction(async (tx) => {
    await tx.order.update({
      where: { id: orderId },
      data: { status: "PAID" },
    });
    for (const item of order.items) {
      await tx.product.update({
        where: { id: item.productId },
        data: { inventory: { decrement: item.quantity } },
      });
      if (item.product.isMembership && item.product.membershipTier && order.userId) {
        const plan = await tx.membershipPlan.findUnique({
          where: { tier: item.product.membershipTier },
        });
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
            },
            update: {
              planId: plan.id,
              status: "active",
              renewsAt: renews,
            },
          });
        }
      }
    }
  });

  if (giveaway) {
    await creditEntriesFromPurchase({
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
      })),
    });
  }

  return prisma.order.findUnique({ where: { id: orderId }, include: { items: true } });
}
