import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { creditAmoeEntries, getOpenGiveaway, isFreeSource } from "@/lib/entries";

const schema = z.object({
  method: z.enum(["form", "mail"]),
  fullName: z.string().min(2).max(120),
  email: z.string().email(),
  address1: z.string().optional(),
  address2: z.string().optional(),
  city: z.string().optional(),
  region: z.string().optional(),
  postalCode: z.string().optional(),
  country: z.string().optional(),
  skillAnswer: z.string().optional(),
});

export async function POST(req: Request) {
  const session = await auth();
  const body = await req.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid AMOE submission" }, { status: 400 });
  }

  const giveaway = await getOpenGiveaway();
  if (!giveaway) {
    return NextResponse.json({ error: "No giveaway is open for entries right now." }, { status: 400 });
  }

  const data = parsed.data;
  const email = data.email.toLowerCase().trim();

  const [freeUnits, pendingMail] = await Promise.all([
    prisma.entry.findMany({ where: { giveawayId: giveaway.id, email, voidedAt: null } }),
    prisma.amoeRequest.count({ where: { giveawayId: giveaway.id, email, status: "pending" } }),
  ]);
  const usedFree = freeUnits.filter((e) => isFreeSource(e.source)).reduce((s, e) => s + e.quantity, 0) + pendingMail;
  if (usedFree >= giveaway.amoeLimitPerEmail) {
    return NextResponse.json(
      {
        error: `Free entry limit reached for this e-mail (${giveaway.amoeLimitPerEmail} per person for ${giveaway.code}).`,
      },
      { status: 429 },
    );
  }

  if (data.method === "form") {
    const answer = (data.skillAnswer ?? "").trim();
    if (answer !== giveaway.skillAnswer) {
      return NextResponse.json(
        { error: "Skill-testing answer incorrect. Free entry requires a correct answer." },
        { status: 400 },
      );
    }
  }

  const amoe = await prisma.amoeRequest.create({
    data: {
      giveawayId: giveaway.id,
      userId: session?.user?.id,
      method: data.method,
      fullName: data.fullName,
      email,
      address1: data.address1,
      address2: data.address2,
      city: data.city,
      region: data.region,
      postalCode: data.postalCode,
      country: data.country ?? "US",
      skillAnswer: data.skillAnswer,
      status: data.method === "form" ? "approved" : "pending",
      processedAt: data.method === "form" ? new Date() : null,
      notes:
        data.method === "mail"
          ? "Mail-in recorded. Entry credited when mail is verified by admin."
          : "Online AMOE approved — free entry credited with equal dignity.",
    },
  });

  if (data.method === "form") {
    await creditAmoeEntries({
      giveawayId: giveaway.id,
      amoeRequestId: amoe.id,
      userId: session?.user?.id,
      email: amoe.email,
      fullName: amoe.fullName,
      method: "form",
      quantity: 1,
    });
  }

  return NextResponse.json({
    ok: true,
    amoeId: amoe.id,
    credited: data.method === "form",
    message:
      data.method === "form"
        ? "Free entry credited. Same ledger as paid entries — equal dignity."
        : "Mail-in request logged. After verification, your free entry will be credited to the same ledger as paid entries.",
  });
}
