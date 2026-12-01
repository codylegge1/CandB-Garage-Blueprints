import { prisma } from "@/lib/prisma";
import type { Db } from "@/lib/entries";

export async function audit(
  actorEmail: string,
  action: string,
  opts?: { targetType?: string; targetId?: string; detail?: string },
  db: Db = prisma,
) {
  await db.auditLog.create({
    data: {
      actorEmail,
      action,
      targetType: opts?.targetType,
      targetId: opts?.targetId,
      detail: opts?.detail,
    },
  });
}
