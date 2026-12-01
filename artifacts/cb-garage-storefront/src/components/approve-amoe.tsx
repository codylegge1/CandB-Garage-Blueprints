"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Btn } from "@/components/ui-bits";

export function ApproveAmoeButton({ id }: { id: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const approve = async () => {
    setLoading(true);
    await fetch("/api/admin/amoe/approve", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    router.refresh();
    setLoading(false);
  };

  return (
    <Btn type="button" onClick={approve} disabled={loading}>
      {loading ? "…" : "Approve + credit free entry"}
    </Btn>
  );
}
