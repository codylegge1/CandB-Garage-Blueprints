import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { getActiveGiveaway } from "@/lib/catalog";
import { entriesToCsv, exportEntriesForDraw } from "@/lib/entries";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  const session = await requireAdmin();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const giveawayId =
    searchParams.get("giveawayId") ||
    (await getActiveGiveaway())?.id ||
    (await prisma.giveaway.findFirst())?.id;

  if (!giveawayId) {
    return NextResponse.json({ error: "No giveaway" }, { status: 404 });
  }

  const rows = await exportEntriesForDraw(giveawayId);
  const csv = entriesToCsv(rows);
  const giveaway = await prisma.giveaway.findUnique({ where: { id: giveawayId } });

  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${giveaway?.code ?? "giveaway"}-entries-paid-and-free.csv"`,
    },
  });
}
