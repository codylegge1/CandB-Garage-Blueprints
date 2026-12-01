import Image from "@/components/photo";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { Eyebrow, PageHero } from "@/components/ui-bits";

export default async function WinnerDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const w = await prisma.pastWinner.findUnique({ where: { slug } });
  if (!w) notFound();
  const specs = (w.specs as [string, string][]) ?? [];

  return (
    <>
      <PageHero eyebrow={w.code} title={w.title} sub={`${w.winnerName} · ${w.town}`} image={w.image} />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-12 lg:grid-cols-2">
        <div className="relative aspect-video overflow-hidden bg-ink">
          <Image src={w.image} alt={w.vehicle} fill className="object-cover" sizes="50vw" />
        </div>
        <div>
          <Eyebrow>The build</Eyebrow>
          <h2 className="font-display mt-2 text-5xl">{w.vehicle}</h2>
          <p className="mt-4 text-muted-foreground">{w.story}</p>
          <dl className="mt-8 grid grid-cols-2 gap-4">
            {specs.map(([k, v]) => (
              <div key={k} className="border-t border-border pt-3">
                <dt className="font-mono text-[10px] uppercase tracking-widest text-ember">{k}</dt>
                <dd className="mt-1">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 font-mono text-xs uppercase tracking-widest text-muted-foreground">Drawn {w.drawnAt}</p>
        </div>
      </div>
    </>
  );
}
