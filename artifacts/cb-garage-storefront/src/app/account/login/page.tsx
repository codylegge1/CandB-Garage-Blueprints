import Link from "next/link";
import { LoginForm } from "@/components/auth-forms";
import { PageHero } from "@/components/ui-bits";

export default function LoginPage() {
  return (
    <>
      <PageHero eyebrow="Account" title="Sign in" sub="Access orders, membership, and My Entries." />
      <div className="mx-auto max-w-7xl px-5 py-12">
        <LoginForm />
        <p className="mt-6 text-center text-sm text-muted-foreground">
          New here?{" "}
          <Link href="/account/register" className="text-ember underline">
            Create an account
          </Link>
        </p>
      </div>
    </>
  );
}
