"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

const MAX_EDGE = 2200;

async function shrink(file: File): Promise<File> {
  if (file.type === "image/gif" || !file.type.startsWith("image/")) return file;
  try {
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, MAX_EDGE / Math.max(bmp.width, bmp.height));
    if (scale === 1 && file.size < 1.5 * 1024 * 1024) return file;
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bmp.width * scale);
    canvas.height = Math.round(bmp.height * scale);
    canvas.getContext("2d")!.drawImage(bmp, 0, 0, canvas.width, canvas.height);
    const blob: Blob | null = await new Promise((r) => canvas.toBlob(r, "image/webp", 0.86));
    if (!blob || blob.size >= file.size) return file;
    return new File([blob], file.name.replace(/\.[^.]+$/, "") + ".webp", { type: "image/webp" });
  } catch {
    return file;
  }
}

async function upload(file: File): Promise<string> {
  const small = await shrink(file);
  const fd = new FormData();
  fd.set("file", small);
  const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json.error ?? "Upload failed.");
  return json.url as string;
}

const btn =
  "border border-border px-3 py-2 font-mono text-[11px] uppercase tracking-widest hover:border-ember hover:text-ember disabled:opacity-50";
const input =
  "w-full border border-border bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-ember";

export function ImageField({
  name,
  defaultValue = "",
  label,
  hint,
  className,
  refresh,
}: {
  name: string;
  defaultValue?: string;
  label: string;
  hint?: string;
  className?: string;
  refresh?: boolean;
}) {
  const router = useRouter();
  const [value, setValue] = useState(defaultValue);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const ref = useRef<HTMLInputElement>(null);

  async function pick(file?: File) {
    if (!file) return;
    setBusy(true);
    setError("");
    try {
      setValue(await upload(file));
      if (refresh) router.refresh();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
      if (ref.current) ref.current.value = "";
    }
  }

  return (
    <div className={cn("block", className)}>
      <span className="mb-1 block font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{label}</span>
      <div className="flex items-start gap-3">
        <div className="h-16 w-16 shrink-0 overflow-hidden border border-border bg-ink">
          {value ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={value} alt="" className="h-full w-full object-cover" />
          ) : null}
        </div>
        <div className="min-w-0 flex-1 space-y-2">
          <input name={name} value={value} onChange={(e) => setValue(e.target.value)} placeholder="/media/… or https://…" className={input} aria-label={label} />
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" className={btn} disabled={busy} onClick={() => ref.current?.click()}>
              {busy ? "Uploading…" : "Upload image"}
            </button>
            {value && (
              <button type="button" className={btn} onClick={() => setValue("")}>
                Clear
              </button>
            )}
            <input ref={ref} type="file" accept="image/jpeg,image/png,image/webp,image/gif" className="hidden" onChange={(e) => pick(e.target.files?.[0])} />
          </div>
          {error && <p role="alert" className="text-xs text-red-400">{error}</p>}
          {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
        </div>
      </div>
    </div>
  );
}

export function GalleryField({
  name,
  defaultValue = [],
  label,
  hint,
  className,
}: {
  name: string;
  defaultValue?: string[];
  label: string;
  hint?: string;
  className?: string;
}) {
  const [urls, setUrls] = useState<string[]>(defaultValue);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const ref = useRef<HTMLInputElement>(null);

  async function add(files: FileList | null) {
    if (!files?.length) return;
    setBusy(true);
    setError("");
    try {
      const added: string[] = [];
      for (const f of Array.from(files)) added.push(await upload(f));
      setUrls((u) => [...u, ...added]);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
      if (ref.current) ref.current.value = "";
    }
  }
  const move = (i: number, d: -1 | 1) =>
    setUrls((u) => {
      const j = i + d;
      if (j < 0 || j >= u.length) return u;
      const c = [...u];
      [c[i], c[j]] = [c[j], c[i]];
      return c;
    });

  return (
    <div className={cn("block", className)}>
      <span className="mb-1 block font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{label}</span>
      <input type="hidden" name={name} value={urls.join("\n")} />
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
        {urls.map((u, i) => (
          <li key={u + i} className="border border-border bg-card p-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={u} alt="" className="aspect-square w-full object-cover" />
            <div className="mt-2 flex items-center justify-between gap-1">
              <button type="button" aria-label="Move earlier" className={btn} onClick={() => move(i, -1)}>←</button>
              <button type="button" aria-label="Move later" className={btn} onClick={() => move(i, 1)}>→</button>
              <button type="button" aria-label="Remove image" className={btn} onClick={() => setUrls((x) => x.filter((_, k) => k !== i))}>✕</button>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button type="button" className={btn} disabled={busy} onClick={() => ref.current?.click()}>
          {busy ? "Uploading…" : "Add images"}
        </button>
        <input ref={ref} type="file" multiple accept="image/jpeg,image/png,image/webp,image/gif" className="hidden" onChange={(e) => add(e.target.files)} />
        <AddUrl onAdd={(u) => setUrls((x) => [...x, u])} />
      </div>
      {error && <p role="alert" className="mt-2 text-xs text-red-400">{error}</p>}
      {hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}

function AddUrl({ onAdd }: { onAdd: (u: string) => void }) {
  const [v, setV] = useState("");
  const commit = () => {
    const t = v.trim();
    if (t && (t.startsWith("/") || /^https?:\/\//i.test(t))) {
      onAdd(t);
      setV("");
    }
  };
  return (
    <div className="flex min-w-0 flex-1 gap-2">
      <input
        value={v}
        onChange={(e) => setV(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            commit();
          }
        }}
        placeholder="…or paste an image URL"
        className={input}
        aria-label="Image URL"
      />
      <button type="button" className={btn} onClick={commit}>Add URL</button>
    </div>
  );
}
