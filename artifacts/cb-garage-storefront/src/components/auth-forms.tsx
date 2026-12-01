"use client";

import { useState, type FormEvent } from "react";
import { signIn, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Btn, inputCls } from "@/components/ui-bits";

export function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const fd = new FormData(e.currentTarget);
    const res = await signIn("credentials", {
      email: String(fd.get("email")),
      password: String(fd.get("password")),
      redirect: false,
    });
    setLoading(false);
    if (res?.error) {
      setError("Invalid email or password");
      return;
    }
    router.push("/account");
    router.refresh();
  };

  return (
    <form onSubmit={onSubmit} className="mx-auto max-w-md space-y-4">
      <input name="email" type="email" required placeholder="Email" className={inputCls} />
      <input name="password" type="password" required placeholder="Password" className={inputCls} />
      {error && <p className="text-sm text-red-400">{error}</p>}
      <Btn type="submit" disabled={loading} className="w-full">
        {loading ? "Signing in…" : "Sign in"}
      </Btn>
      <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
        Demo: crew@cbgarage.local / crew1234 · admin@cbgarage.local / admin1234
      </p>
    </form>
  );
}

export function RegisterForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const fd = new FormData(e.currentTarget);
    const payload = {
      name: String(fd.get("name")),
      email: String(fd.get("email")),
      password: String(fd.get("password")),
    };
    const res = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) {
      setLoading(false);
      setError(data.error || "Registration failed");
      return;
    }
    await signIn("credentials", {
      email: payload.email,
      password: payload.password,
      redirect: false,
    });
    router.push("/account");
    router.refresh();
  };

  return (
    <form onSubmit={onSubmit} className="mx-auto max-w-md space-y-4">
      <input name="name" required placeholder="Name" className={inputCls} />
      <input name="email" type="email" required placeholder="Email" className={inputCls} />
      <input name="password" type="password" required minLength={8} placeholder="Password (8+)" className={inputCls} />
      {error && <p className="text-sm text-red-400">{error}</p>}
      <Btn type="submit" disabled={loading} className="w-full">
        {loading ? "Creating…" : "Create account"}
      </Btn>
    </form>
  );
}

export function SignOutButton() {
  return (
    <Btn type="button" variant="ghost" onClick={() => signOut({ callbackUrl: "/" })}>
      Sign out
    </Btn>
  );
}
