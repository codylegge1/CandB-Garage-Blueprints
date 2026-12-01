"use client";

import { useState, type FormEvent } from "react";
import { Btn, inputCls } from "@/components/ui-bits";

export function AmoeForm({ skillQuestion, giveawayCode }: { skillQuestion: string; giveawayCode: string }) {
  const [method, setMethod] = useState<"form" | "mail">("form");
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setStatus("");
    const fd = new FormData(e.currentTarget);
    const payload = {
      method,
      fullName: String(fd.get("fullName") || ""),
      email: String(fd.get("email") || ""),
      address1: String(fd.get("address1") || ""),
      city: String(fd.get("city") || ""),
      region: String(fd.get("region") || ""),
      postalCode: String(fd.get("postalCode") || ""),
      country: String(fd.get("country") || "US"),
      skillAnswer: String(fd.get("skillAnswer") || ""),
    };
    try {
      const res = await fetch("/api/amoe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Submission failed");
      setStatus(data.message);
      e.currentTarget.reset();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="flex border border-border p-1">
        {(["form", "mail"] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMethod(m)}
            className={`flex-1 px-3 py-2 font-mono text-xs uppercase tracking-widest ${method === m ? "bg-ember text-bone" : ""}`}
          >
            {m === "form" ? "Online form" : "Mail-in log"}
          </button>
        ))}
      </div>
      <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
        Giveaway {giveawayCode} · free entry · equal dignity
      </p>
      <input name="fullName" required placeholder="Full legal name" className={inputCls} />
      <input name="email" type="email" required placeholder="Email" className={inputCls} />
      <input name="address1" placeholder="Street address" className={inputCls} required={method === "mail"} />
      <div className="grid gap-4 sm:grid-cols-3">
        <input name="city" placeholder="City" className={inputCls} />
        <input name="region" placeholder="State" className={inputCls} />
        <input name="postalCode" placeholder="ZIP" className={inputCls} />
      </div>
      {method === "form" && (
        <div>
          <label className="font-mono text-[10px] uppercase tracking-widest text-ember">
            Skill-testing question: {skillQuestion}
          </label>
          <input name="skillAnswer" required placeholder="Your answer" className={`${inputCls} mt-2`} />
        </div>
      )}
      <Btn type="submit" disabled={loading} className="w-full">
        {loading ? "Submitting…" : method === "form" ? "Submit free entry" : "Log mail-in request"}
      </Btn>
      {error && <p className="text-sm text-red-400">{error}</p>}
      {status && <p className="text-sm text-brass">{status}</p>}
    </form>
  );
}
