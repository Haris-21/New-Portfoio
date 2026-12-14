import type { Metadata } from "next";
import { LoginForm } from "@/components/admin/login-form";

export const metadata: Metadata = {
  title: "Admin Login",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string }>;
}) {
  const { callbackUrl } = await searchParams;

  return (
    <main className="flex min-h-[100svh] items-center justify-center bg-background px-6">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <h1 className="font-display text-2xl font-bold uppercase tracking-tight">
            Admin
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Sign in to manage your portfolio content.
          </p>
        </div>
        <div className="rounded-sm border border-border bg-card p-6">
          <LoginForm callbackUrl={callbackUrl || "/admin"} />
        </div>
      </div>
    </main>
  );
}
