import { EntrySource, Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";

export type CreditPurchaseInput = {
  giveawayId: string;
  orderId: string;
  userId?: string | null;
  email: string;
  fullName?: string | null;
  items: { entryValue: number; quantity: number; name: string; isQuickEntry?: boolean }[];
};

/** Active site-wide multiplier for a giveaway (1 if none / expired). */
export async function getActiveMultiplier(giveawayId: string) {
  const g = await prisma.giveaway.findUnique({ where: { id: giveawayId } });
  if (!g) return { multiplier: 1, label: null as string | null };
  if (g.multiplier > 1 && g.multiplierEndsAt && g.multiplierEndsAt > new Date()) {
    return { multiplier: g.multiplier, label: g.multiplierLabel };
  }
  return { multiplier: 1, label: null as string | null };
}

/** Membership multiplier for a user (defaults to 1). */
export async function getMembershipMultiplier(userId?: string | null) {
  if (!userId) return 1;
  const m = await prisma.membership.findUnique({
    where: { userId },
    include: { plan: true },
  });
  if (!m || m.status !== "active") return 1;
  return m.plan.multiplier || 1;
}

/**
 * Credit entries from a paid order into the unified Entry ledger.
 * Applies site multiplier × membership multiplier. Paid + free share this table.
 */
export async function creditEntriesFromPurchase(input: CreditPurchaseInput) {
  const { multiplier } = await getActiveMultiplier(input.giveawayId);
  const memberMult = await getMembershipMultiplier(input.userId);
  const combined = multiplier * memberMult;

  const rows: Prisma.EntryCreateManyInput[] = [];

  for (const item of input.items) {
    const base = item.entryValue * item.quantity;
    if (base <= 0) continue;
    const quantity = Math.round(base * combined);
    rows.push({
      giveawayId: input.giveawayId,
      userId: input.userId ?? undefined,
      email: input.email,
      fullName: input.fullName ?? undefined,
      quantity,
      source: item.isQuickEntry ? EntrySource.QUICK_ENTRY : EntrySource.PURCHASE,
      orderId: input.orderId,
      note: `${item.name} ×${item.quantity}; base ${base}; mult ${combined}x`,
    });
  }

  if (rows.length === 0) return { credited: 0 };
  await prisma.entry.createMany({ data: rows });
  return { credited: rows.reduce((s, r) => s + (r.quantity as number), 0) };
}

export async function creditAmoeEntries(opts: {
  giveawayId: string;
  amoeRequestId: string;
  userId?: string | null;
  email: string;
  fullName: string;
  method: "mail" | "form";
  quantity?: number;
}) {
  // Free entries: equal dignity — 1 entry per valid AMOE (no paid multiplier).
  const quantity = opts.quantity ?? 1;
  await prisma.entry.create({
    data: {
      giveawayId: opts.giveawayId,
      userId: opts.userId ?? undefined,
      email: opts.email,
      fullName: opts.fullName,
      quantity,
      source: opts.method === "mail" ? EntrySource.AMOE_MAIL : EntrySource.AMOE_FORM,
      amoeRequestId: opts.amoeRequestId,
      note: `Free AMOE (${opts.method}) — equal dignity with paid entries`,
    },
  });
  return { credited: quantity };
}

export async function creditMembershipEntries(opts: {
  giveawayId: string;
  userId: string;
  email: string;
  fullName?: string | null;
  monthlyEntries: number;
}) {
  const { multiplier } = await getActiveMultiplier(opts.giveawayId);
  const quantity = Math.round(opts.monthlyEntries * multiplier);
  await prisma.entry.create({
    data: {
      giveawayId: opts.giveawayId,
      userId: opts.userId,
      email: opts.email,
      fullName: opts.fullName ?? undefined,
      quantity,
      source: EntrySource.MEMBERSHIP,
      note: `Membership monthly credit; site mult ${multiplier}x`,
    },
  });
  return { credited: quantity };
}

/** Export all entries (paid + free) for third-party draw — one row per entry unit. */
export async function exportEntriesForDraw(giveawayId: string) {
  const entries = await prisma.entry.findMany({
    where: { giveawayId },
    orderBy: { createdAt: "asc" },
  });

  const rows: {
    entryId: string;
    email: string;
    fullName: string;
    source: EntrySource;
    unitIndex: number;
    createdAt: string;
    orderId: string;
    amoeRequestId: string;
    note: string;
  }[] = [];

  for (const e of entries) {
    for (let i = 1; i <= e.quantity; i++) {
      rows.push({
        entryId: e.id,
        email: e.email,
        fullName: e.fullName ?? "",
        source: e.source,
        unitIndex: i,
        createdAt: e.createdAt.toISOString(),
        orderId: e.orderId ?? "",
        amoeRequestId: e.amoeRequestId ?? "",
        note: e.note ?? "",
      });
    }
  }
  return rows;
}

export function entriesToCsv(rows: Awaited<ReturnType<typeof exportEntriesForDraw>>) {
  const header = [
    "entry_id",
    "email",
    "full_name",
    "source",
    "unit_index",
    "created_at",
    "order_id",
    "amoe_request_id",
    "note",
  ];
  const escape = (v: string) => `"${String(v).replace(/"/g, '""')}"`;
  const lines = [header.join(",")];
  for (const r of rows) {
    lines.push(
      [
        r.entryId,
        r.email,
        r.fullName,
        r.source,
        String(r.unitIndex),
        r.createdAt,
        r.orderId,
        r.amoeRequestId,
        r.note,
      ]
        .map(escape)
        .join(","),
    );
  }
  return lines.join("\n");
}
