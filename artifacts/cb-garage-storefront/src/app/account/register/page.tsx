import Link from "next/link";
import { RegisterForm } from "@/components/auth-forms";
import { PageHero } from "@/components/ui-bits";

export default function RegisterPage() {
  return (
    <>
      <PageHero eyebrow="Account" title="Join the crew" />
      <div className="mx-auto max-w-7xl px-5 py-12">
        <RegisterForm />
        <p className="mt-6 text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link href="/account/login" className="text-ember underline">
            Sign in
          </Link>
        </p>
      </div>
    </>
  );
}
