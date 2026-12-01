-- CreateEnum
CREATE TYPE "DrawStatus" AS ENUM ('COMPLETED', 'VOIDED');

-- CreateEnum
CREATE TYPE "DrawWinnerStatus" AS ENUM ('SELECTED', 'CONFIRMED', 'FORFEITED');

-- AlterTable
ALTER TABLE "Giveaway" ADD COLUMN     "amoeLimitPerEmail" INTEGER NOT NULL DEFAULT 1;

-- AlterTable
ALTER TABLE "Membership" ADD COLUMN     "lastCreditedAt" TIMESTAMP(3);

-- AlterTable
ALTER TABLE "Entry" ADD COLUMN     "createdBy" TEXT,
ADD COLUMN     "voidReason" TEXT,
ADD COLUMN     "voidedAt" TIMESTAMP(3);

-- CreateTable
CREATE TABLE "Draw" (
    "id" TEXT NOT NULL,
    "giveawayId" TEXT NOT NULL,
    "status" "DrawStatus" NOT NULL DEFAULT 'COMPLETED',
    "method" TEXT NOT NULL,
    "totalTickets" INTEGER NOT NULL,
    "eligibleParticipants" INTEGER NOT NULL,
    "excludedEmails" TEXT[],
    "ledgerHash" TEXT NOT NULL,
    "drawnBy" TEXT NOT NULL,
    "notes" TEXT,
    "voidReason" TEXT,
    "drawnAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Draw_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DrawWinner" (
    "id" TEXT NOT NULL,
    "drawId" TEXT NOT NULL,
    "rank" INTEGER NOT NULL,
    "ticketNumber" INTEGER NOT NULL,
    "entryId" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "fullName" TEXT,
    "source" "EntrySource" NOT NULL,
    "entryCount" INTEGER NOT NULL,
    "status" "DrawWinnerStatus" NOT NULL DEFAULT 'SELECTED',
    "skillPassed" BOOLEAN,
    "notes" TEXT,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "DrawWinner_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AuditLog" (
    "id" TEXT NOT NULL,
    "actorEmail" TEXT NOT NULL,
    "action" TEXT NOT NULL,
    "targetType" TEXT,
    "targetId" TEXT,
    "detail" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AuditLog_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Draw_giveawayId_status_idx" ON "Draw"("giveawayId", "status");

-- CreateIndex
CREATE UNIQUE INDEX "DrawWinner_drawId_rank_key" ON "DrawWinner"("drawId", "rank");

-- CreateIndex
CREATE INDEX "AuditLog_createdAt_idx" ON "AuditLog"("createdAt");

-- CreateIndex
CREATE INDEX "Entry_giveawayId_voidedAt_idx" ON "Entry"("giveawayId", "voidedAt");

-- AddForeignKey
ALTER TABLE "Draw" ADD CONSTRAINT "Draw_giveawayId_fkey" FOREIGN KEY ("giveawayId") REFERENCES "Giveaway"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DrawWinner" ADD CONSTRAINT "DrawWinner_drawId_fkey" FOREIGN KEY ("drawId") REFERENCES "Draw"("id") ON DELETE CASCADE ON UPDATE CASCADE;

