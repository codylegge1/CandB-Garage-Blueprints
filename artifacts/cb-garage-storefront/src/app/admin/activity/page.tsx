import { prisma } from "@/lib/prisma";
import { AdminTitle, Card, Table, fmtDate } from "@/components/admin/ui";

export const metadata = { title: "Audit log" };

export default async function ActivityPage() {
  const logs = await prisma.auditLog.findMany({ orderBy: { createdAt: "desc" }, take: 200 });
  return (
    <>
      <AdminTitle title="Audit log" sub="Every admin change that touches entries, draws, orders, products and access is recorded here." />
      <Card>
        <Table head={["When (NST)", "Admin", "Action", "Detail"]} empty={logs.length === 0 ? "No activity yet." : undefined}>
          {logs.map((l) => (
            <tr key={l.id}>
              <td className="whitespace-nowrap px-2 py-3 font-mono text-xs">{fmtDate(l.createdAt)}</td>
              <td className="px-2 py-3 font-mono text-xs">{l.actorEmail}</td>
              <td className="px-2 py-3 font-mono text-xs text-ember">{l.action}</td>
              <td className="px-2 py-3 text-xs text-muted-foreground">{l.detail}</td>
            </tr>
          ))}
        </Table>
      </Card>
    </>
  );
}
