import { createHash, randomInt } from "node:crypto";
import { Prisma, Role } from "@prisma/client";
import { prisma } from "@/lib/prisma";

export const DRAW_METHOD = "CSPRNG ticket draw (node:crypto randomInt, one ticket per entry unit)";
export const MAX_ALTERNATES = 5;

export type DrawOptions = {
  giveawayId: string;
  actorEmail: string;
  alternates: number;
  excludeStaff: boolean;
  extraExcluded: string[];
  notes?: string;
};

export function parseEmailList(raw: string) {
  return Array.from(
    new Set(
      raw
        .split(/[\s,;]+/)
        .map((e) => e.trim().toLowerCase())
        .filter((e) => e.includes("@")),
    ),
  );
}

/** "Dale Ryan" -> "Dale R."; falls back to the e-mail prefix. */
export function publicName(fullName: string | null | undefined, email: string) {
  const n = (fullName ?? "").trim();
  if (n) {
    const [first, ...rest] = n.split(/\s+/);
    const last = rest.at(-1);
    return last ? `${first} ${last[0].toUpperCase()}.` : first;
  }
  return `${email.split("@")[0].slice(0, 3)}***`;
}

/** Eligible ledger snapshot used for both the pre-draw preview and the draw itself. */
export async function eligibleLedger(
  giveawayId: string,
  opts: { excludeStaff: boolean; extraExcluded: string[] },
  db: Prisma.TransactionClient | typeof prisma = prisma,
) {
  const excluded = new Set(opts.extraExcluded.map((e) => e.toLowerCase()));
  if (opts.excludeStaff) {
    const staff = await db.user.findMany({ where: { role: Role.ADMIN }, select: { email: true } });
    for (const s of staff) excluded.add(s.email.toLowerCase());
  }
  const all = await db.entry.findMany({
    where: { giveawayId, voidedAt: null, quantity: { gt: 0 } },
    orderBy: [{ createdAt: "asc" }, { id: "asc" }],
  });
  const entries = all.filter((e) => !excluded.has(e.email.toLowerCase()));
  let cursor = 0;
  const ranges = entries.map((e) => {
    const start = cursor + 1;
    cursor += e.quantity;
    return { entry: e, start, end: cursor };
  });
  const emails = new Set(entries.map((e) => e.email.toLowerCase()));
  const ledgerHash = createHash("sha256")
    .update(entries.map((e) => `${e.id}:${e.email.toLowerCase()}:${e.quantity}:${e.source}`).join("\n"))
    .digest("hex");
  return {
    ranges,
    totalTickets: cursor,
    participants: emails.size,
    excluded: Array.from(excluded).sort(),
    excludedUnits: all.length - entries.length,
    ledgerHash,
  };
}

export class DrawError extends Error {}

export async function runDraw(opts: DrawOptions) {
  const alternates = Math.min(Math.max(0, Math.floor(opts.alternates)), MAX_ALTERNATES);

  return prisma.$transaction(
    async (tx) => {
      const giveaway = await tx.giveaway.findUnique({ where: { id: opts.giveawayId } });
      if (!giveaway) throw new DrawError("Giveaway not found.");
      if (giveaway.status === "DRAFT") throw new DrawError("Draft giveaways cannot be drawn.");
      const existing = await tx.draw.findFirst({ where: { giveawayId: giveaway.id, status: "COMPLETED" } });
      if (existing) throw new DrawError("A draw already exists. Void it (with a reason) before drawing again.");

      const ledger = await eligibleLedger(
        giveaway.id,
        { excludeStaff: opts.excludeStaff, extraExcluded: opts.extraExcluded },
        tx,
      );
      if (ledger.totalTickets === 0) throw new DrawError("No eligible entries in the ledger.");

      const wanted = Math.min(1 + alternates, ledger.participants);
      const picked: { rank: number; ticket: number; range: (typeof ledger.ranges)[number] }[] = [];
      const seen = new Set<string>();
      let guard = 0;
      while (picked.length < wanted && guard++ < 10_000) {
        const ticket = randomInt(1, ledger.totalTickets + 1);
        const range = ledger.ranges.find((r) => ticket >= r.start && ticket <= r.end)!;
        const key = range.entry.email.toLowerCase();
        if (seen.has(key)) continue;
        seen.add(key);
        picked.push({ rank: picked.length, ticket, range });
      }

      const draw = await tx.draw.create({
        data: {
          giveawayId: giveaway.id,
          method: DRAW_METHOD,
          totalTickets: ledger.totalTickets,
          eligibleParticipants: ledger.participants,
          excludedEmails: ledger.excluded,
          ledgerHash: ledger.ledgerHash,
          drawnBy: opts.actorEmail,
          notes: opts.notes || null,
          winners: {
            create: picked.map((p) => ({
              rank: p.rank,
              ticketNumber: p.ticket,
              entryId: p.range.entry.id,
              email: p.range.entry.email.toLowerCase(),
              fullName: p.range.entry.fullName,
              source: p.range.entry.source,
              entryCount: ledger.ranges
                .filter((r) => r.entry.email.toLowerCase() === p.range.entry.email.toLowerCase())
                .reduce((s, r) => s + r.entry.quantity, 0),
            })),
          },
        },
        include: { winners: { orderBy: { rank: "asc" } } },
      });

      await tx.giveaway.update({ where: { id: giveaway.id }, data: { status: "DRAWN" } });
      return draw;
    },
    { isolationLevel: Prisma.TransactionIsolationLevel.Serializable },
  );
}

export async function getLatestDraw(giveawayId: string) {
  return prisma.draw.findFirst({
    where: { giveawayId, status: "COMPLETED" },
    orderBy: { drawnAt: "desc" },
    include: { winners: { orderBy: { rank: "asc" } } },
  });
}

/** The live prize holder: confirmed winner, else the first selected (not forfeited) rank. */
export function activeWinner<T extends { status: string; rank: number }>(winners: T[]) {
  return (
    winners.find((w) => w.status === "CONFIRMED") ??
    winners.filter((w) => w.status === "SELECTED").sort((a, b) => a.rank - b.rank)[0] ??
    null
  );
}
