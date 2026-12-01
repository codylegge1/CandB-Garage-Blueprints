import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { audit } from "@/lib/audit";
import { MAX_UPLOAD_BYTES, sniffImage } from "@/lib/media";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const form = await req.formData().catch(() => null);
  const file = form?.get("file");
  if (!(file instanceof File)) return NextResponse.json({ error: "No file received." }, { status: 400 });
  if (file.size > MAX_UPLOAD_BYTES) return NextResponse.json({ error: "Image is larger than 4 MB." }, { status: 413 });
  const buf = new Uint8Array(await file.arrayBuffer());
  const kind = sniffImage(buf);
  if (!kind) return NextResponse.json({ error: "Only JPG, PNG, WebP or GIF images are allowed." }, { status: 415 });
  const base = (file.name || "upload").replace(/\.[^.]+$/, "").replace(/[^a-zA-Z0-9-_]+/g, "-").slice(0, 60) || "upload";
  const asset = await prisma.mediaAsset.create({
    data: { filename: `${base}.${kind.ext}`, mime: kind.mime, size: buf.length, data: buf, createdBy: session.user.email },
  });
  await audit(session.user.email, "media.upload", { targetType: "MediaAsset", targetId: asset.id, detail: asset.filename });
  return NextResponse.json({ id: asset.id, url: `/media/${asset.id}`, filename: asset.filename, size: asset.size });
}
