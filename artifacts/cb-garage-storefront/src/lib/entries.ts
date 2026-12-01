import { EntrySource, Prisma, type Giveaway } from "@prisma/client";
import { prisma } from "@/lib/prisma";

export type Db = Prisma.TransactionClient | typeof prisma;

export const FREE_SOURCES: EntrySource[] = [EntrySource.AMOE_FORM, EntrySource.AMOE_MAIL];

export const SOURCE_LABELS: Record<EntrySource, string> = {
  PURCHASE: "Purchase",
  QUICK_ENTRY: "Quick entry pack",
  MEMBERSHIP: "Membership",
  AMOE_MAIL: "Free · mail-in",
  AMOE_FORM: "Free · online",
  MULTIPLIER_BONUS: "Multiplier bonus",
  ADMIN_ADJUST: "Admin adjustment",
};

export function isFreeSource(s: EntrySource) {
  return FREE_SOURCES.includes(s);
}

/** A giveaway only accepts new entries while ACTIVE and inside its entry window. */
export function isGiveawayOpen(g: Pick<Giveaway, "status" | "startsAt" | "endsAt">, now = new Date()) {
  return g.status === "ACTIVE" && g.startsAt <= now && g.endsAt >= now;
}

export async function getOpenGiveaway(db: Db = prisma) {
  const g = await db.giveaway.findFirst({ where: { status: "ACTIVE" }, orderBy: { endsAt: "asc" } });
  return g && isGiveawayOpen(g) ? g : null;
}

export type CreditPurchaseInput = {
  giveawayId: string;
  orderId: string;
  userId?: string | null;
  email: string;
  fullName?: string | null;
  items: {
    entryValue: number;
    quantity: number;
    name: string;
    isQuickEntry?: boolean;
    isMembership?: boolean;
  }[];
};

/** Active site-wide multiplier for a giveaway (1 if none / expired). */
export async function getActiveMultiplier(giveawayId: string, db: Db = prisma) {
  const g = await db.giveaway.findUnique({ where: { id: giveawayId } });
  if (!g) return { multiplier: 1, label: null as string | null };
  if (g.multiplier > 1 && g.multiplierEndsAt && g.multiplierEndsAt > new Date()) {
    return { multiplier: g.multiplier, label: g.multiplierLabel };
  }
  return { multiplier: 1, label: null as string | null };
}

/** Membership multiplier for a user (defaults to 1). */
export async function getMembershipMultiplier(userId?: string | null, db: Db = prisma) {
  if (!userId) return 1;
  const m = await db.membership.findUnique({ where: { userId }, include: { plan: true } });
  if (!m || m.status !== "active") return 1;
  return m.plan.multiplier || 1;
}

/**
 * Credit entries from a paid order into the unified Entry ledger.
 * Applies site multiplier × membership multiplier. Paid + free share this table.
 */
export async function creditEntriesFromPurchase(input: CreditPurchaseInput, db: Db = prisma) {
  const { multiplier } = await getActiveMultiplier(input.giveawayId, db);
  const memberMult = await getMembershipMultiplier(input.userId, db);
  const combined = multiplier * memberMult;

  const rows: Prisma.EntryCreateManyInput[] = [];

  for (const item of input.items) {
    const base = item.entryValue * item.quantity;
    if (base <= 0) continue;
    const quantity = Math.max(1, Math.round(base * combined));
    rows.push({
      giveawayId: input.giveawayId,
      userId: input.userId ?? undefined,
      email: input.email.toLowerCase(),
      fullName: input.fullName ?? undefined,
      quantity,
      source: item.isMembership
        ? EntrySource.MEMBERSHIP
        : item.isQuickEntry
          ? EntrySource.QUICK_ENTRY
          : EntrySource.PURCHASE,
      orderId: input.orderId,
      note: `${item.name} ×${item.quantity}; base ${base}; mult ${combined}x`,
    });
  }

  if (rows.length === 0) return { credited: 0 };
  await db.entry.createMany({ data: rows });
  return { credited: rows.reduce((s, r) => s + (r.quantity as number), 0) };
}

