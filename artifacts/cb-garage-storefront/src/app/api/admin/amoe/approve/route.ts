import { NextResponse } from "next/server";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { creditAmoeEntries } from "@/lib/entries";

const schema = z.object({ id: z.string() });

export async function POST(req: Request) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid" }, { status: 400 });

  const amoe = await prisma.amoeRequest.findUnique({ where: { id: parsed.data.id } });
  if (!amoe || amoe.status !== "pending") {
    return NextResponse.json({ error: "Not pending" }, { status: 400 });
  }

  await prisma.amoeRequest.update({
    where: { id: amoe.id },
    data: { status: "approved", processedAt: new Date(), notes: "Admin approved mail-in AMOE" },
  });

  await creditAmoeEntries({
    giveawayId: amoe.giveawayId,
    amoeRequestId: amoe.id,
    userId: amoe.userId,
    email: amoe.email,
    fullName: amoe.fullName,
    method: "mail",
    quantity: 1,
  });

  return NextResponse.json({ ok: true });
}
