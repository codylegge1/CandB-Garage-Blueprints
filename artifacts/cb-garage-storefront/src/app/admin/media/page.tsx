import { prisma } from "@/lib/prisma";
import { deleteMedia } from "../actions/content";
import { Submit } from "@/components/admin/controls";
import { ImageField } from "@/components/admin/image-field";
import { AdminTitle, Card, Flash, fmtDate } from "@/components/admin/ui";

export const metadata = { title: "Media library" };

export default async function MediaPage({ searchParams }: { searchParams: Promise<{ ok?: string; err?: string }> }) {
  const sp = await searchParams;
  const assets = await prisma.mediaAsset.findMany({ orderBy: { createdAt: "desc" }, select: { id: true, filename: true, mime: true, size: true, createdAt: true, createdBy: true }, take: 200 });
  return (
    <>
      <AdminTitle title="Media library" sub="Everything uploaded from the admin. Copy the link into any image field, or upload straight from the product, giveaway, winner and content editors." />
      <Flash ok={sp.ok} err={sp.err} />
      <Card title="Upload" className="mb-6">
        <ImageField refresh name="_upload" label="Upload an image (JPG, PNG, WebP or GIF)" hint="Large photos are resized in your browser before upload. After uploading, copy the /media/… link." />
      </Card>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {assets.map((a) => (
          <Card key={a.id}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/media/${a.id}`} alt={a.filename} loading="lazy" className="aspect-square w-full object-cover" />
            <p className="mt-2 truncate text-sm">{a.filename}</p>
            <p className="font-mono text-[10px] text-muted-foreground">{(a.size / 1024).toFixed(0)} KB · {fmtDate(a.createdAt)}</p>
            <input readOnly value={`/media/${a.id}`} aria-label="Image link" className="mt-2 w-full border border-border bg-background px-2 py-1 font-mono text-[11px]" />
            <form action={deleteMedia} className="mt-2"><input type="hidden" name="id" value={a.id} /><input type="hidden" name="returnTo" value="/admin/media" /><Submit variant="danger" confirm="Delete this image?">Delete</Submit></form>
          </Card>
        ))}
        {assets.length === 0 && <p className="text-muted-foreground">Nothing uploaded yet.</p>}
      </div>
    </>
  );
}
