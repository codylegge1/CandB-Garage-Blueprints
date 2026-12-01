import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const esc = (v: string | number | boolean | null | undefined) => `"${String(v ?? "").replace(/"/g, '""')}"`;

export async function GET(req: Request) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const id = new URL(req.url).searchParams.get("drawId");
  const draw = id
    ? await prisma.draw.findUnique({ where: { id }, include: { winners: { orderBy: { rank: "asc" } }, giveaway: true } })
    : null;
  if (!draw) return NextResponse.json({ error: "Draw not found" }, { status: 404 });

  const meta = [
    ["giveaway", draw.giveaway.code],
    ["draw_id", draw.id],
    ["status", draw.status],
    ["drawn_at", draw.drawnAt.toISOString()],
    ["drawn_by", draw.drawnBy],
    ["method", draw.method],
    ["total_tickets", draw.totalTickets],
    ["eligible_participants", draw.eligibleParticipants],
    ["excluded_emails", draw.excludedEmails.join(" ")],
    ["ledger_sha256", draw.ledgerHash],
    ["notes", draw.notes],
  ];
  const lines = meta.map(([k, v]) => `${esc(k)},${esc(v)}`);
  lines.push("");
  lines.push(["rank", "ticket_number", "email", "full_name", "source", "entries_held", "status", "skill_passed", "notes"].join(","));
  for (const w of draw.winners) {
    lines.push(
      [w.rank === 0 ? "WINNER" : `ALTERNATE ${w.rank}`, w.ticketNumber, w.email, w.fullName, w.source, w.entryCount, w.status, w.skillPassed, w.notes]
        .map(esc)
        .join(","),
    );
  }
  return new NextResponse(lines.join("\n"), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${draw.giveaway.code}-draw-${draw.id.slice(-6)}.csv"`,
    },
  });
}
