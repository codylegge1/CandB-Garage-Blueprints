import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { getActiveGiveaway } from "@/lib/catalog";
import { entriesToCsv, exportEntriesForDraw, ledgerToCsv } from "@/lib/entries";
import { prisma } from "@/lib/prisma";
import { audit } from "@/lib/audit";

/**
 * ?giveawayId=…            per-entry-unit CSV (one row per ticket) for third-party draws
 * ?format=ledger           one row per ledger line, includes voided rows
 */
export async function GET(req: Request) {
  const session = await requireAdmin();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const giveawayId =
    searchParams.get("giveawayId") ||
    (await getActiveGiveaway())?.id ||
    (await prisma.giveaway.findFirst({ orderBy: { startsAt: "desc" } }))?.id;

  if (!giveawayId) {
    return NextResponse.json({ error: "No giveaway" }, { status: 404 });
  }

  const giveaway = await prisma.giveaway.findUnique({ where: { id: giveawayId } });
  if (!giveaway) return NextResponse.json({ error: "No giveaway" }, { status: 404 });

  const format = searchParams.get("format");
  let csv: string;
  let name: string;
  if (format === "ledger") {
    const rows = await prisma.entry.findMany({
      where: { giveawayId },
      orderBy: [{ createdAt: "asc" }, { id: "asc" }],
    });
    csv = ledgerToCsv(rows.map((r) => ({ ...r, giveawayCode: giveaway.code })));
    name = `${giveaway.code}-ledger.csv`;
  } else {
    csv = entriesToCsv(await exportEntriesForDraw(giveawayId));
    name = `${giveaway.code}-entries-paid-and-free.csv`;
  }

  await audit(session.user.email, "export.entries", {
    targetType: "Giveaway",
    targetId: giveawayId,
    detail: format === "ledger" ? "ledger" : "per-ticket",
  });

  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${name}"`,
    },
  });
}
