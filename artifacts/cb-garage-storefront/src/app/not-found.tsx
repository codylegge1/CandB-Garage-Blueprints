import Link from "next/link";
import { btnCls } from "@/lib/styles";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-32 text-center">
      <p className="font-mono text-xs uppercase tracking-widest text-ember">404</p>
      <h1 className="font-display mt-4 text-7xl">Bay not found</h1>
      <Link href="/" className={`${btnCls("ember")} mt-8`}>
        Back to the shop
      </Link>
    </div>
  );
}