export async function creditAmoeEntries(
  opts: {
    giveawayId: string;
    amoeRequestId: string;
    userId?: string | null;
    email: string;
    fullName: string;
    method: "mail" | "form";
    quantity?: number;
    createdBy?: string;
  },
  db: Db = prisma,
) {
  // Free entries: equal dignity — 1 entry per valid AMOE (no paid multiplier).
  const quantity = opts.quantity ?? 1;
  await db.entry.create({
    data: {
      giveawayId: opts.giveawayId,
      userId: opts.userId ?? undefined,
      email: opts.email.toLowerCase(),
      fullName: opts.fullName,
      quantity,
      source: opts.method === "mail" ? EntrySource.AMOE_MAIL : EntrySource.AMOE_FORM,
      amoeRequestId: opts.amoeRequestId,
      createdBy: opts.createdBy,
      note: `Free AMOE (${opts.method}) — equal dignity with paid entries`,
    },
  });
  return { credited: quantity };
}

export async function creditMembershipEntries(
  opts: {
    giveawayId: string;
    userId: string;
    email: string;
    fullName?: string | null;
    monthlyEntries: number;
    createdBy?: string;
  },
  db: Db = prisma,
) {
  const { multiplier } = await getActiveMultiplier(opts.giveawayId, db);
  const quantity = Math.round(opts.monthlyEntries * multiplier);
  if (quantity <= 0) return { credited: 0 };
  await db.entry.create({
    data: {
      giveawayId: opts.giveawayId,
      userId: opts.userId,
      email: opts.email.toLowerCase(),
      fullName: opts.fullName ?? undefined,
      quantity,
      source: EntrySource.MEMBERSHIP,
      createdBy: opts.createdBy,
      note: `Membership monthly credit; site mult ${multiplier}x`,
    },
  });
  return { credited: quantity };
}

/** Count only live (non-voided) entry units. */
export const LIVE = { voidedAt: null } as const;

export async function ledgerTotals(giveawayId: string, db: Db = prisma) {
  const rows = await db.entry.groupBy({
    by: ["source"],
    where: { giveawayId, ...LIVE },
    _sum: { quantity: true },
    _count: true,
  });
  const bySource = new Map(rows.map((r) => [r.source, { units: r._sum.quantity ?? 0, rows: r._count }]));
  let total = 0;
  let free = 0;
  let paid = 0;
  for (const [src, v] of bySource) {
    total += v.units;
    if (isFreeSource(src)) free += v.units;
    else paid += v.units;
  }
  const participants = await db.entry.groupBy({ by: ["email"], where: { giveawayId, ...LIVE } });
  return { total, free, paid, bySource, participants: participants.length };
}

/** Export all live entries (paid + free) for third-party draw — one row per entry unit. */
export async function exportEntriesForDraw(giveawayId: string, opts?: { includeVoided?: boolean }) {
  const entries = await prisma.entry.findMany({
    where: { giveawayId, ...(opts?.includeVoided ? {} : LIVE) },
    orderBy: [{ createdAt: "asc" }, { id: "asc" }],
  });

  const rows: {
    ticket: number;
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

  let ticket = 0;
  for (const e of entries) {
    for (let i = 1; i <= e.quantity; i++) {
      ticket += 1;
      rows.push({
        ticket,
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

const esc = (v: string) => `"${String(v).replace(/"/g, '""')}"`;

export function entriesToCsv(rows: Awaited<ReturnType<typeof exportEntriesForDraw>>) {
  const header = [
    "ticket",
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
  const lines = [header.join(",")];
  for (const r of rows) {
    lines.push(
      [
        String(r.ticket),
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
        .map(esc)
        .join(","),
    );
  }
  return lines.join("\n");
}

/** One CSV row per ledger line (compact) — for admin review rather than third-party draw. */
export function ledgerToCsv(
  rows: {
    id: string;
    giveawayCode: string;
    email: string;
    fullName: string | null;
    quantity: number;
    source: EntrySource;
    orderId: string | null;
    createdAt: Date;
    voidedAt: Date | null;
    voidReason: string | null;
    note: string | null;
  }[],
) {
  const header = [
    "entry_id",
    "giveaway",
    "email",
    "full_name",
    "quantity",
    "source",
    "order_id",
    "created_at",
    "voided_at",
    "void_reason",
    "note",
  ];
  const lines = [header.join(",")];
  for (const r of rows) {
    lines.push(
      [
        r.id,
        r.giveawayCode,
        r.email,
        r.fullName ?? "",
        String(r.quantity),
        r.source,
        r.orderId ?? "",
        r.createdAt.toISOString(),
        r.voidedAt?.toISOString() ?? "",
        r.voidReason ?? "",
        r.note ?? "",
      ]
        .map(esc)
        .join(","),
    );
  }
  return lines.join("\n");
}
